import * as React from 'react';
import { PureComponent } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Platform,
  FlatList,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import Message, { MessageProps } from './Message';
import MessageErrorBoundary from './MessageErrorBoundary';
import Color from '../../theme/Color';
import { ThemeType } from '../../theme/ThemeType';
import { ThemeContext } from '../../theme/ThemeContext';
import { IThemeType } from '../../theme/IThemeType';
import { TEMPLATE_TYPES } from '../../constants/Constant';
import KoreBotClient, { ApiService } from 'rn-kore-bot-socket-lib-v79';
import { BotConfigModel } from '../../models/BotConfigModel';
import { getWindowWidth } from '../../charts';
import { LocalizationManager } from '../../constants/Localization';
import { extractLiveAgentInfo } from '../../utils/helpers';
import Svg, { Path } from 'react-native-svg';

/** Gap kept above an anchored bot message when it is scrolled to the top. */
const ANCHOR_TOP_GAP = 8;
/** Largest part of the list height the user's message may take above a reply. */
const MAX_USER_MESSAGE_RATIO = 0.3;
/** Distance from the bottom (px) still treated as "at the bottom". */
const NEAR_BOTTOM_THRESHOLD = 80;
/** Distance from the bottom (px) after which the scroll-down button shows. */
const SCROLL_BUTTON_THRESHOLD = 100;
/** Most rows rendered at once when a chat is opened again. */
const MAX_INITIAL_ROWS = 50;
/** A restored chat has finished loading after this long without growing. */
const RESTORE_SETTLE_MS = 1000;

interface MessageContainerProps {
  //extends MessageProps {
  messages: any[];
  isTyping: boolean;
  renderChatEmpty?: (() => any) | null;
  renderFooter?: (() => any) | null;
  renderMessage?: ((props: MessageProps | any) => any) | null;
  renderLoadEarlier?: ((props: any) => any) | null;
  onLoadEarlier: () => void;
  onQuickReply: () => void;
  inverted: boolean;
  loadEarlier: boolean;
  listViewProps: any;
  invertibleScrollViewProps: any;
  extraData: any;
  scrollToBottom: boolean;
  scrollToBottomOffset: number;
  scrollToBottomComponent?: () => any;
  alignTop: boolean;
  scrollToBottomStyle: any;
  infiniteScroll: boolean;
  isLoadingEarlier: boolean;
  forwardRef: any;
  onDragList: any;
  position: 'right' | 'center' | 'left';
  onListItemClick: any;
  botConfig: BotConfigModel;
  onHistoryLoaded: (messages: any[]) => any;
  onSendText?: any;
  renderAvatar?: (props: any) => any | null;
  showUserAvatar?: boolean;
  renderAvatarOnTop?: boolean;
  showAvatarForEveryMessage?: boolean;
  onPressAvatar?: (user: any) => void;
  onLongPressAvatar?: (user: any) => void;
}

interface MessageContainerState {
  showScrollBottom: boolean;
  hasMoreHististory: boolean;
  loadingHistory: boolean;
  isListScrollable: boolean;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerAlignTop: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    flex: 1,
    backgroundColor: Color.white,
  },
  history_container: {
    flex: 1,
    justifyContent: 'center', // center vertically
    alignItems: 'center', // center horizontally
  },
  heading: {
    fontSize: 14,
    fontWeight: '400',
    color: '#000',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    margin: 5,
    maxWidth: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadowProp: {
    shadowColor: '#171717',
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4, // Android shadow
  },
  contentContainerStyle: {
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  emptyChatContainer: {
    flex: 1,
    transform: [{ scaleY: -1 }],
  },
  headerWrapper: {
    flex: 1,
  },
  listStyle: {
    flex: 1,
  },
  scrollToBottomStyle: {
    opacity: 0.8,
    position: 'absolute',
    right: 10,
    bottom: 30,
    zIndex: 999,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: Color.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Color.black,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 1,
  },
});

export default class MessageContainer extends PureComponent<
  MessageContainerProps,
  MessageContainerState
> {
  private listLayoutHeight = 0;
  private listContentHeight = 0;
  // Scroll-to-message-top state (non-inverted lists only).
  private cellOffsets = new Map<number, number>();
  private anchorKey: string | null = null;
  private isFollowingAnchor = false;
  private scrollOffsetY = 0;
  private atBottom = true;
  private hasInitialScroll = false;
  // Restored chat: rows are still loading, stay at the latest message.
  private isRestoring = false;
  private restoreTimer?: ReturnType<typeof setTimeout>;
  private initialRows = Math.min(
    MAX_INITIAL_ROWS,
    Math.max(10, this.props.messages?.length || 0),
  );
  static contextType = ThemeContext;
  static defaultProps = {
    messages: [],
    isTyping: false,
    renderChatEmpty: null,
    renderFooter: null,
    renderMessage: null,
    onLoadEarlier: () => {},
    onQuickReply: () => {},
    inverted: false,
    loadEarlier: false,
    listViewProps: {},
    invertibleScrollViewProps: {},
    extraData: null,
    scrollToBottom: true,
    scrollToBottomOffset: 0,
    alignTop: false,
    scrollToBottomStyle: {},
    infiniteScroll: false,
    isLoadingEarlier: false,
    position: 'right',
    onListItemClick: undefined,
  };
  state: MessageContainerState = {
    showScrollBottom: false,
    hasMoreHististory: true,
    loadingHistory: false,
    isListScrollable: false,
  };

  renderFooter = (): any => {
    if (this.props.renderFooter) {
      return this.props.renderFooter();
    }

    return null;
  };

  scrollTo(options: { offset: number; animated?: boolean }): void {
    if (this.props.forwardRef && this.props.forwardRef.current && options) {
      this.props.forwardRef.current.scrollToOffset(options);
    }
  }

  scrollToBottom = (animated: boolean): void => {
    const { inverted } = this.props;
    this.clearAnchor();
    if (inverted) {
      this.scrollTo({ offset: 0, animated });
    } else if (this.props.forwardRef && this.props.forwardRef.current) {
      this.props.forwardRef?.current?.scrollToEnd({ animated });
    }
  };

  /**
   * Key used to find an anchored message in `messages`. Also matches the parts
   * of a message split by splitBotResponseOnBubbleBreak (`<messageId>_part_N...`):
   * for streamed replies the original messageId stays on the LAST part, so
   * applyAnchor's first match (top-to-bottom) is always the first bubble.
   */
  private static matchesKey(message: any, key: string): boolean {
    if (!message) {
      return false;
    }
    const messageId = message.messageId != null ? String(message.messageId) : '';
    return (
      messageId === key ||
      messageId.startsWith(`${key}_part_`) ||
      message.itemId === key ||
      message._id === key
    );
  }

  /**
   * Scrolls so the top of the given bot message sits at the top of the list,
   * and keeps it there while the reply grows (more bubbles, streaming text,
   * images loading). If the reply is shorter than the screen the list simply
   * ends at the bottom. Stops when the user drags the list or scrolls to the
   * bottom.
   */
  anchorToMessage = (key: string): void => {
    if (!key || this.props.inverted) {
      return;
    }
    this.stopRestoreScroll();
    this.anchorKey = key;
    this.isFollowingAnchor = true;
    requestAnimationFrame(() => this.applyAnchor());
  };

  clearAnchor = (): void => {
    this.anchorKey = null;
    this.isFollowingAnchor = false;
  };

  /**
   * Keeps a restored chat at the latest message while its rows load: a single
   * scroll uses an estimated height and can stop partway.
   */
  private startRestoreScroll = (): void => {
    this.isRestoring = true;
    this.continueRestoreScroll();
  };

  private continueRestoreScroll = (): void => {
    if (!this.isRestoring) {
      return;
    }
    // A reply anchored in the meantime wins.
    if (this.isFollowingAnchor) {
      this.stopRestoreScroll();
      return;
    }
    this.scrollToBottom(false);
    clearTimeout(this.restoreTimer);
    this.restoreTimer = setTimeout(this.stopRestoreScroll, RESTORE_SETTLE_MS);
  };

  private stopRestoreScroll = (): void => {
    this.isRestoring = false;
    clearTimeout(this.restoreTimer);
  };

  /** True if the user was at (or near) the bottom at the last scroll event. */
  isAtBottom = (): boolean => this.atBottom;

  /**
   * After the list viewport changes (keyboard, composer height): keep the
   * anchored message at the top, or stay at the bottom if the user was there.
   * Otherwise leave the scroll position alone.
   */
  keepScrollPosition = (animated: boolean = true): void => {
    if (this.props.inverted) {
      this.scrollToBottom(animated);
      return;
    }
    if (this.isFollowingAnchor && this.anchorKey) {
      this.applyAnchor();
    } else if (this.atBottom) {
      this.scrollToBottom(animated);
    }
  };

  private applyAnchor = (): void => {
    if (!this.anchorKey || !this.isFollowingAnchor || this.props.inverted) {
      return;
    }
    const key = this.anchorKey;
    const index = (this.props.messages || []).findIndex((m: any) =>
      MessageContainer.matchesKey(m, key),
    );
    if (index < 0) {
      return;
    }
    const y = this.cellOffsets.get(index);
    if (typeof y !== 'number') {
      return;
    }
    let top = y;
    const userY = this.cellOffsets.get(index - 1);
    if (
      this.props.messages[index - 1]?.type === 'user_message' &&
      typeof userY === 'number' &&
      y - userY <= this.listLayoutHeight * MAX_USER_MESSAGE_RATIO
    ) {
      // Show the user's message above the reply.
      top = userY;
    }
    const maxOffset = Math.max(0, this.listContentHeight - this.listLayoutHeight);
    const offset = Math.max(0, Math.min(top - ANCHOR_TOP_GAP, maxOffset));
    if (Math.abs(offset - this.scrollOffsetY) < 1) {
      return;
    }
    this.props.forwardRef?.current?.scrollToOffset({ offset, animated: true });
  };

  private onCellLayout = (index: number, y: number): void => {
    this.cellOffsets.set(index, y);
    if (this.isFollowingAnchor && this.anchorKey) {
      const message = this.props.messages?.[index];
      if (MessageContainer.matchesKey(message, this.anchorKey)) {
        this.applyAnchor();
      }
    }
  };

  /** Records each cell's y offset in the list content (for anchoring). */
  private CellRenderer = ({
    index,
    style,
    onLayout,
    children,
    cellKey,
    item,
    ...rest
  }: any) => (
    <View
      {...rest}
      style={style}
      onLayout={(e: any) => {
        onLayout?.(e);
        const y = e?.nativeEvent?.layout?.y;
        if (typeof index === 'number' && typeof y === 'number') {
          this.onCellLayout(index, y);
        }
      }}>
      {children}
    </View>
  );

  /** Content changed without a scroll event: refresh the bottom state and button. */
  private updateScrollButtonForContent = (): void => {
    if (this.props.inverted || !this.listLayoutHeight) {
      return;
    }
    const distanceFromBottom =
      this.listContentHeight - this.listLayoutHeight - this.scrollOffsetY;
    const showScrollBottom = distanceFromBottom > SCROLL_BUTTON_THRESHOLD;
    if (showScrollBottom !== this.state.showScrollBottom) {
      this.setState({ showScrollBottom });
    }
  };

  private onScrollBeginDrag = (event: any): void => {
    // The user took over: stop keeping the anchored message at the top.
    this.isFollowingAnchor = false;
    this.stopRestoreScroll();
    this.props.listViewProps?.onScrollBeginDrag?.(event);
  };

  componentDidUpdate(prevProps: MessageContainerProps): void {
    if ((this.props.messages?.length || 0) < (prevProps.messages?.length || 0)) {
      // Chat cleared or replaced: stored offsets belong to old rows.
      this.cellOffsets.clear();
      if (!this.props.messages?.length) {
        this.clearAnchor();
        this.stopRestoreScroll();
        this.hasInitialScroll = false;
        this.atBottom = true;
      }
    } else if (
      !this.props.inverted &&
      !prevProps.messages?.length &&
      (this.props.messages?.length || 0) > 1
    ) {
      // History loaded into an empty chat.
      this.hasInitialScroll = true;
      this.startRestoreScroll();
    }
  }

  componentWillUnmount(): void {
    this.stopRestoreScroll();
  }

  handleOnScroll = (event: any): void => {
    const {
      nativeEvent: {
        contentOffset: { y: contentOffsetY },
        contentSize: { height: contentSizeHeight },
        layoutMeasurement: { height: layoutMeasurementHeight },
      },
    } = event;
    const { scrollToBottomOffset } = this.props;
    if (this.props.onDragList) {
      this.props.onDragList();
    }
    if (this.props.inverted) {
      if (contentOffsetY > scrollToBottomOffset) {
        this.setState({ showScrollBottom: true });
      } else {
        this.setState({ showScrollBottom: false });
      }
    } else {
      this.scrollOffsetY = contentOffsetY;
      const distanceFromBottom =
        contentSizeHeight - layoutMeasurementHeight - contentOffsetY;
      this.atBottom = distanceFromBottom <= NEAR_BOTTOM_THRESHOLD;
      const showScrollBottom =
        distanceFromBottom >
        Math.max(scrollToBottomOffset || 0, SCROLL_BUTTON_THRESHOLD);
      if (showScrollBottom !== this.state.showScrollBottom) {
        this.setState({ showScrollBottom });
      }
    }
  };

  /** Most recent bot_response in the list that has an icon (for streaming chunks that omit icon). */
  private getFallbackBotIcon = (messages: any[]): string | null => {
    if (!messages?.length) return null;
    for (let i = 0; i < messages.length; i++) {
      const m = messages[i];
      if (m?.type === 'bot_response' && m?.icon) return m.icon;
    }
    return null;
  };

  renderRow = ({ item, index }: { item: any; index: number }): any => {
    const { messages, inverted, ...restProps } = this.props;
    const sourceMessage = item;
    if (messages && item) {
      const previousMessage =
        (inverted ? messages[index + 1] : messages[index - 1]) || {};
      const nextMessage =
        (inverted ? messages[index - 1] : messages[index + 1]) || {};

      let position = this.props.position;
      let isDisplayTime = true;
      switch (item.type) {
        case 'bot_response': {
          const liveAgentInfo = extractLiveAgentInfo(item);
          position = liveAgentInfo?.senderType === 'system' ? 'center' : 'left';

          if (
            item.message &&
            item.message[0] &&
            item.message[0].component &&
            item.message[0].component.payload &&
            item.message[0].component.payload.type &&
            item.message[0].component.type === 'template' &&
            item.message[0].component.payload.payload &&
            item.message[0].component.payload.payload.template_type &&
            item.message[0].component.payload.payload.template_type !==
            TEMPLATE_TYPES.START_TIMER &&
            item.message[0].component.payload.payload.template_type !==
            TEMPLATE_TYPES.QUICK_REPLIES &&
            item.message[0].component.payload.payload.template_type !==
            TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE &&
            item.message[0].component.payload.payload.template_type !==
            TEMPLATE_TYPES.SYSTEM_TEMPLATE
          ) {
            //position = 'center';
            //isDisplayTime = false;
          }
          if (
            item?.message?.[0]?.component?.type === 'template' &&
            item?.message?.[0]?.component?.payload?.type === 'image' &&
            item.message[0].component.payload?.payload
          ) {
            isDisplayTime = false;
          }

          break;
        }
        case 'user_message':
          position = 'right';
          break;

        default: {
          const liveAgentInfo = extractLiveAgentInfo(item);
          if (liveAgentInfo?.senderType === 'system') {
            position = 'center';
          } else if (liveAgentInfo?.senderType === 'user') {
            position = 'left';
          }
          break;
        }
      }
      let totalLength = messages ? messages.length : 0;
      item = {
        ...item,
        totalLength: totalLength,
        itemIndex: index,
        position: position,
      };

      const messageProps = {
        ...restProps,
        key: item._id,
        currentMessage: item,
        previousMessage,
        inverted,
        nextMessage,
        itemIndex: index,
        isFirstMsz: inverted ? totalLength - 1 === index : index === 0,
        position: position,
        onListItemClick: this.onListItemClick,
        onSendText: this.props.onSendText,
        isDisplayTime: isDisplayTime,
      };

      if (this.props.renderMessage) {
        return this.props.renderMessage(messageProps);
      }
      const theme = this.context as IThemeType;
      return (
        <MessageErrorBoundary message={sourceMessage}>
          <Message {...messageProps} theme={theme} />
        </MessageErrorBoundary>
      );
    }
    return null;
  };

  private onListItemClick = (
    template_type?: string,
    item?: any,
    isFromViewMore?: boolean,
  ) => {
    if (this.props.onListItemClick) {
      const theme = this.context as ThemeType;
      this.props.onListItemClick(template_type, item, isFromViewMore, theme);
    }
  };

  renderChatEmpty = (): any => {
    if (this.props.renderChatEmpty) {
      return this.props.inverted ? (
        <View style={styles.emptyChatContainer}>
          {this.props.renderChatEmpty()}
        </View>
      ) : (
        this.props.renderChatEmpty()
      );
    }
    return <View style={styles.container} />;
  };

  renderHeaderWrapper = (): any => {
    const loadEarlierContent = this.renderLoadEarlier();
    if (!loadEarlierContent) {
      return null;
    }
    return <View style={styles.headerWrapper}>{loadEarlierContent}</View>;
  };

  renderScrollBottomComponent(): any {
    const { scrollToBottomComponent } = this.props;

    if (scrollToBottomComponent) {
      return scrollToBottomComponent();
    }

    return (
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path
          d="M12 5v14M5 12l7 7 7-7"
          stroke={Color.black}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  renderScrollToBottomWrapper(): any {
    const propsStyle = this.props.scrollToBottomStyle || {};
    return (
      <View style={[styles.scrollToBottomStyle, propsStyle]}>
        <TouchableOpacity
          onPress={() => {
            this.setState({ showScrollBottom: false });
            this.scrollToBottom(true);
          }}
          accessibilityRole="button"
          accessibilityLabel="Scroll to the latest message"
          hitSlop={{ top: 5, left: 5, right: 5, bottom: 5 }}
        >
          {this.renderScrollBottomComponent()}
        </TouchableOpacity>
      </View>
    );
  }

  onLayoutList = (e: any): void => {
    const height = e?.nativeEvent?.layout?.height;
    if (
      typeof height === 'number' &&
      height > 0 &&
      height !== this.listLayoutHeight
    ) {
      this.listLayoutHeight = height;
      requestAnimationFrame(() => {
        this.setState({ isListScrollable: this.isListScrollable() });
      });
    }
    if (
      !this.props.inverted &&
      !!this.props.messages &&
      this.props.messages?.length
    ) {
      if (!this.hasInitialScroll) {
        // First layout with messages (history / restored chat): start at the bottom.
        this.hasInitialScroll = true;
        this.startRestoreScroll();
      } else {
        // Viewport resized (keyboard, composer): don't jump to the bottom.
        requestAnimationFrame(() => this.keepScrollPosition(true));
      }
    }
  };

  private isListScrollable = (): boolean => {
    if (this.listLayoutHeight && this.listContentHeight) {
      const canScroll = this.listContentHeight > this.listLayoutHeight + 1;
      return canScroll;
    }
    return false;
  };

  onEndReached = (distanceFromEnd: number): void => {
    const { loadEarlier, onLoadEarlier, infiniteScroll, isLoadingEarlier } =
      this.props;
    if (
      infiniteScroll &&
      distanceFromEnd > 0 &&
      distanceFromEnd <= 100 &&
      loadEarlier &&
      onLoadEarlier &&
      !isLoadingEarlier &&
      Platform.OS !== 'web'
    ) {
      onLoadEarlier();
    }
  };

  getItemId = (pattern?: string): string => {
    let _pattern = pattern || 'xyxxyx';
    _pattern = _pattern.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    return _pattern;
  };

  keyExtractor = (item: any): string => {
    const itemId = item?.timeMillis;
    item = {
      ...item,
      itemId,
    };
    return item.itemId;
    // }
  };

  loadHistory = async () => {
    if (this.state.hasMoreHististory) {
      const apiService = new ApiService(
        this.props.botConfig.botUrl,
        KoreBotClient.getInstance(),
      );
      await apiService.getBotHistory(
        this.props.messages.length,
        10,
        this.props.botConfig,
        (response: any) => {
          this.setState({ loadingHistory: false });
          if (response == null) {
            return;
          }
          this.setState({ hasMoreHististory: response.data.moreAvailable });
          this.props.onHistoryLoaded(response.data.botHistory);
        },
      );
    } else {
      await new Promise((res) => setTimeout(res, 1000));
      this.setState({ loadingHistory: false });
    }
  };

  private renderLoadEarlier = () => {
    if (this.props.renderLoadEarlier) {
      return this.props.renderLoadEarlier(this.props);
    }
    return null;
  };

  render() {
    const { inverted } = this.props;
    return (
      <View
        style={[
          this.props.alignTop ? styles.containerAlignTop : styles.container,
          { backgroundColor: this.getBackgroundColor() },
        ]}
        onTouchStart={() => {
          Keyboard.dismiss();
        }}
      >
        {this.state.showScrollBottom && this.props.scrollToBottom !== false
          ? this.renderScrollToBottomWrapper()
          : null}
        <FlatList
          ref={this.props.forwardRef}
          extraData={[this.props.extraData, this.props.isTyping]}
          keyExtractor={this.keyExtractor}
          initialNumToRender={this.initialRows}
          enableEmptySections
          automaticallyAdjustContentInsets={false}
          inverted={inverted}
          showsVerticalScrollIndicator={false}
          data={this.props.messages}
          contentContainerStyle={[
            styles.contentContainerStyle,
            this.props.listViewProps?.contentContainerStyle,
          ]}
          renderItem={this.renderRow}
          {...this.props.invertibleScrollViewProps}
          ListEmptyComponent={this.renderChatEmpty}
          ListFooterComponent={
            inverted ? this.renderHeaderWrapper : this.renderFooter
          }
          ListHeaderComponent={
            inverted ? this.renderFooter : this.renderHeaderWrapper
          }
          onScroll={this.handleOnScroll}
          scrollEventThrottle={100}
          onLayout={this.onLayoutList}
          onEndReached={this.onEndReached}
          onEndReachedThreshold={0.1}
          {...this.props.listViewProps}
          CellRendererComponent={inverted ? undefined : this.CellRenderer}
          onScrollBeginDrag={this.onScrollBeginDrag}
          nestedScrollEnabled={true}
          scrollEnabled={true}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          estimatedItemSize={100}
          contentInsetAdjustmentBehavior="scrollableAxes"
          scrollIndicatorInsets={{ top: 0, left: 20, bottom: 0, right: 0 }}
          onContentSizeChange={(w, h) => {
            if (
              typeof h === 'number' &&
              h > 0 &&
              h !== this.listContentHeight
            ) {
              this.listContentHeight = h;
              requestAnimationFrame(() => {
                this.setState({ isListScrollable: this.isListScrollable() });
                this.updateScrollButtonForContent();
                // Content grew (more bubbles, streamed text, images): keep the
                // anchored reply at the top, or follow it while it is short.
                this.applyAnchor();
                this.continueRestoreScroll();
              });
            }
          }}
        />
        {this.state.loadingHistory ? (
          <ActivityIndicator
            size="large"
            style={{ flex: 1, width: getWindowWidth(), position: 'absolute' }}
          />
        ) : (
          <></>
        )}
      </View>
    );
  }
  private getBackgroundColor = () => {
    const theme = this.context as ThemeType;

    if (theme?.v3?.body?.background?.type === 'color') {
      return theme?.v3?.body?.background?.color || '#FFFFFF';
    }

    return '#FFFFFF';
  };
}
