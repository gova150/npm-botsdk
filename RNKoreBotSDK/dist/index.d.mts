import * as React from 'react';
import React__default, { PureComponent, Component, RefObject } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
export { APP_STATE, default as KoreBotClient, RTM_EVENT } from 'rn-kore-bot-socket-lib-v79';
import * as react_native_sound from 'react-native-sound';

declare const MAX_SOURCE_LIMIT = 1;
declare const LIMIT_MESSAGE: string;
declare const MAX_FILE_NAME_LENGTH = 24;
declare const FILE_CONTEXT: string;
declare const attach_menu_buttons: {
    id: number;
    title: string;
}[];
declare const CONNECTION_STATE: {
    CONNECTING: number;
    CONNECTED: number;
    DISCONNECTED: number;
};
declare const HeaderIconsId: {
    BACK: string;
    HELP: string;
    LIVE_AGENT: string;
    MINIMISE: string;
    CLOSE: string;
    THREE_DOTS: string;
    RECONNECT: string;
    EXPAND: string;
};
declare const ChatHeaderType: {
    COMPACT: string;
    LARGE: string;
    MEDIUM: string;
    REGULAR: string;
};
declare const SHOW_BUTTONS_LIMIT: number;
declare const MAX_INPUT_TEXT_LENGTH: number;
declare const MIN_COMPOSER_HEIGHT: number;
declare const MIN_TOOL_BAR_HEIGHT: number;
declare const MAX_TOOL_BAR_HEIGHT: number;
declare const MIN_HEADER_HEIGHT: number;
declare const BRANDING_RESPONSE_FILE = "branding";
declare const MAX_COMPOSER_HEIGHT = 200;
declare const DEFAULT_PLACEHOLDER = "Type a message";
declare const DATE_FORMAT = "ll";
declare const TIME_FORMAT = "LT, ddd";
declare const BOT_ICON_URL = "BOT_ICON_URL";
declare const URL_VERSION = "/1.1";
declare const TEMPLATE_TYPES: {
    TEXT: string;
    BUTTON: string;
    CUSTOM: string;
    OTHER: string;
    AUDIO_MESSAGE: string;
    VIDEO_MESSAGE: string;
    LINK_MESSAGE: string;
    IMAGE_MESSAGE: string;
    CARD_TEMPLATE: string;
    LIST_TEMPLATE: string;
    IMAGE_TEMPLATE: string;
    TABLE_TEMPLATE: string;
    QUICK_REPLIES: string;
    HIDDEN_DIALOG: string;
    ERROR_TEMPLATE: string;
    CAROUSEL_TEMPLATE: string;
    LIVE_AGENT_TEMPLATE: string;
    SYSTEM_TEMPLATE: string;
    START_TIMER: string;
    ADVANCED_LIST_TEMPLATE: string;
    MINI_TABLE_TEMPLATE: string;
    BAR_CHART_TEMPLATE: string;
    PIE_CHART_TEMPLATE: string;
    LINE_CHART_TEMPLATE: string;
    DATE_TEMPLATE: string;
    DATE_RANGE_TEMPLATE: string;
    TABLE_LIST_TEMPLATE: string;
    ADVANCED_MULTI_SELECT_TEMPLATE: string;
    MULTI_SELECT_TEMPLATE: string;
    RADIO_OPTION_TEMPLATE: string;
    LIST_VIEW_TEMPLATE: string;
    DROPDOWN_TEMPLATE: string;
    FEEDBACK_TEMPLATE: string;
    FEEDBACK_SURVEY_TEMPLATE: string;
    FORM_TEMPLATE: string;
    CLOCK_TEMPLATE: string;
    LISTWIDGET_TEMPLATE: string;
    USER_ATTACHEMENT_TEMPLATE: string;
    ARTICLE_TEMPLATE: string;
    ANSWER_TEMPLATE: string;
    OTP_TEMPLATE: string;
    RESET_PIN_TEMPLATE: string;
    DIGITALFORM_TEMPLATE: string;
    PDF_DOWNLOAD_TEMPLATE: string;
    PDF_DATA_RESPONSE: string;
    INTERNAL_APP_NAVIGATION_TEMPLATE: string;
    FORM_BUTTON_TEMPLATE: string;
    CUSTOM_TEMPLATE_DISPLAY_CLAIMS: string;
    CLAIM_MORE_DETAILS_TEMPLATE: string;
    CUSTOM_TEMPLATE_DISPLAY_REFERRALS: string;
    CUSTOM_TEMPLATE_DISPLAY_AUTHORIZATIONS: string;
    AGENT_START_TYPING: string;
    AGENT_STOP_TYPING: string;
};
declare const RENDER_KORA_BUBBLE = "RENDER_KORA_BUBBLE";
declare const KORA_ITEM_CLICK = "KORA_ITEM_CLICK";
interface ButtonTheme {
    ACTIVE_BG_COLOR: any;
    ACTIVE_TXT_COLOR: any;
    INACTIVE_BG_COLOR: any;
    INACTIVE_TXT_COLOR: any;
}
interface HEADER_ICON {
    ICON_1: 'icon-1';
    ICON_2: 'icon-2';
    ICON_3: 'icon-3';
    ICON_4: 'icon-4';
}
interface BubbleTheme {
    BUBBLE_LEFT_BG_COLOR: any;
    BUBBLE_LEFT_TEXT_COLOR: any;
    BUBBLE_RIGHT_BG_COLOR: any;
    BUBBLE_RIGHT_TEXT_COLOR: any;
}
declare const WelcomeHeaderConstants: {
    COMPACT: string;
    LARGE: string;
    MEDIUM: string;
    REGULAR: string;
};

interface ThemeType {
    _id?: string;
    streamId?: string;
    __v?: number;
    activeTheme?: boolean;
    createdBy?: string;
    createdOn?: string;
    defaultTheme?: boolean;
    lastModifiedBy?: string;
    lastModifiedOn?: string;
    refId?: string;
    state?: string;
    themeName?: string;
    v3?: {
        general?: {
            bot_icon?: string;
            size?: string;
            themeType?: string;
            colors?: {
                primary?: string;
                secondary?: string;
                primary_text?: string;
                secondary_text?: string;
                useColorPaletteOnly?: boolean;
            };
        };
        chat_bubble?: {
            style?: string;
            icon?: {
                icon_url?: string;
                size?: string;
                type?: string;
            };
            minimise?: {
                icon?: string;
                theme?: string;
                type?: string;
            };
            sound?: string;
            alignment?: string;
            animation?: string;
            expand_animation?: string;
            primary_color?: string;
            secondary_color?: string;
        };
        welcome_screen?: {
            show?: boolean;
            layout?: string;
            logo?: {
                logo_url?: string;
            };
            title?: {
                name?: string;
            };
            sub_title?: {
                name?: string;
            };
            note?: {
                name?: string;
            };
            background?: {
                type?: string;
                color?: string;
                img?: string;
            };
            top_fonts?: {
                color?: string;
            };
            bottom_background?: {
                color?: string;
            };
            templates?: any;
            starter_box?: {
                show?: boolean;
                icon?: {
                    show?: boolean;
                };
                title?: string;
                sub_text?: string;
                start_conv_button?: {
                    color?: string;
                };
                start_conv_text?: {
                    color?: string;
                };
                quick_start_buttons?: {
                    show?: boolean;
                    style?: string;
                    buttons?: any;
                    input?: string;
                    action?: {
                        type?: string;
                        value?: string;
                    };
                };
            };
            static_links?: {
                show?: boolean;
                layout?: string;
                links?: any;
            };
            promotional_content?: {
                show?: boolean;
                promotions?: any;
            };
        };
        header?: {
            bg_color?: string;
            size?: string;
            icon?: {
                show?: boolean;
                icon_url?: string;
                type?: string;
            };
            icons_color?: string;
            title?: {
                name?: string;
                color?: string;
            };
            sub_title?: {
                name?: string;
                color?: string;
            };
            buttons?: {
                close?: {
                    show?: boolean;
                    icon?: string;
                };
                minimise?: {
                    show?: boolean;
                    icon?: string;
                };
                expand?: {
                    show?: boolean;
                    icon?: string;
                };
                reconnect?: {
                    show?: boolean;
                    icon?: string;
                };
                threeDots?: {
                    show?: boolean;
                    icon?: string;
                };
                help?: {
                    show?: boolean;
                    action?: {
                        type?: string;
                        value?: string;
                        icon?: string;
                    };
                };
                live_agent?: {
                    show?: boolean;
                    action?: {
                        type?: string;
                        value?: string;
                        icon?: string;
                    };
                };
            };
        };
        footer?: {
            bg_color?: string;
            layout?: string;
            compose_bar?: {
                bg_color?: string;
                'outline-color'?: string;
                placeholder?: string;
            };
            icons_color?: string;
            buttons?: {
                menu?: {
                    show?: boolean;
                    icon_color?: string;
                    actions?: any;
                };
                emoji?: {
                    show?: boolean;
                    icon?: string;
                };
                microphone?: {
                    show?: boolean;
                    icon?: string;
                };
                speaker: {
                    show: boolean;
                    icon: string;
                };
                attachment?: {
                    show?: boolean;
                    icon?: string;
                };
            };
        };
        body?: {
            background?: {
                type?: string;
                color?: string;
                img?: string;
            };
            font?: {
                family?: string;
                size?: string;
                style?: string;
            };
            user_message?: {
                bg_color?: string;
                color?: string;
            };
            bot_message?: {
                bg_color?: string;
                color?: string;
            };
            agent_message?: {
                bg_color?: string;
                color?: string;
                separator?: string;
                icon?: {
                    show?: string;
                    icon_url?: string;
                };
                title?: {
                    name?: string;
                    color?: string;
                };
                sub_title?: {
                    name?: string;
                    color?: string;
                };
            };
            time_stamp?: {
                show?: boolean;
                show_type?: string;
                position?: string;
                separator?: string;
                color?: string;
            };
            icon?: {
                show?: boolean;
                user_icon?: boolean;
                bot_icon?: boolean;
                agent_icon?: boolean;
                avatar_position?: 'top' | 'bottom';
            };
            buttons?: {
                bg_color?: string;
                color?: string;
            };
            bubble_style?: string;
            primaryColor?: string;
            primaryHoverColor?: string;
            secondaryColor?: string;
            secondaryHoverColor?: string;
            img?: string;
        };
    };
    version?: string;
}

interface IThemeType extends ThemeType {
    _id?: string;
    streamId?: string;
    __v?: number;
    activeTheme?: boolean;
    createdBy?: string;
    createdOn?: string;
    defaultTheme?: boolean;
    lastModifiedBy?: string;
    lastModifiedOn?: string;
    refId?: string;
    state?: string;
    themeName?: string;
    v3?: {
        general?: {
            bot_icon?: string;
            size?: string;
            themeType?: string;
            colors?: {
                primary?: string;
                secondary?: string;
                primary_text?: string;
                secondary_text?: string;
                useColorPaletteOnly?: boolean;
            };
        };
        chat_bubble?: {
            style?: string;
            icon?: {
                icon_url?: string;
                size?: string;
                type?: string;
            };
            minimise?: {
                icon?: string;
                theme?: string;
                type?: string;
            };
            sound?: string;
            alignment?: string;
            animation?: string;
            expand_animation?: string;
            primary_color?: string;
            secondary_color?: string;
        };
        welcome_screen?: {
            show?: boolean;
            layout?: string;
            logo?: {
                logo_url?: string;
            };
            title?: {
                name?: string;
            };
            sub_title?: {
                name?: string;
            };
            note?: {
                name?: string;
            };
            background?: {
                type?: string;
                color?: string;
                img?: string;
            };
            top_fonts?: {
                color?: string;
            };
            bottom_background?: {
                color?: string;
            };
            templates?: any;
            starter_box?: {
                show?: boolean;
                icon?: {
                    show?: boolean;
                };
                title?: string;
                sub_text?: string;
                start_conv_button?: {
                    color?: string;
                };
                start_conv_text?: {
                    color?: string;
                };
                quick_start_buttons?: {
                    show?: boolean;
                    style?: string;
                    buttons?: any;
                    input?: string;
                    action?: {
                        type?: string;
                        value?: string;
                    };
                };
            };
            static_links?: {
                show?: boolean;
                layout?: string;
                links?: any;
            };
            promotional_content?: {
                show?: boolean;
                promotions?: any;
            };
        };
        header?: {
            bg_color?: string;
            size?: string;
            icon?: {
                show?: boolean;
                icon_url?: string;
                type?: string;
            };
            icons_color?: string;
            title?: {
                name?: string;
                color?: string;
            };
            sub_title?: {
                name?: string;
                color?: string;
            };
            buttons?: {
                close?: {
                    show?: boolean;
                    icon?: string;
                };
                minimise?: {
                    show?: boolean;
                    icon?: string;
                };
                expand?: {
                    show?: boolean;
                    icon?: string;
                };
                reconnect?: {
                    show?: boolean;
                    icon?: string;
                };
                help?: {
                    show?: boolean;
                    action?: {
                        type?: string;
                        value?: string;
                        icon?: string;
                    };
                };
                live_agent?: {
                    show?: boolean;
                    action?: {
                        type?: string;
                        value?: string;
                        icon?: string;
                    };
                };
            };
        };
        footer?: {
            bg_color?: string;
            layout?: string;
            compose_bar?: {
                bg_color?: string;
                'outline-color'?: string;
                placeholder?: string;
            };
            icons_color?: string;
            buttons?: {
                menu?: {
                    show?: boolean;
                    icon_color?: string;
                    actions?: any;
                };
                emoji?: {
                    show?: boolean;
                    icon?: string;
                };
                microphone?: {
                    show?: boolean;
                    icon?: string;
                };
                speaker: {
                    show: boolean;
                    icon: string;
                };
                attachment?: {
                    show?: boolean;
                    icon?: string;
                    icon_color?: string;
                };
            };
        };
        body?: {
            background?: {
                type?: string;
                color?: string;
                img?: string;
            };
            font?: {
                family?: string;
                size?: 'small' | 'medium' | 'large';
                style?: string;
            };
            user_message?: {
                bg_color?: string;
                color?: string;
            };
            bot_message?: {
                bg_color?: string;
                color?: string;
            };
            agent_message?: {
                bg_color?: string;
                color?: string;
                separator?: string;
                icon?: {
                    show?: string;
                    icon_url?: string;
                };
                title?: {
                    name?: string;
                    color?: string;
                };
                sub_title?: {
                    name?: string;
                    color?: string;
                };
            };
            time_stamp?: {
                show?: boolean;
                show_type?: string;
                position?: string;
                separator?: string;
                color?: string;
            };
            icon?: {
                show?: boolean;
                user_icon?: boolean;
                bot_icon?: boolean;
                agent_icon?: boolean;
                avatar_position?: 'top' | 'bottom';
            };
            buttons?: {
                bg_color?: string;
                color?: string;
            };
            bubble_style?: 'balloon' | 'rounded' | 'rectangle';
            primaryColor?: string;
            primaryHoverColor?: string;
            secondaryColor?: string;
            secondaryHoverColor?: string;
            img?: string;
        };
    };
    version?: string;
}

interface BotTemplateProps {
    templateType: string;
    textContainerStyle?: any;
    payload?: any;
    theme?: IThemeType;
    renderMessageText?: (props: any) => React.ReactNode;
    currentMessage?: {
        message?: any;
        pending: any;
        received: any;
        sent: any;
        text?: any;
        createdOn?: any | null;
        image?: any | null;
        user: {
            _id: string;
            name: string;
        };
    };
    messageTextProps?: any;
    onListItemClick?: any;
    onSeeMoreClick?: any;
}
interface BotTemplateState {
}
interface onListItemClickProps {
    templateType: string;
    item?: any;
}
declare class BotTemplate extends React.Component<BotTemplateProps, BotTemplateState> {
    static defaultProps: {
        currentMessage: null;
    };
    private renderBubbleViews;
    private renderMessageText;
    private renderBotText;
    render(): string | number | bigint | boolean | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode>> | React.JSX.Element;
}

interface BaseViewProps {
    position?: 'left' | 'right' | 'center';
    payload?: any;
    theme?: IThemeType;
    onListItemClick?: any;
    onBottomSheetClose?: any;
}
interface BaseViewState {
}
declare class BaseView<T extends BaseViewProps, S extends BaseViewState> extends React.Component<T, S> {
    static contextType: React.Context<ThemeType>;
    static propTypes: {
        payload: {};
        onListItemClick: undefined;
        onBottomSheetClose: undefined;
    };
    constructor(props: T);
    static defaultProps: {
        position: 'left';
    };
    protected isViewDisable: () => boolean;
}

interface CustomViewProps extends BaseViewProps {
    payload: any;
    isLastMessage: boolean;
    onListItemClick: any;
}
interface CustomViewState extends BaseViewState {
}
declare class CustomTemplate<T extends CustomViewProps, S extends CustomViewState> extends BaseView<T, S> {
    static contextType: React.Context<ThemeType>;
    static propTypes: {
        payload: {};
        onListItemClick: undefined;
        onBottomSheetClose: undefined;
    };
    constructor(props: T);
}

interface AvatarProps {
    renderAvatarOnTop?: boolean;
    showAvatarForEveryMessage?: boolean;
    position: 'left' | 'right' | 'center';
    currentMessage?: {
        user: any;
    };
    previousMessage?: any;
    nextMessage?: any;
    onPressAvatar: (user: any) => void;
    onLongPressAvatar: (user: any) => void;
    renderAvatar?: (props: any) => React__default.ReactNode;
    containerStyle?: {
        left?: StyleProp<ViewStyle>;
        right?: StyleProp<ViewStyle>;
        center?: StyleProp<ViewStyle>;
    };
    imageStyle?: {
        left?: StyleProp<ViewStyle>;
        right?: StyleProp<ViewStyle>;
        center?: StyleProp<ViewStyle>;
    };
    textStyle?: StyleProp<ViewStyle>;
}

interface MessageProps {
    renderAvatar?: (props: AvatarProps) => any | null;
    showUserAvatar?: boolean;
    renderAvatarOnTop?: boolean;
    showAvatarForEveryMessage?: boolean;
    onPressAvatar?: (user: any) => void;
    onLongPressAvatar?: (user: any) => void;
    renderDay?: (props: MessageProps) => any | null;
    position: 'left' | 'right' | 'center';
    currentMessage: any;
    nextMessage?: any;
    previousMessage?: any;
    user: any;
    inverted?: boolean;
    containerStyle?: {
        left?: any;
        right?: any;
        center?: any;
    };
    shouldUpdateMessage?: any;
    itemIndex?: any;
    isFirstMsz: boolean;
    key?: any;
    textStyle?: any;
    onListItemClick: any;
    onSendText: any;
    isDisplayTime: boolean;
    theme: IThemeType;
    fallbackBotIcon?: string | null;
}

/**
 * Bot configuration model for Kore.ai Bot SDK (React Native).
 * Supports:
 * 1. Pre-fetched static JWT token (`jwtToken`)
 * 2. Enterprise dynamic token callback for expiry & reconnects (`getJwtToken`)
 * 3. Custom data object (`customData`)
 * 4. Legacy STS credentials (`clientId`, `clientSecret`, `identity`, `value_aud`)
 */
interface BotConfigModel {
    botName: string;
    botId: string;
    botUrl: string;
    jwtToken?: string;
    getJwtToken?: () => Promise<string> | string;
    customData?: Record<string, any>;
    clientId?: string;
    clientSecret?: string;
    identity?: string;
    userName?: string;
    jwtServerUrl?: string;
    value_aud?: string;
    isWebHook?: boolean;
    isHeaderVisible?: boolean;
    isFooterVisible?: boolean;
    [key: string]: any;
}

interface MessageContainerProps {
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
declare class MessageContainer extends PureComponent<MessageContainerProps, MessageContainerState> {
    private listLayoutHeight;
    private listContentHeight;
    private cellOffsets;
    private anchorKey;
    private isFollowingAnchor;
    private scrollOffsetY;
    private atBottom;
    private hasInitialScroll;
    private isRestoring;
    private restoreTimer?;
    private initialRows;
    static contextType: React.Context<ThemeType>;
    static defaultProps: {
        messages: any[];
        isTyping: boolean;
        renderChatEmpty: any;
        renderFooter: any;
        renderMessage: any;
        onLoadEarlier: () => void;
        onQuickReply: () => void;
        inverted: boolean;
        loadEarlier: boolean;
        listViewProps: {};
        invertibleScrollViewProps: {};
        extraData: any;
        scrollToBottom: boolean;
        scrollToBottomOffset: number;
        alignTop: boolean;
        scrollToBottomStyle: {};
        infiniteScroll: boolean;
        isLoadingEarlier: boolean;
        position: string;
        onListItemClick: any;
    };
    state: MessageContainerState;
    renderFooter: () => any;
    scrollTo(options: {
        offset: number;
        animated?: boolean;
    }): void;
    scrollToBottom: (animated: boolean) => void;
    /**
     * Key used to find an anchored message in `messages`. Also matches the parts
     * of a message split by splitBotResponseOnBubbleBreak (`<messageId>_part_N...`):
     * for streamed replies the original messageId stays on the LAST part, so
     * applyAnchor's first match (top-to-bottom) is always the first bubble.
     */
    private static matchesKey;
    /**
     * Scrolls so the top of the given bot message sits at the top of the list,
     * and keeps it there while the reply grows (more bubbles, streaming text,
     * images loading). If the reply is shorter than the screen the list simply
     * ends at the bottom. Stops when the user drags the list or scrolls to the
     * bottom.
     */
    anchorToMessage: (key: string) => void;
    clearAnchor: () => void;
    /**
     * Keeps a restored chat at the latest message while its rows load: a single
     * scroll uses an estimated height and can stop partway.
     */
    private startRestoreScroll;
    private continueRestoreScroll;
    private stopRestoreScroll;
    /** True if the user was at (or near) the bottom at the last scroll event. */
    isAtBottom: () => boolean;
    /**
     * After the list viewport changes (keyboard, composer height): keep the
     * anchored message at the top, or stay at the bottom if the user was there.
     * Otherwise leave the scroll position alone.
     */
    keepScrollPosition: (animated?: boolean) => void;
    private applyAnchor;
    private onCellLayout;
    /** Records each cell's y offset in the list content (for anchoring). */
    private CellRenderer;
    /** Content changed without a scroll event: refresh the bottom state and button. */
    private updateScrollButtonForContent;
    private onScrollBeginDrag;
    componentDidUpdate(prevProps: MessageContainerProps): void;
    componentWillUnmount(): void;
    handleOnScroll: (event: any) => void;
    /** Most recent bot_response in the list that has an icon (for streaming chunks that omit icon). */
    private getFallbackBotIcon;
    renderRow: ({ item, index }: {
        item: any;
        index: number;
    }) => any;
    private onListItemClick;
    renderChatEmpty: () => any;
    renderHeaderWrapper: () => any;
    renderScrollBottomComponent(): any;
    renderScrollToBottomWrapper(): any;
    onLayoutList: (e: any) => void;
    private isListScrollable;
    onEndReached: (distanceFromEnd: number) => void;
    getItemId: (pattern?: string) => string;
    keyExtractor: (item: any) => string;
    loadHistory: () => Promise<void>;
    private renderLoadEarlier;
    render(): React.JSX.Element;
    private getBackgroundColor;
}

type Props = {
    thisRef?: any;
};
type State = {
    isModalVisible: boolean;
    title: string;
    message: string;
    onPress: any;
};
declare class CustomAlertComponent extends Component<Props, State> {
    state: State;
    componentDidMount(): void;
    showAlert: (title: string, message: string, onPress?: any) => void;
    hideAlert: () => void;
    render(): React__default.JSX.Element;
}

interface KoraChatProps {
    messages?: any[];
    messagesContainerStyle?: any;
    text?: string | null;
    actionSheet: any;
    _actionSheetRef?: any;
    inverted: any;
    locale: string | null;
    isTyping?: boolean;
    onDragList: any;
    onSend: any;
    onInputTextChanged: any;
    renderSuggestionsView: any;
    renderMediaView: any;
    initialText?: any;
    minComposerHeight: number;
    textInputProps: any;
    maxInputLength: number;
    renderInputToolbar: any;
    renderComposer: any;
    renderSend: any;
    renderChatFooter: any;
    renderLoading: any;
    renderTypingIndicator: any;
    wrapInSafeArea: any;
    parsePatterns?: any;
    alignTop: boolean;
    alwaysShowSend?: boolean;
    scrollToBottom?: boolean;
    style?: any;
    onListItemClick?: any;
    onLongPress?: any;
    botConfig: BotConfigModel;
    renderQuickRepliesView?: any;
    renderChatHeader?: any;
    onHeaderActionsClick?: any;
    /** Called after the default Close action sends its bot-side close event. */
    onClose?: () => void;
    navigation?: any;
    route?: any;
    statusBarColor?: (colorCode: any) => void;
    onAppNavigation?: (navigationUrl: string, item: any) => void;
    /** Optional callback invoked with the full URL when an external link is clicked inside chat. Stops default browser opening when provided. */
    onExternalLinkClick?: (url: string, item?: any) => void;
    leaveChatTitle?: string;
    leaveChatTitleColor?: string;
    leaveChatDescription?: string;
    leaveChatSubtitleColor?: string;
    leaveChatConfirmText?: string;
    leaveChatCancelText?: string;
    leaveChatPrimaryColor?: string;
    leaveChatPrimaryBorderColor?: string;
    leaveChatPrimaryTextColor?: string;
    leaveChatSecondaryBgColor?: string;
    leaveChatSecondaryBorderColor?: string;
    leaveChatSecondaryTextColor?: string;
    leaveChatTextAlign?: 'left' | 'center';
    fontFamily?: string;
    headerPaddingTop?: number;
    headerPaddingHorizontal?: number;
    headerPaddingLeft?: number;
    headerPaddingRight?: number;
    headerStyle?: any;
    isKeyboardInternallyHandled?: boolean;
    bottomOffset?: number;
    /** Internal: ignore the bot's branding after the screen failed. */
    useDefaultTheme?: boolean;
    templateInjection?: Map<string, CustomTemplate<CustomViewProps, CustomViewState>>;
}
interface KoraChatState {
    isInitialized: boolean;
    composerHeight: number;
    messagesContainerHeight: number | null;
    typingDisabled: boolean;
    text: string | null | undefined;
    messages: any[];
    isNetConnected?: boolean;
    /** The device reported that it has no network. */
    isOffline?: boolean;
    /** Socket status (see CONNECTION_STATUS); undefined when not tracked. */
    connectionStatus?: string;
    showLoader?: boolean;
    quickReplies?: any;
    modalVisible?: boolean;
    viewMoreObj?: any;
    isBotResponseLoading?: boolean;
    menuItems?: any[];
    showAttachmentModal?: boolean;
    showSeeMoreModal?: boolean;
    progressObj?: any;
    isShowProgress?: boolean;
    mediaPayload?: any;
    onSTTValue?: any;
    currentTemplate?: any;
    currentTemplateData?: any;
    activetheme?: any;
    wlcomeModalVisible?: boolean;
    currentTemplateHeading?: any;
    themeData?: IThemeType;
    /** Keeps the default UI from rendering before branding is resolved. */
    isThemeLoaded?: boolean;
    isTTSenable?: boolean;
    isReconnecting?: boolean;
    /** "Start a new chat" footer is shown instead of the input box. */
    showStartNewChat?: boolean;
    /** Overlay loader while a new chat session is being established. */
    isRestartingChat?: boolean;
    showBackButtonDialog?: boolean;
    showTemplateBottomSheet: boolean;
    messageBottomSheet?: any;
    showLinkDrawer?: boolean;
    linkDrawerUrl?: string;
    linkDrawerItem?: any;
    androidKeyboardPadding?: number;
}
declare class KoreChat extends React.Component<KoraChatProps, KoraChatState> {
    /**
     * Resets the active Kore chatbot session, clearing any minimized/cached
     * message history, disconnecting the WebSocket, and wiping stored credentials.
     * Call this from the host app on user logout.
     */
    static resetSession: () => void;
    /** Internal: the screen failed and is restarting; keep the session. */
    static isRecovering: boolean;
    /** Internal: the screen could not be restarted; end the session. */
    static endFailedChat: () => void;
    _messageContainerRef: RefObject<any>;
    _messageListRef: RefObject<MessageContainer>;
    private awaitingReplyAnchor;
    private lastBotMessageAt;
    private ttsModule;
    private isTTSAvailable;
    textInput: any;
    alertRef: React.RefObject<CustomAlertComponent>;
    _isFirstLayout: boolean;
    _locale: string;
    invertibleScrollViewProps: {};
    _unsubscribeConn: any;
    _onBotError?: (data?: any) => void;
    _unsubscribeSessionReset?: () => void;
    _unsubscribeStartNewChat?: () => void;
    _restartChatTimeout?: any;
    _linkDrawerTimeout?: any;
    _initTimeout?: any;
    _appStateSubscription?: any;
    _backgroundedAt?: number;
    /** init() has run; before that there is no connection to restore. */
    _isStarted: boolean;
    /** The chat could not start with the given `botConfig`. */
    _isStartFailed: boolean;
    /** The client has no login to retry: "Try again" has to run init(). */
    _needsInit: boolean;
    backHandler: any;
    unsubscribeNavigation: any;
    allowNavigation: boolean;
    keyboardListener: any;
    keyboardHideListener: any;
    initialContainerHeight: number;
    currentContainerHeight: number;
    isKeyboardVisible: boolean;
    currentKeyboardHeight: number;
    lastAndroidKeyboardHeight: number;
    currentBottomInset: number;
    static defaultProps: {
        messagesContainerStyle: null;
        text: null;
        placeholder: string;
        disableComposer: boolean;
        messageIdGenerator: () => string | number[];
        user: {};
        onSend: undefined;
        timeFormat: string;
        dateFormat: string;
        loadEarlier: boolean;
        onLoadEarlier: () => void;
        isLoadingEarlier: boolean;
        renderLoading: null;
        renderLoadEarlier: null;
        renderAvatar: null;
        showUserAvatar: boolean;
        actionSheet: null;
        onPressAvatar: null;
        onLongPressAvatar: null;
        renderUsernameOnMessage: boolean;
        renderAvatarOnTop: boolean;
        onLongPress: null;
        renderMessage: null;
        renderMessageText: null;
        imageProps: {};
        videoProps: {};
        audioProps: {};
        lightboxProps: {};
        textInputProps: {};
        listViewProps: {};
        renderCustomView: null;
        isCustomViewBottom: boolean;
        renderDay: null;
        renderTime: null;
        renderFooter: null;
        renderChatEmpty: null;
        renderChatFooter: null;
        renderInputToolbar: null;
        renderComposer: null;
        renderActions: any;
        renderSend: null;
        alwaysShowSend: boolean;
        renderAccessory: null;
        isKeyboardInternallyHandled: boolean;
        onPressActionButton: null;
        bottomOffset: number;
        minInputToolbarHeight: number;
        keyboardShouldPersistTaps: string;
        onInputTextChanged: null;
        maxInputLength: null;
        forceGetKeyboardHeight: boolean;
        inverted: boolean;
        extraData: null;
        minComposerHeight: number | undefined;
        maxComposerHeight: number;
        wrapInSafeArea: boolean;
        renderSuggestionsView: null;
        renderMediaView: null;
        Suggestions: never[];
        renderQuickRepliesView: null;
        onFormAction: null;
        renderTypingIndicator: null;
        renderSpeechToText: null;
        clickSpeechToText: null;
        onDragList: null;
        _actionSheetRef: null;
        locale: string | null;
        alignTop: boolean;
        initialText: undefined;
        onListItemClick: undefined;
        menuItems: [];
    };
    private _isChatMounted;
    private fileUploadQueue?;
    private themApi;
    constructor(props: KoraChatProps);
    private lazyLaunchCamera;
    private lazyDocumentPicker;
    private getDocumentPickerTypes;
    private handleDocumentTypeSelection;
    private onConnectionStatus;
    /** No usable socket: messages would be shown but never reach the bot. */
    private isSendBlocked;
    private retryConnection;
    /** Shows "Unable to connect"; "Try again" then starts from the beginning. */
    private showNotConnected;
    /**
     * Connects the chat. Runs from a timer, where an uncaught error would close
     * the host app, e.g. when `botConfig` has no token because its login expired.
     */
    private init;
    private onAppStateChange;
    private startClient;
    private showAlert;
    private saveThemeData;
    private getThemeData;
    static append(currentMessages: any, messages: any): any;
    minimizeChat: () => void;
    private handleBackPress;
    /** Goes to the previous screen; false if there is none. Never exits the app. */
    private goBack;
    private handleDialogCancel;
    private sendAbandonedInteractionEvent;
    /** feedbackTemplate / feedback_template_survey message that is not from history. */
    private isSurveyTemplateMessage;
    /**
     * "Yes, leave the chat" in the leave-chat popup: asks the bot for the survey
     * (initSurveyFlow + ABANDONED_INTERACTION + close event) but keeps the chat
     * open so the survey can be shown. The next X click closes the chat directly.
     */
    private handleDialogClose;
    /**
     * Header X while a survey is in progress: closes the chat without the popup
     * and without sending any close events, and re-enables the popup for the
     * next session.
     */
    private closeChatDirectly;
    private handleDialogMinimize;
    private externalLinkHandler;
    /** Shows the "leaving the app" drawer for links flagged with `alert=y`. */
    private showLinkDrawer;
    private closeLinkDrawer;
    private continueToLink;
    private syncExternalLinkHandler;
    private handleInstanceSessionReset;
    componentDidMount(): void;
    private clickedQuickReply;
    componentWillUnmount(): void;
    componentDidUpdate(prevProps: KoraChatProps, prevState: KoraChatState): void;
    private setBotClientListeners;
    private clearRestartChatTimeout;
    private finishRestartChat;
    /**
     * "Start a new chat": hides the footer (input box comes back), shows the
     * overlay loader, resets the session (clears messages, disconnects) and
     * connects again as a fresh conversation. The overlay is removed on
     * RTM ON_OPEN, on ERROR, or after a 25s safety timeout.
     */
    startNewChat: () => void;
    /** live_agent template whose displayMessage.mobile is false. */
    private isStartNewChatTrigger;
    private renderRestartChatLoader;
    private onReconnect;
    private isQuickReplies;
    private processMessage;
    private stopTTS;
    private initializeTTS;
    private cleanupTTS;
    private speakMessage;
    isSliderView: (message: any) => boolean;
    private textToSpeech;
    private initLocale;
    private setLocale;
    private getLocalizedString;
    private setTextFromProp;
    private getTextFromProp;
    private setMessages;
    private getMessages;
    private setIsFirstLayout;
    private getIsFirstLayout;
    private setIsTypingDisabled;
    private getIsTypingDisabled;
    private setIsBotResponseLoading;
    private getIsBotResponseLoading;
    private setisChatMounted;
    private getisChatMounted;
    /**
     * Live bot message: the first one of a reply (after the user's message, or
     * after a pause of REPLY_BURST_GAP_MS) is scrolled so its top is at the top
     * of the list. Later messages of the same reply don't move the list; the
     * MessageContainer keeps the anchor in place while content grows. An
     * unsolicited reply while the user is reading older messages doesn't scroll;
     * the scroll-down button shows instead.
     */
    private scrollToIncomingMessage;
    /** Keyboard / composer resize: keep the anchored reply or the bottom in view. */
    private keepScrollPosition;
    private scrollToBottom;
    private renderMessages;
    renderTemplateBottomSheet: () => React.JSX.Element;
    onSendPlainText: (message?: any) => void;
    private getAttachmentPayload;
    onSendText: (message: any, shouldResetInputToolbar?: any, data_type?: any) => void;
    private renderQuickRepliesView;
    private renderMediaView;
    private getFileType;
    private renderInternalMediaView;
    private clearQuickReplies;
    private onSend;
    private resolveRouteNameFromUrl;
    private handleInternalAppNavigation;
    private computePostBack;
    private onListItemClick;
    private getDateRangeText;
    private resetInputToolbar;
    private onInputSizeChanged;
    private onInputTextChanged;
    private notifyInputTextReset;
    private onInitialLayoutViewLayout;
    private adjustAndroidKeyboardPadding;
    private onMainViewLayout;
    private isMediaAddedToSend;
    private onSpeakerClicked;
    private onInputFocus;
    private onInputBlur;
    private renderInputToolbar;
    private renderChatFooter;
    private renderLoading;
    private renderTypingIndicator;
    renderSTTview(value: any): React.ReactNode;
    private refreshView;
    private getViewMoreView;
    private openFullScreenDialog;
    private renderAttachedBottomSheet;
    private renderMenuBottomSheet;
    private renderSeeMorePopupComponent;
    private renderSeeMoreBottomSheet;
    private renderMenuPopupComponent;
    private requestCameraPermission;
    private renderAssetPopupComponent;
    private onAttachItemClick;
    private pickDocument;
    private getBeforeLoadingList;
    private computeMediaResult;
    private showCustomToast;
    private onHeaderActionsClick;
    private renderHeader;
    private renderLoader;
    private renderWelcomeComponent;
    private renderWelcomeScreenModel;
    private renderBackButtonDialog;
    private renderSection;
    render(): React.JSX.Element;
    /**
     * The screen itself failed: show it again in the default colors, or, if it
     * already uses them, let SafeKoreChat restart the chat.
     */
    private onScreenError;
    private renderChat;
    private onHistoryLoaded;
    private loadHistory;
}

declare const SafeKoreChat: typeof KoreChat;
type SafeKoreChat = KoreChat;

/**
 * Patches KoreBotClient prototype to properly support:
 * 1. Enterprise dynamic JWT token callback (`getJwtToken`)
 * 2. Pre-fetched static JWT token (`jwtToken`)
 * 3. Custom data object (`customData`)
 * 4. Guarantees `botInfo` is ALWAYS initialized on the client instance so
 *    Kore.ai's `/api/oAuth/token/jwtgrant`, `/api/rtm/start`, and message endpoints
 *    receive valid bot credentials and custom data without requiring fake `clientId`/`clientSecret`.
 */
declare function applyKoreBotClientPatches(): void;
/**
 * Resets the active Kore chatbot session, clearing minimized/cached
 * message state, disconnecting the WebSocket, and clearing stored user/auth context.
 * Call this when a user logs out of the host application.
 */
declare function resetSession(): void;

interface QuickProps extends BaseViewProps {
    quick_replies: any;
    itemClick?: any;
    isVertical?: boolean;
    quick_container_style?: any;
    quck_text_style?: any;
    quick_image_style?: any;
}
interface QuickState extends BaseViewState {
    isClickedItem?: boolean;
}
declare class QuickReplies extends BaseView<QuickProps, QuickState> {
    constructor(props: QuickProps);
    componentDidUpdate(prevProps: Readonly<QuickProps>, _prevState: Readonly<QuickState>, _snapshot?: any): void;
    private renderQuickRepliesView;
    render(): React.JSX.Element;
}

/**
 * Show the PDF download loader. Pass ownerId to limit it to one template;
 * without it every PdfDownloadTemplate shows the loader.
 */
declare const showPdfDownloadLoader: (ownerId?: string) => void;
declare const hidePdfDownloadLoader: (success?: boolean) => void;

interface PdfDownloadButtonItem {
    type: string;
    title: string;
    titleName?: string;
    url?: string;
    [key: string]: any;
}
interface PdfDownloadPayloadData {
    template_type?: string;
    headerMsg?: string;
    footerMsg?: string;
    buttons?: PdfDownloadButtonItem[];
    payload?: any;
    variation?: string;
    [key: string]: any;
}
interface PdfDownloadTemplateProps extends BaseViewProps {
    payload?: PdfDownloadPayloadData;
    onListItemClick?: (type: string, item: any) => void;
    onBottomSheetClose?: any;
    theme?: any;
}
interface PdfDownloadTemplateState extends BaseViewState {
    isLoading: boolean;
    clickedIndices: Set<number>;
    disabledIndices: Set<number>;
    /** Another template's download is in progress: grey buttons, no spinner. */
    isOtherDownloadActive: boolean;
}
declare class PdfDownloadTemplate extends BaseView<PdfDownloadTemplateProps, PdfDownloadTemplateState> {
    private unsubscribeLoader?;
    /** Used only when the template has no buttons array to key on. */
    private fallbackLoaderId;
    /** Stable id for this template, used to scope the download loader. */
    private getLoaderId;
    /** null owner = legacy "all templates" loader. */
    private isLoaderOwner;
    /**
     * Persists the download result on the button objects, independent of this
     * component's lifecycle (it may be unmounted while scrolled off-screen).
     */
    private watchDownloadResult;
    constructor(props: PdfDownloadTemplateProps);
    componentDidMount(): void;
    componentWillUnmount(): void;
    private renderButton;
    render(): React.JSX.Element;
}

interface InternalAppNavigationButtonItem {
    type?: string;
    title?: string;
    navigationUrl?: string;
    linkurl?: string;
    linkUrl?: string;
    [key: string]: any;
}
interface InternalAppNavigationPayloadData {
    template_type?: string;
    title?: string;
    text?: string;
    heading?: string;
    buttons?: InternalAppNavigationButtonItem[];
    payload?: any;
    variation?: string;
    [key: string]: any;
}
interface InternalAppNavigationTemplateProps extends BaseViewProps {
    payload?: InternalAppNavigationPayloadData;
    onListItemClick?: (type: string, item: any) => void;
    theme?: any;
    currentMessage?: any;
}
interface InternalAppNavigationTemplateState extends BaseViewState {
    disabledIndices: Set<number>;
    clickedIndices: Set<number>;
}
declare class InternalAppNavigationTemplate extends BaseView<InternalAppNavigationTemplateProps, InternalAppNavigationTemplateState> {
    constructor(props: InternalAppNavigationTemplateProps);
    protected isViewDisable: () => boolean;
    private renderButton;
    render(): React.JSX.Element;
}

interface LiveAgentTemplateProps extends BaseViewProps {
    payload?: any;
    theme?: any;
    currentMessage?: any;
}
interface LiveAgentTemplateState extends BaseViewState {
}
declare class LiveAgentTemplate extends BaseView<LiveAgentTemplateProps, LiveAgentTemplateState> {
    static contextType: React.Context<ThemeType>;
    render(): React.JSX.Element;
}

type ExternalLinkClickHandler = (url: string, item?: any) => void;

interface ParsedInternalAppNavigation {
    template_type: string;
    title: string;
    text: string;
    heading: string;
    buttons: Array<{
        type: string;
        title: string;
        navigationUrl: string;
        linkurl?: string;
        linkUrl?: string;
        [key: string]: any;
    }>;
}
declare function parseInternalAppNavigationText(text: any): ParsedInternalAppNavigation | null;
interface LiveAgentSenderUser {
    name?: string;
    screenName?: string;
    [key: string]: any;
}
interface LiveAgentSender {
    type?: 'system' | 'user' | string;
    user?: LiveAgentSenderUser;
    [key: string]: any;
}
interface LiveAgentDisplayMessage {
    mobile?: boolean;
    [key: string]: any;
}
interface LiveAgentMessageInfo {
    templateType: string;
    text: string;
    sender?: LiveAgentSender;
    senderType: 'system' | 'user';
    screenName?: string;
    displayMessage?: LiveAgentDisplayMessage;
}
/**
 * Strips HTML markup safely to plain text without executing or exposing
 * `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<noscript>`,
 * `<template>`, `<head>`, HTML comments, or container tags (e.g., `<div class="ck-content">`).
 */
declare function sanitizeHtmlToPlainText(input: any): string;
/**
 * Extracts `live_agent` / `SYSTEM` message metadata, normalizing payload nesting
 * across real-time socket messages, bot history responses, and template payloads.
 */
declare function extractLiveAgentInfo(input: any): LiveAgentMessageInfo | null;

interface DisplayClaimsItem {
    claimNumber?: string;
    claimType?: string;
    dateOfService?: string;
    memberName?: string;
    patientName?: string;
    providerName?: string;
    claimStatus?: string;
    totalCharged?: string;
    whatYouOwe?: string;
    totalMemberLiability?: string;
    [key: string]: any;
}
interface DisplayClaimsPayloadData {
    template_type?: string;
    header_msg?: string;
    headerMsg?: string;
    footer_msg?: string;
    footerMsg?: string;
    numberOfClaims?: number;
    moreDetailBtnName?: string;
    buttons?: DisplayClaimsItem[];
    payload?: any;
    [key: string]: any;
}
interface DisplayClaimsTemplateProps extends BaseViewProps {
    payload?: DisplayClaimsPayloadData;
    theme?: IThemeType;
    currentMessage?: any;
    onListItemClick?: (type: string, item: any) => void;
    onBottomSheetClose?: any;
}
interface DisplayClaimsTemplateState extends BaseViewState {
    copiedClaimNumber?: string | null;
}
/**
 * Format camelCase object keys into space-separated sentence case labels (first letter capitalized).
 */
declare const formatCamelCaseToLabel: (key: string) => string;
/**
 * Extract bg_color from buttons key in theme.
 * Defaults to static color #2574BB if nothing is coming from it.
 */
declare const getBrandingButtonColor: (theme?: IThemeType) => string;
declare class DisplayClaimsTemplate extends BaseView<DisplayClaimsTemplateProps, DisplayClaimsTemplateState> {
    constructor(props: DisplayClaimsTemplateProps);
    private handleCopyClaimNumber;
    private handleCardAction;
    private getStatusBadgeStyle;
    private renderCard;
    render(): React.JSX.Element;
    private renderFooterMessage;
}

interface ClaimHeaderItem {
    title?: string;
    value?: string;
    styles?: {
        color?: string;
        'font-size'?: string;
        'font-weight'?: string;
        [key: string]: any;
    };
}
interface ClaimMoreDetailsPayloadData {
    template_type?: string;
    footer_msg?: string;
    footerMsg?: string;
    moreDetailData?: {
        claims?: Array<Record<string, any>>;
        LinkUrl?: string;
        linkUrl?: string;
        Linktitle?: string;
        linkTitle?: string;
        claims_headers?: {
            item1?: ClaimHeaderItem;
            item2?: ClaimHeaderItem;
            item3?: ClaimHeaderItem;
            [key: string]: any;
        };
        [key: string]: any;
    };
    payload?: any;
    [key: string]: any;
}
interface ClaimMoreDetailsTemplateProps extends BaseViewProps {
    payload?: ClaimMoreDetailsPayloadData;
    theme?: IThemeType;
    currentMessage?: any;
    onListItemClick?: (type: string, item: any) => void;
    onBottomSheetClose?: any;
}
interface ClaimMoreDetailsTemplateState extends BaseViewState {
}
declare class ClaimMoreDetailsTemplate extends BaseView<ClaimMoreDetailsTemplateProps, ClaimMoreDetailsTemplateState> {
    private getStatusBadgeStyle;
    private parseClaimField;
    private handleLinkPress;
    private renderFooterMessage;
    render(): React.JSX.Element;
}

interface DisplayReferralsItem {
    /** Card title, e.g. "Botox 200 UNIT" or "Referral Details". */
    headerType?: string;
    status?: string;
    detailsStatusLabel?: string;
    detailsStatus?: string;
    /** Link added to the end of the detailsStatus text; ignored without LinkUrl. */
    Linktitle?: string;
    LinkUrl?: string;
    approvedFrom?: string;
    approvedTo?: string;
    /** Letter name -> URL, e.g. {"APPROVAL LETTER": "https://..."}. */
    decisionLetterLinks?: Record<string, string>;
    /** Every other key is a label/value row, shown in payload order. */
    [key: string]: any;
}
interface DisplayReferralsPayloadData {
    template_type?: string;
    header_msg?: string;
    footer_msg?: string;
    buttons?: DisplayReferralsItem[];
    /** Link line below the cards: "<prefix> <label>". */
    viewDetailPrefixText?: string;
    viewDetailLinkLabel?: string;
    viewDetailLink?: string;
    payload?: any;
    [key: string]: any;
}
interface DisplayReferralsTemplateProps extends BaseViewProps {
    payload?: DisplayReferralsPayloadData;
    theme?: IThemeType;
    currentMessage?: any;
    onListItemClick?: (type: string, item: any) => void;
    onBottomSheetClose?: any;
}
interface DisplayReferralsTemplateState extends BaseViewState {
}
declare class DisplayReferralsTemplate extends BaseView<DisplayReferralsTemplateProps, DisplayReferralsTemplateState> {
    private getBadgeColors;
    /** Full URL -> external link. Page name (e.g. "id-cards") -> in-app navigation. */
    private handleLinkPress;
    private renderCard;
    private renderInlineLink;
    render(): React.JSX.Element;
}

interface PdfCardItem {
    PDFData: string;
    fileName: string;
}
interface PdfDataResponseTemplateProps {
    payload?: any;
    theme?: IThemeType;
    currentMessage?: any;
    messageId?: string;
    onListItemClick?: (type: any, data: any) => void;
}
interface PdfDataResponseTemplateState {
    hasProcessed: boolean;
}
/**
 * Traverses payload to extract all PDF data items ({ PDFData, fileName }).
 */
declare function extractPdfCards(payload: any): PdfCardItem[];
/**
 * Downloads and writes base64 PDF(s) to app storage and triggers FileViewer or native Share.
 * Automatically dismisses the loader. Never runs on history.
 */
declare const downloadPdfDataResponse: (payload: any, messageId?: string, isHistory?: boolean) => Promise<string[]>;
declare class PdfDataResponseTemplate extends React.Component<PdfDataResponseTemplateProps, PdfDataResponseTemplateState> {
    constructor(props: PdfDataResponseTemplateProps);
    componentDidMount(): void;
    componentDidUpdate(): void;
    render(): any;
}

type SpeechErrorEvent = any;
interface InputToolbarProps {
    renderAccessory?: ((props: any) => any) | null;
    renderActions?: ((props: any) => any) | null;
    renderSend?: ((props: any) => any) | null;
    renderComposer?: ((props: any) => any) | null;
    onPressActionButton?: ((props: any) => any) | null;
    containerStyle?: any;
    primaryStyle?: any;
    accessoryStyle?: any;
    renderSuggestionsView?: ((props: any) => any) | null;
    renderQuickRepliesView?: ((props: any) => any) | null;
    renderSpeechToText?: ((props: any) => any) | null;
    onMenuItemClick?: any;
    onAttachedItemClick?: any;
    renderMediaView?: ((props: any) => any) | null;
    isMediaAddedToSend?: boolean;
    isMediaLoading?: boolean;
    alwaysShowSend?: boolean;
    onSTTValue?: any;
    onSendSTTClick?: any;
    onInputSizeChanged?: any;
    composerHeight?: number;
}
interface InputToolbarStates {
    isSTTViewShow?: boolean;
    showMenuPopover?: boolean;
    showAttachedPopover?: boolean;
    isRecordingstart?: boolean;
    recordState?: string;
    STT_value?: any;
    composerHeight?: number;
}
declare class InputToolbar extends React.Component<InputToolbarProps, InputToolbarStates> {
    static contextType: React.Context<ThemeType>;
    private voiceHelper;
    constructor(props: InputToolbarProps);
    componentDidMount(): void;
    componentDidUpdate(prevProps: InputToolbarProps): void;
    private isVoiceEnabled;
    private initVoiceHelper;
    private getVoiceHelper;
    state: {
        position: string;
        isSTTViewShow: boolean;
        showMenuPopover: boolean;
        showAttachedPopover: boolean;
        isRecordingstart: boolean;
        recordState: string;
        STT_value: string;
        composerHeight: number;
    };
    fadeInToBottomRef?: any;
    renderSuggestionsView(): any;
    renderMediaView(): any;
    private renderActions;
    private _renderActions;
    renderSend(): any;
    private getSendButtonBgColor;
    private getSendButtonTextColor;
    private _renderSend;
    handleInputSizeChanged: (dimensions: {
        width: number;
        height: number;
    }) => void;
    renderComposer(): any;
    onSpeechStart: () => void;
    onSpeechRecognized: () => void;
    onSpeechEnd: () => void;
    onSpeechError: (e: SpeechErrorEvent) => Promise<void>;
    onSpeechResults: (e: any) => void;
    onSpeechResultsIos: (e: any) => void;
    onSpeechPartialResults: (e: any) => void;
    onSpeechVolumeChanged: (_e: any) => void;
    handleVoiceTextSwitch: () => void;
    startRecognizing: () => Promise<void>;
    stopRecognizing: () => void;
    cancelRecognizing: () => void;
    destroyRecognizer: () => void;
    handleVoiceToTextSwitch: () => void;
    renderSTTView(): React.JSX.Element;
    getRecordTitle(): string | null;
    renderQuickRepliesView(theme: any): any;
    renderAccessory(): React.JSX.Element;
    renderSpeechToText(): any;
    private isShowActions;
    render(): React.JSX.Element;
}

declare const _default: {
    defaultColor: string;
    backgroundTransparent: string;
    transparent: string;
    defaultBlue: string;
    leftBubbleBackground: string;
    carrot: string;
    emerald: string;
    peterRiver: string;
    wisteria: string;
    alizarin: string;
    midnightBlue: string;
    optionTintColor: string;
    timeTextColor: string;
    bot_blue: string;
    red: string;
    green: string;
    blue: string;
    cyan: string;
    magenta: string;
    yellow: string;
    black: string;
    white: string;
    gray: string;
    silver: string;
    maroon: string;
    olive: string;
    navy: string;
    purple: string;
    teal: string;
    indigo: string;
    orange: string;
    pink: string;
    violet: string;
    peach: string;
    lavender: string;
    coral: string;
    turquoise: string;
    chocolate: string;
    lime: string;
    gold: string;
    crimson: string;
    plum: string;
    slate: string;
    khaki: string;
    aquamarine: string;
    bisque: string;
    cornsilk: string;
    firebrick: string;
    midnightblue: string;
    text_color: string;
    sub_text_color: string;
    button_blue: string;
    header_blue: string;
};

/**
 * Custom UUID utility to replace react-native-uuid dependency
 * Generates RFC4122 version 4 UUIDs
 */
declare class UUID {
    /**
     * Generate a version 4 UUID string
     * Format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
     * where x is any hexadecimal digit and y is one of 8, 9, A, or B
     * @returns {string} UUID v4 string
     */
    static v4(): string;
}

interface CommunicationsModule {
    phonecall: (phoneNumber: string, isPrompt: boolean) => void;
    email: (to?: string[], cc?: string[], bcc?: string[], subject?: string, body?: string) => void;
    text: (phoneNumber?: string, body?: string) => void;
    web: (url: string) => void;
}
interface LazyCommunicationsState {
    CommunicationsModule: CommunicationsModule | null;
    isLoading: boolean;
    loadError: string | null;
}
interface LazyCommunicationsProps {
    autoLoad?: boolean;
    fallbackComponent?: React__default.ComponentType<any>;
    loadingComponent?: React__default.ComponentType<any>;
    errorComponent?: React__default.ComponentType<{
        error: string;
    }>;
    onModuleLoaded?: (communicationsModule: CommunicationsModule | null) => void;
}
/**
 * Lazy-loaded Communications component that dynamically imports
 * react-native-communications only when needed
 */
declare class LazyCommunications extends Component<LazyCommunicationsProps, LazyCommunicationsState> {
    private mounted;
    constructor(props: LazyCommunicationsProps);
    componentDidMount(): void;
    componentWillUnmount(): void;
    loadCommunications(): Promise<{
        phonecall: (phoneNumber: string, prompt?: boolean) => void;
        email: (to?: string[], cc?: string[], bcc?: string[], subject?: string, body?: string) => void;
        text: (phoneNumber?: string, body?: string) => void;
        web: (url: string) => void;
    }>;
    phonecall(phoneNumber: string, prompt?: boolean): Promise<void>;
    email(to?: string[], cc?: string[], bcc?: string[], subject?: string, body?: string): Promise<void>;
    text(phoneNumber?: string, body?: string): Promise<void>;
    web(url: string): Promise<void>;
    render(): React__default.JSX.Element;
}
/**
 * Hook-based version for functional components
 */
declare const useLazyCommunications: () => {
    CommunicationsModule: CommunicationsModule;
    isLoading: boolean;
    loadError: string;
    loadCommunications: () => Promise<{
        phonecall: (phoneNumber: string, prompt?: boolean) => void;
        email: (to?: string[], cc?: string[], bcc?: string[], subject?: string, body?: string) => void;
        text: (phoneNumber?: string, body?: string) => void;
        web: (url: string) => void;
    }>;
    phonecall: (phoneNumber: string, prompt?: boolean) => Promise<void>;
    email: (to?: string[], cc?: string[], bcc?: string[], subject?: string, body?: string) => Promise<void>;
    text: (phoneNumber?: string, body?: string) => Promise<void>;
    web: (url: string) => Promise<void>;
};
/**
 * Simple fallback Communications using React Native Linking
 */
declare const FallbackCommunications: React__default.FC<{
    onError?: (message: string) => void;
}>;
declare const FallbackCommunicationsAPI: CommunicationsModule;

interface SoundModule {
    new (filename: string, basePath: string, onError?: (error: any) => void, options?: any): SoundInstance;
    MAIN_BUNDLE: string;
    DOCUMENT: string;
    LIBRARY: string;
    CACHES: string;
    setCategory: (category: any, mixWithOthers?: boolean) => void;
    setMode: (mode: any) => void;
    setActive: (active: boolean) => void;
}
interface SoundInstance {
    play: (callback?: (success: boolean) => void) => void;
    pause: (callback?: () => void) => void;
    stop: (callback?: () => void) => void;
    reset: () => void;
    release: () => void;
    getDuration: () => number;
    getCurrentTime: (callback: (seconds: number, isPlaying: boolean) => void) => void;
    setCurrentTime: (seconds: number) => void;
    setVolume: (volume: number) => void;
    getVolume: (callback: (volume: number) => void) => void;
    setNumberOfLoops: (loops: number) => void;
    getNumberOfLoops: (callback: (loops: number) => void) => void;
    setPan: (pan: number) => void;
    getPan: (callback: (pan: number) => void) => void;
    setSpeed: (speed: number) => void;
    getSpeed: (callback: (speed: number) => void) => void;
    isLoaded: () => boolean;
    isPlaying: () => boolean;
}
interface LazySoundState {
    SoundModule: SoundModule | null;
    isLoading: boolean;
    loadError: string | null;
}
interface LazySoundProps {
    autoLoad?: boolean;
    fallbackComponent?: React__default.ComponentType<any>;
    loadingComponent?: React__default.ComponentType<any>;
    errorComponent?: React__default.ComponentType<{
        error: string;
    }>;
    onModuleLoaded?: (soundModule: SoundModule | null) => void;
}
/**
 * Lazy-loaded Sound component that dynamically imports
 * react-native-sound only when needed
 */
declare class LazySound extends Component<LazySoundProps, LazySoundState> {
    private mounted;
    constructor(props: LazySoundProps);
    componentDidMount(): void;
    componentWillUnmount(): void;
    loadSound(): Promise<SoundModule | typeof react_native_sound>;
    createSound(filename: string, basePath?: string, onError?: (error: any) => void, options?: any): Promise<SoundInstance | null>;
    setCategory(category: string, mixWithOthers?: boolean): Promise<void>;
    setMode(mode: string): Promise<void>;
    setActive(active: boolean): Promise<void>;
    render(): React__default.JSX.Element;
}
/**
 * Hook-based version for functional components
 */
declare const useLazySound: () => {
    SoundModule: SoundModule;
    isLoading: boolean;
    loadError: string;
    loadSound: () => Promise<SoundModule | typeof react_native_sound>;
    createSound: (filename: string, basePath?: string, onError?: (error: any) => void, options?: any) => Promise<SoundInstance | null>;
    setCategory: (category: string, mixWithOthers?: boolean) => Promise<void>;
    setMode: (mode: string) => Promise<void>;
    setActive: (active: boolean) => Promise<void>;
};
/**
 * Simple fallback Sound using basic alert notifications
 */
declare const FallbackSound: React__default.FC<{
    onError?: (message: string) => void;
}>;
declare const FallbackSoundAPI: {
    createSound: (filename: string, basePath?: string, onError?: (error: any) => void) => Promise<null>;
    setCategory: (category: string, mixWithOthers?: boolean) => Promise<void>;
    setMode: (mode: string) => Promise<void>;
    setActive: (active: boolean) => Promise<void>;
};

interface VoiceRecognitionEvents {
    onSpeechStart?: () => void;
    onSpeechRecognized?: () => void;
    onSpeechEnd?: () => void;
    onSpeechError?: (error: {
        error: string;
        code: number;
    }) => void;
    onSpeechResults?: (results: {
        value: string[];
    }) => void;
    onSpeechPartialResults?: (results: {
        value: string[];
    }) => void;
    onSpeechVolumeChanged?: (volume: {
        value: number;
    }) => void;
}
declare class CustomVoiceRecognition {
    private eventEmitter;
    private listeners;
    private isInitialized;
    constructor();
    private initializeEventEmitter;
    isAvailable(): Promise<boolean>;
    start(language?: string, options?: any): Promise<string>;
    stop(): Promise<string>;
    cancel(): Promise<string>;
    destroy(): Promise<string>;
    setEventListeners(events: VoiceRecognitionEvents): void;
    removeAllListeners(): void;
    getModuleInfo(): {
        available: boolean;
        initialized: boolean;
        platform: string;
    };
}
declare const customVoiceRecognition: CustomVoiceRecognition;

export { BOT_ICON_URL, BRANDING_RESPONSE_FILE, BotConfigModel, BotTemplate, BotTemplateProps, BotTemplateState, BubbleTheme, ButtonTheme, CONNECTION_STATE, ChatHeaderType, ClaimMoreDetailsTemplate, _default as Color, CustomTemplate, CustomViewProps, CustomViewState, customVoiceRecognition as CustomVoiceRecognition, DATE_FORMAT, DEFAULT_PLACEHOLDER, DisplayClaimsTemplate, DisplayReferralsTemplate, ExternalLinkClickHandler, FILE_CONTEXT, FallbackCommunications, FallbackCommunicationsAPI, FallbackSound, FallbackSoundAPI, HEADER_ICON, HeaderIconsId, IThemeType, InputToolbar, InternalAppNavigationTemplate, KORA_ITEM_CLICK, LIMIT_MESSAGE, LazyCommunications, LazySound, LiveAgentDisplayMessage, LiveAgentMessageInfo, LiveAgentSender, LiveAgentSenderUser, LiveAgentTemplate, MAX_COMPOSER_HEIGHT, MAX_FILE_NAME_LENGTH, MAX_INPUT_TEXT_LENGTH, MAX_SOURCE_LIMIT, MAX_TOOL_BAR_HEIGHT, MIN_COMPOSER_HEIGHT, MIN_HEADER_HEIGHT, MIN_TOOL_BAR_HEIGHT, ParsedInternalAppNavigation, PdfDataResponseTemplate, PdfDownloadTemplate, QuickReplies, RENDER_KORA_BUBBLE, SHOW_BUTTONS_LIMIT, TEMPLATE_TYPES, TIME_FORMAT, URL_VERSION, UUID, WelcomeHeaderConstants, applyKoreBotClientPatches, attach_menu_buttons, SafeKoreChat as default, downloadPdfDataResponse, extractLiveAgentInfo, extractPdfCards, formatCamelCaseToLabel, getBrandingButtonColor, hidePdfDownloadLoader, onListItemClickProps, parseInternalAppNavigationText, resetSession, sanitizeHtmlToPlainText, showPdfDownloadLoader, useLazyCommunications, useLazySound };
