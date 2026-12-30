import * as React from 'react';
import {ReactNode, RefObject} from 'react';
import {
  AppState,
  Platform,
  StyleSheet,
  View,
  SafeAreaView,
  Linking,
  ActivityIndicator,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  Keyboard,
  KeyboardAvoidingView,
  Dimensions,
  StatusBar,
  BackHandler,
  TouchableWithoutFeedback,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import uuid from '../utils/uuid';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import {
  SafeAreaInsetsContext,
  initialWindowMetrics,
} from 'react-native-safe-area-context';

import InputToolbar from './components/InputToolbar';
import MessageContainer from './components/MessageContainer';
import NetInfo from '@react-native-community/netinfo';
import {ThemeProvider} from '../theme/ThemeContext';
import {defaultTheme} from '../theme/AppTheme';
import {getBubbleTheme, getButtonTheme} from '../theme/themeHelper';
import {
  MIN_COMPOSER_HEIGHT,
  MAX_COMPOSER_HEIGHT,
  DEFAULT_PLACEHOLDER,
  TIME_FORMAT,
  DATE_FORMAT,
  TEMPLATE_TYPES,
  KORA_ITEM_CLICK,
  LIMIT_MESSAGE,
  MAX_SOURCE_LIMIT,
  attach_menu_buttons,
  MAX_FILE_NAME_LENGTH,
  HeaderIconsId,
  BRANDING_RESPONSE_FILE,
  CONNECTION_STATE,
  MAX_INPUT_TEXT_LENGTH,
} from '../constants/Constant';
import { LocalizationManager } from '../constants/Localization';

import KoreBotClient, {
  RTM_EVENT,
  APP_STATE,
  ActiveThemeAPI,
  ApiService,
} from 'rn-kore-bot-socket-lib-v79';
import { BotConfigModel } from '../models/BotConfigModel';
import {
  applyKoreBotClientPatches,
  CONNECTION_STATUS,
  CONNECTION_STATUS_EVENT,
  resetSession,
} from '../utils/patchKoreBotClient';

// Runtime safeguard to ensure KoreBotClient supports direct jwtToken and dynamic getJwtToken
applyKoreBotClientPatches();

// Extend KoreBotClient type to include event emitter methods and session helpers
type ExtendedKoreBotClient = ReturnType<typeof KoreBotClient.getInstance> & {
  once(event: string, listener: (...args: any[]) => void): any;
  on(event: string, listener: (...args: any[]) => void): any;
  removeAllListeners(event?: string): any;
  getConnectionState?(): number;
  getConnectionStatus?(): string | undefined;
  retryConnection?(): void;
  updateBotConfig?(config: BotConfigModel): void;
  resumeConnection?(awayMs: number): void;
  setCachedMessages?(messages: any[]): void;
  getCachedMessages?(): any[];
  clearCachedMessages?(): void;
  setMinimized?(minimized: boolean): void;
  isMinimized?(): boolean;
  clearMinimizeState?(): void;
  resetSession?(): void;
  onSessionReset?(listener: () => void): () => void;
  // Raw socket frame sender (marked private in the lib's typings, available at runtime).
  send?(message: any): void;
  getBotAccessToken?(): any;
  getAccessToken?(): any;
  getUserId?(): any;
  getBotInfo?(): any;
};
import {TEMPLATE_STYLE_VALUES} from '../theme/styles';
import {
  BUBBLE_BREAK_MARKER,
  getDrawableByExt,
  getItemId,
  getTemplateType,
  isBlackStatusBar,
  isWhiteStatusBar,
  normalize,
  renderImage,
  sanitizeHtmlToPlainText,
  extractLiveAgentInfo,
  shouldIgnoreChatMessage,
  splitBotResponseOnBubbleBreak,
  stripBubbleBreakMarker,
} from '../utils/helpers';
import {
  normalizeLineBreaks,
  stripFormButtonMarkers,
} from '../utils/formButtonParser';
import {
  handleExternalLinkPress,
  openExternalLink,
  registerExternalLinkHandler,
  registerLinkAlertHandler,
  unregisterExternalLinkHandler,
  unregisterLinkAlertHandler,
} from '../utils/ExternalLinkHelper';
import QuickReplies from '../templates/QuickReplies';
import Color from '../theme/Color';
import TableTemplate from '../templates/TableTemplate';
import {IThemeType} from '../theme/IThemeType';
import TypingIndicator from './components/BotTypingIndicator';
import ChatHeader from './components/header/ChatHeader';
import {isAndroid, isIOS} from '../utils/PlatformCheck';
import {
  documentPickIOSPermission,
  documentPickPermission,
} from '../utils/PermissionsUtils';
import FileUploadQueue from '../FileUploader/FileUploadQueue';

import * as Progress from 'react-native-progress';

import {SvgIcon} from '../utils/SvgIcon';
import FileIcon from '../utils/FileIcon';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ListViewTemplate from '../templates/ListViewTemplate';
import Toast from 'react-native-toast-message';
import CustomTemplate, {
  CustomViewProps,
  CustomViewState,
} from '../templates/CustomTemplate';
import Welcome from '../components/WelcomeScreen';
import CustomAlertComponent from '../components/CustomAlertComponent';
import TemplateBottomSheet from './components/TemplateBottomSheet';
import ExternalLinkDrawer from './components/ExternalLinkDrawer';
import ArticleTemplate from '../templates/ArticleTemplate';
import { LazyLoader } from '../utils/LazyLoader';
import { hidePdfDownloadLoader } from '../utils/PdfDownloadLoader';
import StartNewChatManager, {
  hideStartNewChat,
  isStartNewChatTextMessage,
  showStartNewChat,
} from '../utils/StartNewChatManager';
import StartNewChatFooter from './components/StartNewChatFooter';
import ConnectionStatusBar from './components/ConnectionStatusBar';
import SectionErrorBoundary from './components/SectionErrorBoundary';
import {SendBlockedContext} from './ConnectionContext';
import {guard, toText} from '../utils/safeCall';
import {sanitizeTheme} from '../theme/sanitizeTheme';
import ArcSpinnerLoader from '../components/ArcSpinnerLoader';
import { downloadPdfDataResponse } from '../templates/PdfDataResponseTemplate';

let Sound: any = null;

try {
  Sound = require('react-native-sound').default;
  if (Sound) {
    Sound.setCategory('Playback');
    Sound.setActive(true);
  }
} catch (error) {
  // Sound not available
}

dayjs.extend(localizedFormat);

const imageFilesTypes = ['jpg', 'jpeg', 'png'];
const windowWidth = Dimensions.get('window').width;
var isAgentConnect = false;
var isMinimizedWindow = false;
var historyMessages = 1;
var cachedChatMessages: any[] = [];
// True once a survey has started for this session (survey template received,
// "Yes, leave the chat" confirmed, or "Start a new chat" footer shown). While
// true, the header X closes the chat directly without the leave-chat popup.
var isSurveyTriggered = false;
// Bot messages further apart than this start a new reply (new scroll anchor).
const REPLY_BURST_GAP_MS = 3000;

// Branding of the current session, so a chat that is opened again doesn't show
// the default theme while the branding is requested. A null theme means the bot
// has no branding.
var cachedBranding: {botId?: string; theme: any} | null = null;

const getCachedBranding = (botConfig: any) =>
  cachedBranding && cachedBranding.botId === botConfig?.botId
    ? cachedBranding
    : null;

const clearModuleSessionState = () => {
  cachedBranding = null;
  isSurveyTriggered = false;
  isAgentConnect = false;
  isMinimizedWindow = false;
  historyMessages = 1;
  cachedChatMessages = [];
  AsyncStorage.removeItem(BRANDING_RESPONSE_FILE).catch(() => {});
};

(KoreBotClient.getInstance() as ExtendedKoreBotClient)?.onSessionReset?.(
  clearModuleSessionState,
);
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
  templateInjection?: Map<
    string,
    CustomTemplate<CustomViewProps, CustomViewState>
  >;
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

export default class KoreChat extends React.Component<
  KoraChatProps,
  KoraChatState
> {
  /**
   * Resets the active Kore chatbot session, clearing any minimized/cached
   * message history, disconnecting the WebSocket, and wiping stored credentials.
   * Call this from the host app on user logout.
   */
  public static resetSession = () => {
    resetSession();
  };

  /** Internal: the screen failed and is restarting; keep the session. */
  public static isRecovering = false;

  /** Internal: the screen could not be restarted; end the session. */
  public static endFailedChat = () => {
    KoreChat.isRecovering = false;
    isMinimizedWindow = false;
    cachedChatMessages = [];
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    botClient?.clearCachedMessages?.();
    botClient?.disconnect?.();
  };

  _messageContainerRef: RefObject<any> = React.createRef()
  // MessageContainer instance (scroll-to-message-top API); _messageContainerRef is its FlatList.
  _messageListRef: RefObject<MessageContainer> = React.createRef();
  // True until the first bot message after the user's last message is anchored.
  private awaitingReplyAnchor = true;
  private lastBotMessageAt = 0;
  private ttsModule: any = null;
  private isTTSAvailable: boolean = false;
  textInput: any = null;
  alertRef = React.createRef<CustomAlertComponent>();

  _isFirstLayout = true;
  _locale = 'en';
  invertibleScrollViewProps = {};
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
  _isStarted = false;
  /** The chat could not start with the given `botConfig`. */
  _isStartFailed = false;
  /** The client has no login to retry: "Try again" has to run init(). */
  _needsInit = false;
  backHandler: any;
  unsubscribeNavigation: any;
  allowNavigation: boolean = false;
  keyboardListener: any;
  keyboardHideListener: any;
  initialContainerHeight: number = 0;
  currentContainerHeight: number = 0;
  isKeyboardVisible: boolean = false;
  currentKeyboardHeight: number = 0;
  lastAndroidKeyboardHeight: number = 290;
  currentBottomInset: number = 0;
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
  private _isChatMounted: boolean = false;

  private fileUploadQueue?: FileUploadQueue;

  private themApi: ActiveThemeAPI;

  constructor(props: KoraChatProps) {
    super(props);
    this.themApi = new ActiveThemeAPI();
    this.fileUploadQueue = undefined;
    isAgentConnect = false;

    const initialCached =
      cachedChatMessages.length > 0
        ? cachedChatMessages
        : (KoreBotClient.getInstance() as ExtendedKoreBotClient)?.getCachedMessages?.() || [];

    this.state = {
      isInitialized: false,
      composerHeight: 0,
      messagesContainerHeight: 0,
      typingDisabled: false,
      text: '',
      messages: initialCached.length > 0 ? [...initialCached] : [],
      isNetConnected: false,
      isOffline: false,
      connectionStatus: undefined,
      showLoader: initialCached.length === 0,
      quickReplies: [],
      modalVisible: false,
      viewMoreObj: undefined,
      isBotResponseLoading: false,
      menuItems: undefined,
      showAttachmentModal: false,
      showSeeMoreModal: false,
      progressObj: {},
      isShowProgress: false,
      mediaPayload: [],
      onSTTValue: null,
      currentTemplate: null,
      currentTemplateData: null,
      activetheme: null,
      themeData: props.useDefaultTheme
        ? undefined
        : getCachedBranding(props.botConfig)?.theme || undefined,
      isThemeLoaded: false,
      wlcomeModalVisible: false,
      currentTemplateHeading: undefined,
      isReconnecting: false,
      showStartNewChat: StartNewChatManager.getInstance().isVisible(),
      isRestartingChat: false,
      showBackButtonDialog: false,
      showTemplateBottomSheet: false,
      messageBottomSheet: null,
      showLinkDrawer: false,
      linkDrawerUrl: '',
      linkDrawerItem: undefined,
      isTTSenable: false,
      androidKeyboardPadding: 0,
    };
  }


  private lazyLaunchCamera = async (options: any, callback: (response: any) => void) => {
    try {
      const { launchCamera } = await import('react-native-image-picker');
      launchCamera(options, callback);
    } catch (error) {
      console.warn('Failed to load ImagePicker:', error);
      const errorResponse = {
        errorMessage: 'Image picker not available',
        errorCode: 'module_not_available',
        didCancel: false
      };
      callback(errorResponse);
    }
  };

  private lazyDocumentPicker = async () => {
    try {
      const DocumentPickerModule = await import('@react-native-documents/picker');
      return DocumentPickerModule.default || DocumentPickerModule;
    } catch (error) {
      console.warn('Failed to load DocumentPicker:', error);
      return null;
    }
  };

  private getDocumentPickerTypes = async () => {
    try {
      const DocumentPickerModule = await import('@react-native-documents/picker');
      const DocumentPicker = DocumentPickerModule.default || DocumentPickerModule;
      return DocumentPicker?.types || {};
    } catch (error) {
      console.warn('Failed to load DocumentPicker types:', error);
      return {
        images: 'public.image',
        doc: 'com.microsoft.word.doc',
        docx: 'org.openxmlformats.wordprocessingml.document',
        plainText: 'public.plain-text',
        pdf: 'com.adobe.pdf',
        xls: 'com.microsoft.excel.xls',
        xlsx: 'org.openxmlformats.spreadsheetml.sheet',
        audio: 'public.audio',
        video: 'public.movie',
      };
    }
  };

  private handleDocumentTypeSelection = async (typeCategory: string) => {
    try {
      const types = await this.getDocumentPickerTypes();
      
      let typeArray: string[] = [];
      switch (typeCategory) {
        case 'images':
          typeArray = [types.images];
          break;
        case 'documents':
          typeArray = [
            types.doc,
            types.docx,
            types.plainText,
            types.pdf,
            types.xls,
            types.xlsx,
            types.audio,
          ];
          break;
        case 'video':
          typeArray = [types.video];
          break;
        default:
          console.warn('Unknown document type category:', typeCategory);
          return;
      }
      
      this.onAttachItemClick(typeArray);
    } catch (error) {
      console.error('Error handling document type selection:', error);
    }
  };

  private onConnectionStatus = (status?: string) => {
    this.setState({connectionStatus: status});
    if (status === CONNECTION_STATUS.CONNECTED) {
      return;
    }
    this.setIsBotResponseLoading(false);
    if (status === CONNECTION_STATUS.ENDED) {
      hidePdfDownloadLoader();
      showStartNewChat();
    }
  };

  /** No usable socket: messages would be shown but never reach the bot. */
  private isSendBlocked = (): boolean => {
    const {connectionStatus, isOffline, showStartNewChat: isEnded} = this.state;
    return (
      !!isEnded ||
      !!isOffline ||
      (!!connectionStatus && connectionStatus !== CONNECTION_STATUS.CONNECTED)
    );
  };

  private retryConnection = guard('Retrying the connection', () => {
    if (this._needsInit) {
      this.init();
      return;
    }
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    botClient.updateBotConfig?.(this.props.botConfig);
    botClient.retryConnection?.();
  });

  /** Shows "Unable to connect"; "Try again" then starts from the beginning. */
  private showNotConnected = () => {
    this._needsInit = true;
    this.setState({
      connectionStatus: CONNECTION_STATUS.FAILED,
      showLoader: false,
      isThemeLoaded: true,
    });
  };

  /**
   * Connects the chat. Runs from a timer, where an uncaught error would close
   * the host app, e.g. when `botConfig` has no token because its login expired.
   */
  private init = () => {
    this._isStarted = true;
    this._isStartFailed = false;
    this._needsInit = false;
    try {
      this.startClient();
    } catch (error: any) {
      console.warn('Unable to start the chat:', error?.message);
      this._isStartFailed = true;
      this.showNotConnected();
      this.finishRestartChat();
    }
  };

  private onAppStateChange = (nextState: string) => {
    if (nextState === 'background') {
      this._backgroundedAt = Date.now();
      return;
    }
    if (nextState !== 'active' || !this._backgroundedAt) {
      return;
    }
    const awayMs = Date.now() - this._backgroundedAt;
    this._backgroundedAt = undefined;
    if (
      !this._isStarted ||
      this._needsInit ||
      StartNewChatManager.getInstance().isVisible()
    ) {
      return;
    }
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    botClient.updateBotConfig?.(this.props.botConfig);
    botClient.resumeConnection?.(awayMs);
  };

  private startClient = () => {
    if (!this.props.botConfig) {
      throw new Error('botConfig is missing');
    }
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;

    // The platform ended the session while the chat was minimised.
    if (botClient.getConnectionStatus?.() === CONNECTION_STATUS.ENDED) {
      this.setState({showLoader: false, isThemeLoaded: true});
      showStartNewChat();
      return;
    }

    botClient.setAppState(APP_STATE.ACTIVE);
    this.setState({connectionStatus: botClient.getConnectionStatus?.()});
    botClient.removeAllListeners(CONNECTION_STATUS_EVENT);
    botClient.on(CONNECTION_STATUS_EVENT, this.onConnectionStatus);
    botClient
      .once(RTM_EVENT.CONNECTING, () => {
        if (this.state.isRestartingChat) {
          return;
        }
        if (!this.state.messages || this.state.messages.length === 0) {
          this.setState({
            showLoader: true,
          });
        }
      });

    botClient
      .on(RTM_EVENT.ERROR, this._onBotError = (data?: any) => {
        hidePdfDownloadLoader();
        this.setIsBotResponseLoading(false);
        this.finishRestartChat();
        if (this.state.isReconnecting || !this.state.isThemeLoaded) {
          this.setState({
            isReconnecting: false,
            showLoader: false,
            // If the connection fails before branding is returned, allow the
            // default theme to render instead of leaving the chat blocked.
            isThemeLoaded: true,
          });
        }

        // The input area already shows "Unable to connect" with a retry button.
        if (data?.isConnectionFailure) {
          return;
        }

        let message = data?.message
          ? data?.message
          : 'Connection to the bot failed. Please ensure your configuration is valid and try again.';

        this.showAlert('Alert', message, data?.isBack);

        return;
      });
    botClient
      .on(RTM_EVENT.ON_OPEN, (data: any) => {
        if (isMinimizedWindow) {
          if (!this.state.messages || this.state.messages.length === 0) {
            this.loadHistory();
          }
          isMinimizedWindow = false;
        }
        this.getThemeData();
        this.setBotClientListeners();
        if (!data?.isReconnectionAttempt) {
          if (this.props.route?.params?.postUtterance) {
            setTimeout(() => {
              if (this.props.route?.params?.postUtterance) {
                this.onSend({
                  message: {text: this.props.route?.params?.postUtterance},
                });
              }
            }, 2000);
          }
        }

        if (this.state.isReconnecting) {
          this.setState({
            isReconnecting: false,
          });
        }

        // New chat session established: remove the restart overlay.
        this.finishRestartChat();

      });

    const isAlreadyConnected =
      typeof botClient.getConnectionState === 'function' &&
      botClient.getConnectionState() === CONNECTION_STATE.CONNECTED;

    if (isAlreadyConnected) {
      // Keep the loader until the branding is known, not the default theme.
      const isThemeReady =
        !!this.state.isThemeLoaded ||
        !!this.props.useDefaultTheme ||
        !!getCachedBranding(this.props.botConfig);
      this.setState({
        showLoader: !isThemeReady,
        isThemeLoaded: isThemeReady,
      });
      this.setBotClientListeners();
      this.getThemeData();
      if (isMinimizedWindow) {
        if (!this.state.messages || this.state.messages.length === 0) {
          this.loadHistory();
        }
        isMinimizedWindow = false;
      }
    } else {
      botClient.initializeBotClient(this.props.botConfig, !isMinimizedWindow);
    }
  };

  private showAlert = (title: string, message: string, isBack?: boolean) => {
    const {current} = this.alertRef;
    if (current) {
      current?.showAlert?.(title, message, () => {
        if (isBack) {
          if (this.props.onHeaderActionsClick) {
            this.props.onHeaderActionsClick?.(HeaderIconsId.BACK);
          } else {
            this.onHeaderActionsClick(HeaderIconsId.BACK);
          }
        }
      });
    }
  };

  private saveThemeData = async (data: any) => {
    try {
      if (!data || data?.length === 0) {
        await AsyncStorage.removeItem(BRANDING_RESPONSE_FILE);
      } else {
        const strData = JSON.stringify(data);
        await AsyncStorage.setItem(BRANDING_RESPONSE_FILE, strData);
      }
    } catch (error) {
    }

    const preTheme = this.state.activetheme;

    this.setState(
      {
        showLoader: false,
        activetheme: data,
      },
      () => {
        if (!preTheme && data?.v3 && data?.v3?.welcome_screen?.show) {
          this.setState({
            wlcomeModalVisible: true,
          });
        }
      },
    );
  };

  private getThemeData = () => {
    const botId = this.props.botConfig?.botId;
    this.themApi?.getThemeAPI(this.props.botConfig, (response: any) => {
      // Request failed: keep the branding already on screen.
      if (!response && this.state.themeData) {
        this.setState({showLoader: false, isThemeLoaded: true});
        return;
      }
      const data = this.props.useDefaultTheme
        ? null
        : sanitizeTheme(response);
      if (data?.v3) {
        if (data.v3.header?.buttons?.reconnect) {
          data.v3.header.buttons.reconnect.show = false;
        }
        if (this.props.fontFamily) {
          data.v3.body = data.v3.body || {};
          data.v3.body.font = data.v3.body.font || {};
          data.v3.body.font.family = this.props.fontFamily;
        }
        cachedBranding = {botId, theme: data};
        this.saveThemeData(data);
        this.setState({
          showLoader: false,
          themeData: data,
          isThemeLoaded: true,
        });
      } else {
        let fallbackTheme: any = null;
        if (this.props.fontFamily) {
          fallbackTheme = {
            v3: {
              body: {
                font: {
                  family: this.props.fontFamily,
                },
              },
            },
          };
        }
        if (response && !this.props.useDefaultTheme) {
          cachedBranding = {botId, theme: fallbackTheme};
        }
        this.saveThemeData(fallbackTheme);
        this.setState({
          showLoader: false,
          themeData: fallbackTheme || undefined,
          isThemeLoaded: true,
        });
      }
    });
  };

  static append(currentMessages: any = [], messages: any) {
    if (!Array.isArray(messages)) {
      messages = [messages];
    }
    return messages.concat(currentMessages);
  }

  public minimizeChat = () => {
    isMinimizedWindow = true;
    cachedChatMessages = this.state.messages || [];
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    botClient?.setCachedMessages?.(cachedChatMessages);
    botClient?.setMinimized?.(true);
    try {
      botClient?.sendEvent?.('minimize_button_event');
    } catch (error) {
      console.warn('Unable to send minimize event:', error);
    }
  };

  private handleBackPress = (): boolean => {
    // Block hardware back while "Start a new chat" is connecting.
    if (this.state.isRestartingChat) {
      return true;
    }
    if (this.state.showBackButtonDialog) {
      this.handleDialogCancel();
      return true;
    }
    this.minimizeChat();
    // Nothing to go back to: leave it to the host app, then to Android.
    return this.goBack();
  };

  /** Goes to the previous screen; false if there is none. Never exits the app. */
  private goBack = (): boolean => {
    try {
      if (this.props.navigation?.canGoBack?.()) {
        this.allowNavigation = true;
        this.props.navigation.goBack();
        return true;
      }
    } catch (error: any) {
      console.warn('Unable to go back:', error?.message);
    }
    return false;
  };

  private handleDialogCancel = () => {
    this.setState({ showBackButtonDialog: false });
    this.allowNavigation = false; // Reset navigation flag
  };

  // Silent client event sent alongside 'initSurveyFlow' when the user confirms closing the chat.
  // Mirrors the sendMessage frame, with resourceid '/bot.clientEvent' plus customEvent and message.type.
  private sendAbandonedInteractionEvent = (botClient: ExtendedKoreBotClient) => {
    const clientMessageId = Date.now();
    botClient?.send?.({
      clientMessageId,
      message: {
        body: 'ABANDONED_INTERACTION',
        type: 'text',
        customData: {
          botToken: botClient?.getBotAccessToken?.(),
          kmToken: botClient?.getAccessToken?.(),
          kmUId: botClient?.getUserId?.(),
        },
      },
      customEvent: {event: 'ABANDONED_INTERACTION'},
      resourceid: '/bot.clientEvent',
      botInfo: botClient?.getBotInfo?.(),
      id: clientMessageId,
      client: Platform.OS,
    });
  };

  /** feedbackTemplate / feedback_template_survey message that is not from history. */
  private isSurveyTemplateMessage = (data: any): boolean => {
    if (!data || data.isHistory || data.isFromHistory) {
      return false;
    }
    const templateType = getTemplateType(data?.message);
    return (
      templateType === TEMPLATE_TYPES.FEEDBACK_TEMPLATE ||
      templateType === TEMPLATE_TYPES.FEEDBACK_SURVEY_TEMPLATE
    );
  };

  /**
   * "Yes, leave the chat" in the leave-chat popup: asks the bot for the survey
   * (initSurveyFlow + ABANDONED_INTERACTION + close event) but keeps the chat
   * open so the survey can be shown. The next X click closes the chat directly.
   */
  private handleDialogClose = () => {
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    isSurveyTriggered = true;
    this.setState({ showBackButtonDialog: false });
    try {
      botClient?.sendMessage?.('initSurveyFlow');
      this.sendAbandonedInteractionEvent(botClient);
      if (isAgentConnect) {
        botClient?.sendEvent?.('close_agent_chat');
      } else {
        botClient?.sendEvent?.('close_button_event');
      }
    } catch (error) {
      console.warn('Unable to send the close event:', error);
    }
  };

  /**
   * Header X while a survey is in progress: closes the chat without the popup
   * and without sending any close events, and re-enables the popup for the
   * next session.
   */
  private closeChatDirectly = () => {
    isSurveyTriggered = false;
    isMinimizedWindow = false;
    cachedChatMessages = [];
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    botClient?.clearCachedMessages?.();
    botClient?.setMinimized?.(false);
    this.setState({ showBackButtonDialog: false });

    if (this.props.onClose) {
      this.props.onClose();
      return;
    }
    
    setTimeout(this.goBack, 100);
  };

  private handleDialogMinimize = () => {
    this.minimizeChat();
    this.setState({ showBackButtonDialog: false });
    setTimeout(this.goBack, 100);
  };

  private externalLinkHandler = (url: string, item?: any) => {
    if (this.props.onExternalLinkClick) {
      this.props.onExternalLinkClick(url, item);
    }
  };

  /** Shows the "leaving the app" drawer for links flagged with `alert=y`. */
  private showLinkDrawer = (url: string, item?: any) => {
    const {
      modalVisible,
      showSeeMoreModal,
      showTemplateBottomSheet,
      wlcomeModalVisible,
    } = this.state;
    const open = () =>
      this.setState({
        showLinkDrawer: true,
        linkDrawerUrl: url,
        linkDrawerItem: item,
      });

    clearTimeout(this._linkDrawerTimeout);
    if (
      modalVisible ||
      showSeeMoreModal ||
      showTemplateBottomSheet ||
      wlcomeModalVisible
    ) {
      // iOS cannot present a modal while another one is open or closing.
      this.setState({
        modalVisible: false,
        showSeeMoreModal: false,
        showTemplateBottomSheet: false,
        wlcomeModalVisible: false,
      });
      this._linkDrawerTimeout = setTimeout(open, 500);
    } else {
      open();
    }
  };

  private closeLinkDrawer = () => {
    this.setState({showLinkDrawer: false});
  };

  private continueToLink = () => {
    const {showLinkDrawer, linkDrawerUrl, linkDrawerItem} = this.state;
    if (!showLinkDrawer || !linkDrawerUrl) {
      return;
    }
    this.closeLinkDrawer();
    // Let the drawer finish closing, in case the host app presents its own modal.
    clearTimeout(this._linkDrawerTimeout);
    this._linkDrawerTimeout = setTimeout(
      () => openExternalLink(linkDrawerUrl, linkDrawerItem),
      Platform.OS === 'ios' ? 500 : 0,
    );
  };

  private syncExternalLinkHandler = () => {
    if (this.props.onExternalLinkClick) {
      registerExternalLinkHandler(this.externalLinkHandler);
    } else {
      unregisterExternalLinkHandler(this.externalLinkHandler);
    }
  };

  private handleInstanceSessionReset = () => {
    clearModuleSessionState();
    if (this._isChatMounted) {
      this.setState({
        messages: [],
        quickReplies: [],
        isBotResponseLoading: false,
        showLoader: false,
        isReconnecting: false,
        showBackButtonDialog: false,
      });
      // Reset by the host app, e.g. on logout, while the chat is open. Don't log
      // in again without the user asking: it could be the previous user's login.
      if (this._isStarted && !this.state.isRestartingChat) {
        this.showNotConnected();
      }
    }
  };

  componentDidMount() {
    KoreChat.isRecovering = false;
    this.syncExternalLinkHandler();
    registerLinkAlertHandler(this.showLinkDrawer);
    if (this.props.fontFamily) {
      TEMPLATE_STYLE_VALUES.FONT_FAMILY = this.props.fontFamily;
    }
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    this._unsubscribeSessionReset = botClient?.onSessionReset?.(
      this.handleInstanceSessionReset,
    );
    this._unsubscribeStartNewChat = StartNewChatManager.getInstance().subscribe(
      (visible: boolean) => {
        if (this._isChatMounted !== false) {
          if (visible) {
            // Drop any half-typed text, close the keyboard and reset the
            // composer to its default height before the footer replaces it.
            this.resetInputToolbar();
            Keyboard.dismiss();
            // Conversation is over: X now closes the chat without the popup.
            isSurveyTriggered = true;
            this.setState({showStartNewChat: true, composerHeight: 0});
          } else {
            this.setState({showStartNewChat: false});
          }
        }
      },
    );
    this._unsubscribeConn = NetInfo.addEventListener(state => {
      const {isConnected} = state;
      // Socket is intentionally closed while the "Start a new chat" footer is shown.
      if (
        !this.state.isNetConnected &&
        isConnected &&
        !StartNewChatManager.getInstance().isVisible()
      ) {
        setTimeout(() => {
          botClient.setIsNetworkAvailable(isConnected);
          botClient.checkSocketAndReconnect();
        }, 10);
      }

      this.setState({
        isNetConnected: isConnected ? isConnected : false,
        // null means "unknown", not offline.
        isOffline: isConnected === false,
      });
    });
    this._appStateSubscription = AppState.addEventListener(
      'change',
      this.onAppStateChange,
    );
    botClient.setSessionActive(true);
    if (isAndroid) {
      this.backHandler = BackHandler.addEventListener('hardwareBackPress', this.handleBackPress);
    }

    // Back navigation now navigates without confirmation; dialog is shown on Close button

    const {text} = this.props;
    this.setisChatMounted(true);
    this.initLocale();
    this.setTextFromProp(text);
    this.stopTTS();

    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    this.keyboardListener = Keyboard.addListener(showEvent, (e: any) => {
      if (Platform.OS === 'android') {
        const keyboardHeight = e?.endCoordinates?.height || 0;
        if (keyboardHeight > 100) {
          this.currentKeyboardHeight = keyboardHeight;
          this.lastAndroidKeyboardHeight = keyboardHeight;
        }
        this.isKeyboardVisible = true;
        this.adjustAndroidKeyboardPadding(
          this.currentKeyboardHeight || keyboardHeight,
          this.currentContainerHeight,
        );
      }
      setTimeout(() => this.keepScrollPosition(), 150);
    });
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    this.keyboardHideListener = Keyboard.addListener(hideEvent, () => {
      if (Platform.OS === 'android') {
        this.currentKeyboardHeight = 0;
        this.isKeyboardVisible = false;
        if (this.state.androidKeyboardPadding !== 0) {
          if (UIManager.setLayoutAnimationEnabledExperimental) {
            UIManager.setLayoutAnimationEnabledExperimental(true);
          }
          LayoutAnimation.configureNext({
            duration: 150,
            update: {type: LayoutAnimation.Types.easeInEaseOut},
          });
          this.setState({androidKeyboardPadding: 0});
        }
      }
      setTimeout(() => this.keepScrollPosition(false), 100);
    });

    this._initTimeout = setTimeout(() => {
      // Stay disconnected while the "Start a new chat" footer is shown;
      // startNewChat() connects a new session.
      if (StartNewChatManager.getInstance().isVisible()) {
        return;
      }
      this.init();
    }, 1000);
  }

  private clickedQuickReply = () => {
    this.refreshView();
  };

  componentWillUnmount() {
    unregisterExternalLinkHandler(this.externalLinkHandler);
    unregisterLinkAlertHandler(this.showLinkDrawer);
    clearTimeout(this._linkDrawerTimeout);
    clearTimeout(this._initTimeout);
    this._appStateSubscription?.remove?.();
    this._appStateSubscription = undefined;
    this._unsubscribeConn?.();
    this._unsubscribeConn = undefined;
    this._unsubscribeSessionReset?.();
    this._unsubscribeSessionReset = undefined;
    this._unsubscribeStartNewChat?.();
    this._unsubscribeStartNewChat = undefined;
    this.clearRestartChatTimeout();
    this.setisChatMounted(false);
    if (this.keyboardListener) {
      this.keyboardListener.remove();
    }
    if (this.keyboardHideListener) {
      this.keyboardHideListener.remove();
    }
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    if (this._onBotError) {
      (botClient as any).removeListener(RTM_EVENT.ERROR, this._onBotError);
      this._onBotError = undefined;
    }
    botClient.removeAllListeners(CONNECTION_STATUS_EVENT);
    botClient.removeAllListeners(RTM_EVENT.CONNECTING);
    botClient.removeAllListeners(RTM_EVENT.ON_OPEN);
    botClient.removeAllListeners(RTM_EVENT.ON_MESSAGE);
    botClient.removeAllListeners(RTM_EVENT.ON_ACK);
    botClient.removeAllListeners(RTM_EVENT.ON_EVENTS);

    // Only close WebSocket and clear cache if NOT minimized
    if (!isMinimizedWindow && !KoreChat.isRecovering) {
      botClient?.disconnect();
      cachedChatMessages = [];
      botClient?.clearCachedMessages?.();
    }
    this.stopTTS();
  }

  componentDidUpdate(prevProps: KoraChatProps, prevState: KoraChatState) {
    const {messages, text, inverted} = this.props;

    if (this.props.onExternalLinkClick !== prevProps.onExternalLinkClick) {
      this.syncExternalLinkHandler();
    }

    if (this.props.botConfig !== prevProps.botConfig && this.props.botConfig) {
      if (this._isStartFailed) {
        // The host app now has a config, e.g. its token has arrived.
        this.init();
      } else if (!this._needsInit) {
        (
          KoreBotClient.getInstance() as ExtendedKoreBotClient
        ).updateBotConfig?.(this.props.botConfig);
      }
    }

    if (this.props.messages !== prevProps.messages) {
      this.setMessages(messages || []);
    }

    // Messages passed in by the host app: scroll to the bottom. Messages the
    // SDK adds itself are scrolled by processMessage / onSend.
    if (
      inverted === false &&
      messages?.length !== prevProps.messages?.length
    ) {
      setTimeout(() => this.scrollToBottom(true), 150);
    }

    if (text !== prevProps.text) {
      this.setTextFromProp(text);
    }

    if (this.props.fontFamily !== prevProps.fontFamily && this.props.fontFamily) {
      if (this.state.themeData?.v3) {
        const updatedTheme = {...this.state.themeData};
        updatedTheme.v3.body = updatedTheme.v3.body || {};
        updatedTheme.v3.body.font = updatedTheme.v3.body.font || {};
        updatedTheme.v3.body.font.family = this.props.fontFamily;
        this.setState({themeData: updatedTheme});
      }
    }

    if (this.state.wlcomeModalVisible && !prevState.wlcomeModalVisible) {
      if (this.props.statusBarColor && isIOS) {
        const color =
          this.state.activetheme?.v3?.welcome_screen?.background?.color ||
          '#4B4EDE';
        this.props.statusBarColor(color);
      }
    }
  }

  private setBotClientListeners = () => {
    const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
    botClient?.removeAllListeners(RTM_EVENT.ON_ACK);
    botClient?.removeAllListeners(RTM_EVENT.ON_EVENTS);
    botClient?.removeAllListeners(RTM_EVENT.ON_MESSAGE);
    botClient
      ?.on(RTM_EVENT.ON_ACK, (data: any) => {
        if (data.type === 'ack') {
        }
      });
    botClient
      ?.on(RTM_EVENT.ON_EVENTS, (data: any) => {
        if (data.type === 'events') {
          this.setIsBotResponseLoading(data.message.type === 'typing');
        }
      });
    botClient
      ?.on(RTM_EVENT.ON_MESSAGE, (data: any) => {
        if (data) {
        }
        if (data.type === 'ack') {
          this.setIsBotResponseLoading(true);
          return;
        }
        this.setIsBotResponseLoading(false);
        // A live survey (not history) means the X button should now close
        // the chat directly, without the leave-chat popup.
        if (this.isSurveyTemplateMessage(data)) {
          isSurveyTriggered = true;
        }
        // "Start a new chat" trigger: a live_agent message with
        // displayMessage.mobile === false (hidden on mobile anyway) shows the
        // footer, which disconnects the socket, so stop handling this message here.
        if (this.isStartNewChatTrigger(data)) {
          showStartNewChat();
          return;
        }
        this.processMessage(data);
        // bot_response text matches one of START_NEW_CHAT_TRIGGER_TEXTS: the
        // message is still shown, then the footer replaces the input box and the
        // socket is disconnected, so nothing else is sent for this message.
        if (isStartNewChatTextMessage(data)) {
          showStartNewChat();
          return;
        }
        if (isAgentConnect) {
          KoreBotClient.getInstance().sendEvent('message_read');
        }
        const quickReplies = this.isQuickReplies(data);
        if (quickReplies) {
          this.setState({
            quickReplies: quickReplies,
          });
          this.clickedQuickReply();
        }
      });
  };

  private clearRestartChatTimeout = () => {
    if (this._restartChatTimeout) {
      clearTimeout(this._restartChatTimeout);
      this._restartChatTimeout = undefined;
    }
  };

  private finishRestartChat = () => {
    this.clearRestartChatTimeout();
    if (this.state.isRestartingChat) {
      this.setState({isRestartingChat: false});
    }
  };

  /**
   * "Start a new chat": hides the footer (input box comes back), shows the
   * overlay loader, resets the session (clears messages, disconnects) and
   * connects again as a fresh conversation. The overlay is removed on
   * RTM ON_OPEN, on ERROR, or after a 25s safety timeout.
   */
  public startNewChat = () => {
    if (this.state.isRestartingChat) {
      return;
    }
    hideStartNewChat();
    this.setState({isRestartingChat: true, showStartNewChat: false}, () => {
      this.clearRestartChatTimeout();
      this._restartChatTimeout = setTimeout(() => {
        this.finishRestartChat();
      }, 25000);
      try {
        // Clears messages/cached state (handleInstanceSessionReset), disconnects the
        // socket and removes its listeners; init() re-registers them and reconnects.
        resetSession();
        this.init();
      } catch (error) {
        console.warn('Unable to start a new chat:', error);
        this.finishRestartChat();
      }
    });
  };

  /** live_agent template whose displayMessage.mobile is false. */
  private isStartNewChatTrigger = (data: any): boolean => {
    const info = extractLiveAgentInfo(data);
    return (
      !!info &&
      (info.templateType || '').toLowerCase() ===
        TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE &&
      info.displayMessage?.mobile === false
    );
  };

  private renderRestartChatLoader = (): React.ReactNode => {
    if (!this.state.isRestartingChat) {
      return null;
    }
    const theme = this.state.activetheme as any;
    const color = theme?.v3?.body?.buttons?.bg_color || '#2574BB';
    return (
      <View style={styles.restartChatOverlay} pointerEvents="auto">
        <ArcSpinnerLoader size={42} strokeWidth={3.8} color={color} />
      </View>
    );
  };

  private onReconnect = () => {
    if (this.state.isReconnecting) {
      return;
    }
    this.setState({isReconnecting: true}, () => {
      const botClient = KoreBotClient.getInstance();
      try {
        Promise.resolve(botClient.reconnect(true, true)).catch(() => {
          this.setState({
            isReconnecting: false,
            showLoader: false,
          });
        });
      } catch (error) {
        this.setState({
          isReconnecting: false,
          showLoader: false,
        });
      }
    });
  };

  private isQuickReplies = (data: any) => {
    if (
      data &&
      data.message &&
      data.message[0] &&
      data.message[0].component &&
      data.message[0].component.type === 'template' &&
      data.message[0].component.payload &&
      data.message[0].component.payload.payload &&
      data.message[0].component.payload.payload.template_type &&
      data.message[0].component.payload.payload.template_type ===
        TEMPLATE_TYPES.QUICK_REPLIES
    ) {
      return data.message[0].component.payload.payload.quick_replies;
    }
    return null;
  };

  private processMessage = guard('Handling a message', (newMessages: any) => {
    
    let modifiedMessages: any = null;
    const itemId = getItemId();

    const incomingTemplateType = getTemplateType(newMessages?.message);
    if (incomingTemplateType === TEMPLATE_TYPES.PDF_DATA_RESPONSE) {
      if (!newMessages?.isHistory && !newMessages?.isFromHistory) {
        const pdfPayload =
          newMessages?.message?.[0]?.component?.payload?.payload ||
          newMessages?.message?.[0]?.component?.payload;
        const msgId = newMessages?.messageId || newMessages?._id || itemId;
        downloadPdfDataResponse(pdfPayload, msgId, false);
      } else {
        hidePdfDownloadLoader(false);
      }
      return;
    }

    const isStreamChunk = newMessages?.sM === true && newMessages?.type === 'bot_response';
    const streamText = isStreamChunk && newMessages?.message?.[0]?.component?.payload?.text;
    const endChunk = isStreamChunk && newMessages?.endChunk === true;
    const completeResponse = newMessages?.completeResponse;
    if (isStreamChunk && (streamText != null || endChunk)) {
      const messageId = newMessages.messageId;
      this.setMessages((prevMessages) => {
        const messages = prevMessages || [];
        const idx = messages.findIndex((m: any) => m.messageId === messageId && m.type === 'bot_response');
        if (idx >= 0) {
          const prev = messages[idx];
          const prevPayload = prev?.message?.[0]?.component?.payload;
          const prevText = (prevPayload?.text ?? '') || '';
          const prevRawText = prev?._rawStreamText ?? prevText;
          const prevCInfo = prev?.message?.[0]?.cInfo;
          const prevBody = (prevCInfo?.body ?? '') || '';
          const accumulatedText = prevRawText + (streamText ?? '');
          const nextMessages = messages.slice();
          const nextMessage: any = { ...prev };
          const nextMsgEntry = nextMessage.message?.[0] ? { ...nextMessage.message[0] } : null;
          if (nextMsgEntry?.component?.payload) {
            nextMsgEntry.component = {
              ...nextMsgEntry.component,
              payload: { ...nextMsgEntry.component.payload, text: accumulatedText },
            };
            if (nextMsgEntry.cInfo) {
              nextMsgEntry.cInfo = { ...nextMsgEntry.cInfo, body: prevBody + (streamText ?? '') };
            }
            nextMessage.message = [nextMsgEntry];

            if (accumulatedText.includes(BUBBLE_BREAK_MARKER)) {
              const trailingAfterMarker = accumulatedText.slice(
                accumulatedText.lastIndexOf(BUBBLE_BREAK_MARKER) + BUBBLE_BREAK_MARKER.length,
              );
              const splitParts = splitBotResponseOnBubbleBreak(nextMessage, {
                preserveStreamMessageId: true,
              });
              if (splitParts.length > 0 && (splitParts.length > 1 || endChunk)) {
                const lastPart = splitParts[splitParts.length - 1];
                if (!endChunk && trailingAfterMarker.trim().length === 0) {
                  lastPart._rawStreamText = accumulatedText;
                } else {
                  delete lastPart._rawStreamText;
                }
                const reversedParts = [...splitParts].reverse();
                nextMessages.splice(idx, 1, ...reversedParts);
                return nextMessages;
              }
              if (!endChunk && splitParts.length === 1) {
                const displayPart = splitParts[0];
                displayPart._rawStreamText = accumulatedText;
                nextMessages[idx] = displayPart;
                return nextMessages;
              }
            }

            delete nextMessage._rawStreamText;
            nextMessages[idx] = nextMessage;
            return nextMessages;
          }
        }

        const streamHasContent =
          (streamText != null && String(streamText).trim().length > 0) ||
          (endChunk && completeResponse != null && String(completeResponse).trim().length > 0);
        if (!streamHasContent) {
          return messages;
        }
        const rawInitialText =
          typeof streamText === 'string' ? streamText : undefined;
        const initialParts = splitBotResponseOnBubbleBreak(
          { ...newMessages, itemId },
          { preserveStreamMessageId: true },
        ).reverse();
        if (initialParts.length === 0) {
          return messages;
        }
        if (
          !endChunk &&
          rawInitialText &&
          rawInitialText.includes(BUBBLE_BREAK_MARKER)
        ) {
          const trailingAfterMarker = rawInitialText.slice(
            rawInitialText.lastIndexOf(BUBBLE_BREAK_MARKER) +
              BUBBLE_BREAK_MARKER.length,
          );
          if (trailingAfterMarker.trim().length === 0) {
            initialParts[0]._rawStreamText = rawInitialText;
          }
        }
        return KoreChat.append(messages, initialParts);
      });
      this.scrollToIncomingMessage(newMessages, messageId);
      if (endChunk && completeResponse != null) {
        const ttsPayload = { ...newMessages, message: [{ component: { payload: { payload: { text: completeResponse }, text: completeResponse } } }] };
        setTimeout(() => this.textToSpeech(ttsPayload), 1000);
      }
      return;
    }

    if (shouldIgnoreChatMessage(newMessages)) {
      return;
    }

    const hasRealAttachments =
      Array.isArray(newMessages?.message?.[0]?.component?.payload?.attachments)
        ? newMessages?.message?.[0]?.component?.payload?.attachments.length > 0
        : (newMessages?.message?.[0]?.component?.payload?.attachments && 
           newMessages?.message?.[0]?.component?.payload?.attachments !== "attachments" &&
           newMessages?.message?.[0]?.component?.payload?.attachments !== "postback" &&
           newMessages?.message?.[0]?.component?.payload?.attachments !== "");

    if (hasRealAttachments) {
      let attachmentTemplate = {
        type: 'user_message',
        message: [
          {
            type: TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE,
            component: {
              type: TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE,
              payload: newMessages?.message?.[0]?.component?.payload,
            },
          },
        ],
      };
      modifiedMessages = [
        {
          ...attachmentTemplate,
          itemId: itemId,
        },
      ];
    } else {
      modifiedMessages = splitBotResponseOnBubbleBreak({
        ...newMessages,
        itemId: itemId,
      }).reverse();
    }

    if (modifiedMessages.length === 0) {
      return;
    }

    if (modifiedMessages.length === 1 && !newMessages?.message?.[0]?.component?.payload?.attachments){
      let message = modifiedMessages[0];
      if (message.type === 'bot_response' && this.isSliderView(message)) {
        this.setState({showTemplateBottomSheet: true, messageBottomSheet: message})
        return;
      }
    }

    if (
      !newMessages?.message?.[0]?.component?.payload?.attachments &&
      newMessages?.type === 'bot_response'
    ) {
      if (newMessages.fromAgent == true) {
        isAgentConnect = true;
      } else {
        isAgentConnect = false;
      }
    }
    
    // Append to the latest messages: with this.state.messages, a reply that arrives
    // before the previous one is rendered would overwrite it.
    this.setMessages((prevMessages) =>
      KoreChat.append(prevMessages, modifiedMessages),
    );
    this.scrollToIncomingMessage(
      newMessages,
      newMessages?.messageId || modifiedMessages[modifiedMessages.length - 1]?.itemId,
    );
    if (!isStreamChunk) {
      setTimeout(() => {
        this.textToSpeech(newMessages);
      }, 1000);
    }
  });
  private stopTTS = async () => {
    if (!this.ttsModule || !this.isTTSAvailable) {
      return;
    }
    try {
      await this.ttsModule.stop();
    } catch (error) {
      // TTS stop failed - silent fail
    }
  };

  private initializeTTS = async () => {
    if (this.ttsModule && this.isTTSAvailable) {
      return; // Already initialized
    }
    
    try {
      // Load TTS module using LazyLoader
      const TTS = await LazyLoader.importModule(
        () => import('react-native-tts'),
        'tts'
      );
      
      if (!TTS || !TTS.speak) {
        throw new Error('TTS module or required methods not found');
      }
      
      // Test availability
      try {
        await TTS.getInitStatus();
        this.isTTSAvailable = true;
      } catch (error) {
        this.isTTSAvailable = true; // Assume available even if check fails
      }
      
      this.ttsModule = TTS;
      
      // Configure TTS settings
      try {
        await TTS.setDefaultRate(0.5);
        await TTS.setDefaultPitch(1.0);
        await TTS.setIgnoreSilentSwitch('ignore');
        await TTS.setDucking(false);
      } catch (configError) {
        console.warn('TTS: Configuration failed:', configError);
      }
      
    } catch (error) {
      console.error('TTS: Failed to initialize:', error);
      this.ttsModule = null;
      this.isTTSAvailable = false;
    }
  };

  private cleanupTTS = async () => {
    if (!this.ttsModule) {
      return;
    }
    
    try {
      await this.ttsModule.stop();
    } catch (error) {
      console.warn('TTS: Error during cleanup:', error);
    }
    
    this.ttsModule = null;
    this.isTTSAvailable = false;
  };

  private speakMessage = async (message: string) => {
    if (!this.ttsModule || !this.isTTSAvailable) {
      return;
    }
    
    try {
      const cleanMsg =
        typeof message === 'string'
          ? message.replace(/<br\s*\/?>/gi, ' ')
          : message;
      await this.ttsModule.speak(cleanMsg, {
        iosVoiceId: 'com.apple.ttsbundle.Moira-compact',
        rate: 0.5,
        pitch: 1.0,
      });
    } catch (error) {
      console.error('TTS: Speak failed:', error);
      // Try a simpler speak call without options
      try {
        const cleanMsg =
          typeof message === 'string'
            ? message.replace(/<br\s*\/?>/gi, ' ')
            : message;
        await this.ttsModule.speak(cleanMsg);
      } catch (fallbackError) {
        console.error('TTS: Fallback speak also failed:', fallbackError);
      }
    }
  };

  isSliderView=(message: any) => {
    return message.message &&
      message.message[0] &&
      message.message[0].component &&
      message.message[0].component.type === 'template' &&
      message.message[0].component.payload &&
      message.message[0].component.payload.payload &&
      message.message[0].component.payload.payload.template_type && 
      message.message[0].component.payload.payload.sliderView && (
      message.message[0].component.payload.payload.template_type === TEMPLATE_TYPES.OTP_TEMPLATE ||
      message.message[0].component.payload.payload.template_type === TEMPLATE_TYPES.FEEDBACK_TEMPLATE ||
      message.message[0].component.payload.payload.template_type === TEMPLATE_TYPES.RESET_PIN_TEMPLATE);
  }

  private textToSpeech = guard('Text to speech', (botResponse: any) => {
    if (!this.state.isTTSenable) {
      this.stopTTS();
      return;
    }
    if (botResponse?.type === 'bot_response') {
      let message: any;

      let component = botResponse.message?.[0]?.component;
      if (component?.payload?.payload?.speech_hint) {
        message = component?.payload?.payload?.speech_hint;
      } else {
        let tType = getTemplateType(botResponse.message);
        if (tType === TEMPLATE_TYPES.PDF_DATA_RESPONSE) {
          return;
        }
        if (shouldIgnoreChatMessage(botResponse)) {
          return;
        }
        const payload = component?.payload?.payload || component?.payload;
        if (
          tType === TEMPLATE_TYPES.TEXT ||
          tType === TEMPLATE_TYPES.FORM_BUTTON_TEMPLATE
        ) {
          message = payload?.text;
          if (!message) {
            message = payload?.payload?.text;
            if (!message) {
              message = payload;
            }
          }
        } else {
          message = payload?.title || payload?.text || payload?.heading;
        }
      }

      if (message) {
        if (
          typeof message === 'string' &&
          message.includes('$navigationStart$')
        ) {
          message = message
            .replace(/\$navigationStart\$(.*?)\$navigationEnd\$/gis, '')
            .trim();
        }
        if (typeof message === 'string') {
          message = sanitizeHtmlToPlainText(
            stripFormButtonMarkers(
              stripBubbleBreakMarker(normalizeLineBreaks(message)),
            ),
          );
        }
        if (message) {
          this.speakMessage(message);
        }
      }
    }
  });

  private initLocale = () => {
    LocalizationManager.initializeLocale(this.props.locale);
    this.setLocale(LocalizationManager.getLocale());
  };

  private setLocale = (locale: string) => {
    this._locale = locale;
    LocalizationManager.setLocale(locale);
  };

  private getLocalizedString = (key: string): string => {
    return LocalizationManager.getLocalizedString(key);
  };

  private setTextFromProp = (textProp: string | undefined | null) => {
    if (textProp !== undefined && textProp !== this.state.text) {
      this.setState({text: textProp});
    }
  };

  private getTextFromProp = (fallback: string | null | undefined) => {
    if (this.props.text === null || this.props.text === undefined) {
      return fallback;
    }
    return this.props.text;
  };

  private setMessages = (messagesOrUpdater: any[] | ((prev: any[]) => any[])) => {
    this.setState((prevState: KoraChatState) => {
      let nextMessages =
        typeof messagesOrUpdater === 'function'
          ? messagesOrUpdater(prevState.messages || [])
          : messagesOrUpdater;
      if (Array.isArray(nextMessages)) {
        nextMessages = nextMessages.filter(
          (m: any) =>
            !!m &&
            getTemplateType(m?.message) !== TEMPLATE_TYPES.PDF_DATA_RESPONSE &&
            !shouldIgnoreChatMessage(m),
        );
      }
      historyMessages = nextMessages.length;
      cachedChatMessages = nextMessages;
      const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
      botClient?.setCachedMessages?.(nextMessages);
      return { messages: nextMessages };
    });
  };

  private getMessages = () => {
    const {inverted} = this.props;
    if (inverted === false) {
      return [...this.state.messages].reverse();
    }
    return this.state.messages;
  };

  private setIsFirstLayout = (value: boolean) => {
    this._isFirstLayout = value;
  };

  private getIsFirstLayout = () => {
    return this._isFirstLayout;
  };

  private setIsTypingDisabled = (value: boolean) => {
    this.setState({
      typingDisabled: value,
    });
  };

  private getIsTypingDisabled = () => {
    return this.state.typingDisabled;
  };

  private setIsBotResponseLoading = (value: boolean) => {
    this.setState({
      isBotResponseLoading: value,
    });
  };

  private getIsBotResponseLoading = () => {
    return this.state.isBotResponseLoading;
  };

  private setisChatMounted = (value: boolean) => {
    this._isChatMounted = value;
  };

  private getisChatMounted = () => {
    return this._isChatMounted;
  };

  /**
   * Live bot message: the first one of a reply (after the user's message, or
   * after a pause of REPLY_BURST_GAP_MS) is scrolled so its top is at the top
   * of the list. Later messages of the same reply don't move the list; the
   * MessageContainer keeps the anchor in place while content grows. An
   * unsolicited reply while the user is reading older messages doesn't scroll;
   * the scroll-down button shows instead.
   */
  private scrollToIncomingMessage = (message: any, key?: string) => {
    if (this.props.inverted !== false) {
      return;
    }
    if (message?.type === 'user_message') {
      // User's own message (sent here or from another device): show it and
      // anchor the reply, like onSend.
      this.awaitingReplyAnchor = true;
      setTimeout(() => this.scrollToBottom(true), 100);
      return;
    }
    if (message?.type !== 'bot_response') {
      return;
    }
    const now = Date.now();
    const isNewReply =
      this.awaitingReplyAnchor || now - this.lastBotMessageAt > REPLY_BURST_GAP_MS;
    this.lastBotMessageAt = now;
    if (!isNewReply) {
      return;
    }
    const list = this._messageListRef.current;
    const wasAwaiting = this.awaitingReplyAnchor;
    this.awaitingReplyAnchor = false;
    if (!list || !key) {
      return;
    }
    if (!wasAwaiting && !list.isAtBottom()) {
      return;
    }
    list.anchorToMessage(String(key));
  };

  /** Keyboard / composer resize: keep the anchored reply or the bottom in view. */
  private keepScrollPosition = guard('Scrolling', (animated = true) => {
    const list = this._messageListRef.current;
    if (list) {
      list.keepScrollPosition(animated);
    } else {
      this.scrollToBottom(animated);
    }
  });

  private scrollToBottom = guard('Scrolling', (animated = true) => {
    const list = this._messageListRef.current;
    if (list) {
      list.scrollToBottom(animated);
      return;
    }
    if (this._messageContainerRef && this._messageContainerRef.current) {
      const {inverted} = this.props;
      if (!inverted) {
        this._messageContainerRef.current.scrollToEnd({animated});
      } else {
        this._messageContainerRef.current.scrollToOffset({
          offset: 0,
          animated,
        });
      }
    }
  });

  private renderMessages = (): ReactNode => {
    const {messagesContainerStyle, ...messagesContainerProps} = this.props;

    return (
      <View style={[messagesContainerStyle, {flex: 1}]}>
        <MessageContainer
          {...messagesContainerProps}
          ref={this._messageListRef}
          onListItemClick={this.onListItemClick}
          onSendText={this.onSendPlainText}
          invertibleScrollViewProps={this.invertibleScrollViewProps}
          messages={this.getMessages()}
          forwardRef={this._messageContainerRef}
          isTyping={this.props.isTyping || this.state.isBotResponseLoading}
          onDragList={this.props.onDragList}
          onHistoryLoaded={this.onHistoryLoaded}
        />
        {(this.state.messageBottomSheet && this.state.showTemplateBottomSheet) && (
          this.renderSection(() => this.renderTemplateBottomSheet())
        )}
        {this.renderChatFooter()}
      </View>
    );
  };

  renderTemplateBottomSheet = () => {
    let message = this.state.messageBottomSheet;
    let isShow = this.state.showTemplateBottomSheet;

    if (!message) return <></>;
    // The feedback sheet has no close button and would cover "Try again":
    // hide it while disconnected, it comes back with the connection.
    if (
      this.isSendBlocked() &&
      message?.message?.[0]?.component?.payload?.payload?.template_type ===
        TEMPLATE_TYPES.FEEDBACK_TEMPLATE
    ) {
      return <></>;
    }
    return(
      <TemplateBottomSheet 
      isShow= {isShow && message} 
      messageId={message.messageId} 
      payload={message.message[0].component.payload.payload}
      templateType={message.message[0].component.payload.payload.template_type}
      onListItemClick={this.onListItemClick}
      onSliderClosed={() =>{
        this.setState({showTemplateBottomSheet: false})
      }}
      templateInjection={this.props.templateInjection}
      />
    ) 
  }

  onSendPlainText = (message?: any) => {
    this.onSendText({text: message});
  };

  private getAttachmentPayload = (msz: string) => {
    let fileNames = msz;

    this.state?.mediaPayload.map((media: any) => {
      let ext = getDrawableByExt(this.getFileType(media?.fileName));

      let fileName = media?.fileName;
      if (fileName?.length > MAX_FILE_NAME_LENGTH) {
        fileName = fileName?.slice(
          fileName.length - MAX_FILE_NAME_LENGTH,
          fileName.length,
        );
      }

      fileNames = fileNames + '\n' + ext + ' ' + fileName + '\n';
    });

    return {
      message: {text: fileNames},
      data: this.state?.mediaPayload,
      data_type: 'attachments',
    };
  };
  onSendText = guard('Sending a message', (
    message: any,
    shouldResetInputToolbar = true,
    data_type = '',
  ): void => {
    // Keep the typed text and attachments until the chat is connected again.
    if (this.isSendBlocked()) {
      return;
    }
    Keyboard.dismiss();
    this.stopTTS();
    if (this.props.onSend) {
      this.props.onSend(message.text, data_type);
      if (shouldResetInputToolbar) {
        this.resetInputToolbar();
      }
    } else {
      let data: any;

      if (this.state?.mediaPayload?.length > 0) {
        let payload = this.getAttachmentPayload(message.text);

        this.setState({
          mediaPayload: [],
        });

        this.onSend({
          message: payload.message,
          data: payload.data,
          shouldResetInputToolbar,
          data_type: payload.data_type,
        });
      } else {
        this.onSend({
          message,
          data: data,
          shouldResetInputToolbar,
          data_type,
        });
      }
    }
  });
  private renderQuickRepliesView = (props: any) => {
    const itemClick = (item: any) => {
      this.computePostBack(item, TEMPLATE_TYPES.QUICK_REPLIES);
    };
    if (this.props?.renderQuickRepliesView) {
      return this.props.renderQuickRepliesView({...props, itemClick});
    }
    return <QuickReplies {...props} itemClick={itemClick} />;
  };

  private renderMediaView = (props: any) => {
    if (this.props.renderMediaView) {
      return this.props.renderMediaView(this.state.mediaPayload || []);
    }
    return this.renderInternalMediaView();
  };

  private getFileType = (fileName?: string) => {
    if (!fileName) {
      return '';
    }
    try {
      let fileType = fileName?.slice(
        fileName?.lastIndexOf('.') + 1,
        fileName?.length,
      );

      return fileType?.toLowerCase?.()?.trim?.();
    } catch (error) {}

    return '';
  };

  private renderInternalMediaView = () => {
    const media = this.state.mediaPayload || [];
    if (media?.length === 0) {
      return <></>;
    }
    return (
      <ScrollView horizontal={true}>
        <View style={styles.media_main}>
          {media?.map((m: any, index: number) => {
            let fileType: string = this.getFileType(m?.fileName);
            return (
              <View key={index + ''} style={styles.media_sub1}>
                <TouchableOpacity
                  onPress={() => {
                    if (!m?.fileId) {
                      this.fileUploadQueue?.removeFromQueue(m);
                    }
                    const filterList = this.state.mediaPayload.filter(
                      (m2: any) => m2.id !== m.id,
                    );
                    this.setState({
                      mediaPayload: filterList,
                    });
                  }}
                  style={styles.close_icon_main}>
                  <SvgIcon
                    name={'HeaderClose'}
                    width={normalize(10)}
                    height={normalize(10)}
                    color={'#697586'}
                  />
                </TouchableOpacity>
                <View style={{marginTop: 6}}>
                  {imageFilesTypes.includes(fileType) ? (
                    renderImage({
                      image: m?.uri,
                      iconShape: null,
                      iconSize: null,
                      width: 50,
                      height: 50,
                    })
                  ) : (
                    <FileIcon fileType={fileType} size={45} />
                  )}
                  {!m?.status && (
                    <View style={styles.progress_main}>
                      <Progress.Circle
                        progress={m?.progress / 100 || 0}
                        size={33}
                        thickness={3}
                        color={Color.red}
                      />
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    );
  };

  private clearQuickReplies = () => {
    if (this.state?.quickReplies?.length !== 0) {
      this.setState({
        quickReplies: [],
      });
    }
  };

  private onSend = guard('Sending a message', ({
    message = {
      text: '',
    },
    data = undefined,
    shouldResetInputToolbar = true,
    data_type = '',
    isDisplayUserMessage = true,
  }: {
    message?: {text: string};
    data?: any;
    shouldResetInputToolbar?: boolean;
    data_type?: string;
    isDisplayUserMessage?: boolean;
  } = {}): void => {
    if (this.isSendBlocked()) {
      // The PDF button starts its loader around this call: make it tappable again.
      setTimeout(() => hidePdfDownloadLoader(), 0);
      return;
    }
    Keyboard.dismiss();

    this.clearQuickReplies();
    if (shouldResetInputToolbar === true) {
      this.setIsTypingDisabled(true);
      this.resetInputToolbar();
    }
    this.setIsBotResponseLoading(true);
    if (this.props.onSend) {
      this.props.onSend(message.text, data_type);
    } else {
      var messageData = KoreBotClient.getInstance()?.sendMessage(
        message.text,
        data,
        data_type === 'attachments' ? data_type : undefined,
      );

      if (isDisplayUserMessage) {
        // The next bot message is the reply: anchor its top when it arrives.
        // Silent sends (e.g. PDF download) don't, so a later message can't jump the view.
        this.awaitingReplyAnchor = true;
        setTimeout(() => {
          this.scrollToBottom(true);
        }, 100);
        this.processMessage(messageData);
      }
    }

    if (shouldResetInputToolbar === true) {
      setTimeout(() => {
        if (this.getisChatMounted() === true) {
          this.setIsTypingDisabled(false);
        }
      }, 100);
    }
  });

  private resolveRouteNameFromUrl = (url: string): string => {
    if (!url) {
      return '';
    }
    let target = url;
    // Deep link scheme: e.g. "myapp://profile" -> "profile"
    if (target.includes('://')) {
      const parts = target.split('://');
      target = (parts[1] || '').split('?')[0].replace(/^\/+|\/+$/g, '');
    } else if (target.startsWith('/')) {
      // Path: e.g. "/profile" -> "profile"
      target = target.slice(1).split('?')[0];
    }
    return target;
  };

  private handleInternalAppNavigation = (item: any = {}, template_type = '') => {
    const navUrl =
      [
        item?.navigationUrl,
        item?.url,
        item?.route,
        item?.actionUrl,
        item?.LinkUrl,
        item?.linkUrl,
        item?.linkurl,
        item?.routeName,
      ].find(value => typeof value === 'string' && value) || '';

    this.allowNavigation = true;
    // Trigger minimize button functionality instead of closing:
    // Keeps WebSocket connected and retains messages for when the user returns
    this.minimizeChat();

    // 1. If host provided an onAppNavigation callback, invoke it:
    if (this.props.onAppNavigation) {
      try {
        this.props.onAppNavigation(navUrl, item);
      } catch (err) {
        console.warn('onAppNavigation callback error:', err);
      }
      return;
    }

    if (!navUrl) {
      this.computePostBack(item, template_type);
      return;
    }

    // 2. If it's a deep link URL scheme (e.g. "myapp://profile")
    if (navUrl.includes('://')) {
      Linking.canOpenURL(navUrl)
        .then(supported => {
          if (supported) {
            Linking.openURL(navUrl).catch(err => {
              console.warn('Linking error for navUrl:', navUrl, err);
              if (this.props.navigation?.navigate) {
                const routeName = this.resolveRouteNameFromUrl(navUrl);
                try {
                  this.allowNavigation = true;
                  this.props.navigation.navigate(routeName, {
                    data: item,
                    navigationUrl: navUrl,
                  });
                } catch (e) {
                  console.warn('Fallback navigation failed:', e);
                }
              }
            });
          } else if (this.props.navigation?.navigate) {
            const routeName = this.resolveRouteNameFromUrl(navUrl);
            this.allowNavigation = true;
            this.props.navigation.navigate(routeName, { data: item, navigationUrl: navUrl });
          }
        })
        .catch(err => {
          console.warn('Linking error for navUrl:', navUrl, err);
          if (this.props.navigation?.navigate) {
            const routeName = this.resolveRouteNameFromUrl(navUrl);
            try {
              this.allowNavigation = true;
              this.props.navigation.navigate(routeName, { data: item, navigationUrl: navUrl });
            } catch (e) {
              console.warn('Fallback navigation failed:', e);
            }
          }
        });
      return;
    }

    // 3. If it's a route name or path (e.g. "ProfileScreen" or "details")
    if (this.props.navigation?.navigate) {
      const routeName = this.resolveRouteNameFromUrl(navUrl);
      if (routeName) {
        try {
          this.allowNavigation = true;
          this.props.navigation.navigate(routeName, { data: item, navigationUrl: navUrl });
          return;
        } catch (e) {
          console.warn('Direct navigation attempt failed:', e);
        }
      }
    }
  };

  private computePostBack = guard('A button action', (item: any = {}, template_type = '') => {
    if (!item) {
      return;
    }
    let type = item?.type || item?.content_type || '';
    switch (type) {
      case 'clientCall':
        break;
      case 'notification_action':
        break;
      case 'postback':
      case 'text':
      case 'dateTime':
      case 'person':
        let message =
          toText(item?.utterance) ||
          toText(item?.title?.value) ||
          toText(item?.title) ||
          toText(item?.message);
        if (template_type === TEMPLATE_TYPES.QUICK_REPLIES) {
          if (item?.renderMsg) {
            message = item?.renderMsg;
          }

          if (item?.payload !== undefined && item?.payload !== null) {
            message =
              typeof item.payload === 'string'
                ? item.payload
                : (item.payload?.name ?? message);
          }
        }

        let data_type = '';
        let data: any;
        let pArray =
          item?.payload && typeof item?.payload === 'string'
            ? item?.payload?.split(':')
            : undefined;
        if (pArray?.length === 2) {
          data_type = pArray[0].trim();
        } else {
        }
        if (template_type === TEMPLATE_TYPES.MULTI_SELECT_TEMPLATE) {
          message = item?.message;
        }

        // Send only a single value as the message body (not the clicked object):
        // string payload -> value -> displayed message/title.
        if (typeof item?.payload === 'string' && item.payload.trim()) {
          data = item.payload.trim();
        } else if (
          item?.value !== undefined &&
          item?.value !== null &&
          typeof item.value !== 'object' &&
          String(item.value).trim()
        ) {
          data = String(item.value).trim();
        } else {
          data = message;
        }

        this.onSend({message: {text: message}, data, data_type});
        break;
      case 'web_url':
      case 'url': {
        const targetUrl =
          item?.url ||
          item?.link ||
          item?.redirectUrl?.mob ||
          item?.redirectUrl?.dweb ||
          item?.value ||
          '';
        if (targetUrl && typeof targetUrl === 'string') {
          handleExternalLinkPress(targetUrl, {
            ...item,
            template_type,
            source: 'template_button',
          });
        }
        break;
      }
      case 'action':
        break;

      case 'bot_msz':
        if (item?.message && item?.payload) {
          this.onSend({
            message: {text: item?.message},
            data: item?.payload,
            data_type: type,
          });
        }
        break;
      default:
        if (typeof item === 'string') {
          if (template_type == TEMPLATE_TYPES.IMAGE_MESSAGE) {
            handleExternalLinkPress(item, {
              template_type,
              source: 'image_message',
            });
          } else {
            this.onSend({message: {text: item}});
          }
        }
    }
  });

  private onListItemClick = guard('A button action', (
    template_type?: string,
    item?: any,
    isFromViewMore?: boolean,
    theme?: IThemeType,
  ) => {
    // If it's an internal navigation or claim more details click, trigger minimize state
    // so that if the host app navigates away inside onListItemClick, the session is preserved
    if (
      template_type === TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE ||
      template_type === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE
    ) {
      this.minimizeChat();
    }

    if (this.props.onListItemClick) {
      let onClick = this.props.onListItemClick(
        template_type,
        item,
        isFromViewMore,
        theme,
      );

      if (KORA_ITEM_CLICK !== onClick) {
        return;
      }
    }
    switch (template_type) {
      case TEMPLATE_TYPES.BUTTON:
      case TEMPLATE_TYPES.CARD_TEMPLATE:
      case TEMPLATE_TYPES.TABLE_LIST_TEMPLATE:
      case TEMPLATE_TYPES.ADVANCED_MULTI_SELECT_TEMPLATE:
      case TEMPLATE_TYPES.MULTI_SELECT_TEMPLATE:
      case TEMPLATE_TYPES.RADIO_OPTION_TEMPLATE:
      case TEMPLATE_TYPES.DROPDOWN_TEMPLATE:
      case TEMPLATE_TYPES.FEEDBACK_TEMPLATE:
      case TEMPLATE_TYPES.FORM_TEMPLATE:
      case TEMPLATE_TYPES.CLOCK_TEMPLATE:
      case TEMPLATE_TYPES.OTP_TEMPLATE:
      case TEMPLATE_TYPES.RESET_PIN_TEMPLATE:
      case TEMPLATE_TYPES.LISTWIDGET_TEMPLATE:
      case TEMPLATE_TYPES.IMAGE_MESSAGE:
      case TEMPLATE_TYPES.DIGITALFORM_TEMPLATE:
        if (!isFromViewMore) {
          this.computePostBack(item, template_type);
        }

        break;
      case TEMPLATE_TYPES.FEEDBACK_SURVEY_TEMPLATE:
        if (!isFromViewMore && !this.isSendBlocked()) {
          // Sent silently (like 'initSurveyFlow'); not shown in the chat.
          const botClient = KoreBotClient.getInstance() as ExtendedKoreBotClient;
          try {
            botClient?.sendMessage?.(item?.payload || 'skip');
          } catch (error) {
            console.warn('Unable to send the survey skip message:', error);
          }
        }

        break;
      case TEMPLATE_TYPES.PDF_DOWNLOAD_TEMPLATE:
        if (!isFromViewMore) {
          const title = toText(item?.title);
          const msgToSend =
            typeof item?.payload === 'string' && item.payload.trim().length > 0
              ? item.payload.trim()
              : `DD_Download, ${title}`;
          this.onSend({
            message: {text: msgToSend},
            data: msgToSend,
            data_type: 'postback',
            isDisplayUserMessage: false,
          });
        }

        break;
      case TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS:
        if (!isFromViewMore) {
          const rawClaimNumber =
            typeof item === 'string'
              ? item
              : item?.claimNumber || item?.payload || '';
          const cleanClaimNumber = String(rawClaimNumber)
            .replace(/^More details for\s*/i, '')
            .replace(/^#/, '')
            .trim();
          const msgToSend = `More details for ${cleanClaimNumber}`;
          if (cleanClaimNumber) {
            this.onSend({
              message: {text: msgToSend},
              data: msgToSend,
              isDisplayUserMessage: true,
            });
          }
        }

        break;
      case TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE:
      case TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE:
        if (!isFromViewMore) {
          this.handleInternalAppNavigation(item, template_type);
        }

        break;
      case TEMPLATE_TYPES.ADVANCED_LIST_TEMPLATE:
        if (!isFromViewMore) {
          this.computePostBack(item, template_type);
        } else {
        }

        break;
      case TEMPLATE_TYPES.LIST_VIEW_TEMPLATE:
        if (!isFromViewMore) {
          this.computePostBack(item, template_type);
        } else if (isFromViewMore) {
          Keyboard.dismiss();

          const dataPayload = [
            {
              title: 'Tab1',
              list: item?.Tab1,
              isChecked: true,
            },
            {
              title: 'Tab2',
              list: item?.Tab2,
              isChecked: false,
            },
          ];

          this.setState(
            {
              currentTemplate: TEMPLATE_TYPES.LIST_VIEW_TEMPLATE,
              currentTemplateData: dataPayload,
              currentTemplateHeading: item?.heading,
              showSeeMoreModal: true,
            },
          );
        }

        break;
        
      case TEMPLATE_TYPES.ARTICLE_TEMPLATE:
        this.setState(
            {
              currentTemplate: template_type,
              currentTemplateData: item,
              themeData: theme,
              showSeeMoreModal: true,
            },
          );

        break;
      case TEMPLATE_TYPES.LIST_TEMPLATE:
      case TEMPLATE_TYPES.CAROUSEL_TEMPLATE:
        this.computePostBack(item, template_type);
        break;
      case TEMPLATE_TYPES.TABLE_TEMPLATE:
        let viewMoreObj = {
          template_type,
          payload: item,
          isFromViewMore,
          theme: theme,
        };
        this.setState({modalVisible: true, viewMoreObj});
        break;
      case TEMPLATE_TYPES.DATE_RANGE_TEMPLATE:
        //{"endDate": "03-30-2024", "startDate": "03-26-2024"}
        if (item?.startDate && item?.endDate) {
          let textItem = this.getDateRangeText(item);
          if (textItem) {
            this.computePostBack(textItem, template_type);
          }
        }
        break;
      case TEMPLATE_TYPES.DATE_TEMPLATE:
        // {"currentDate": "03-22-2024"}
        if (item?.currentDate) {
          this.computePostBack(item?.currentDate, template_type);
        }
        break;
    }
  });

  private getDateRangeText(item: any) {
    if (!item?.startDate || !item?.endDate) {
      return undefined;
    }
    //let dateFormat = 'MMMM Do, YYYY';
    try {
      return item.startDate + ' to ' + item.endDate;
    } catch (error) {
    }

    return undefined;
  }

  private resetInputToolbar = () => {
    if (this.textInput) {
      this.textInput.clear?.();
      this.textInput.blur?.();
    }
    this.notifyInputTextReset();
    this.setState({
      text: '',
    });
  };

  private onInputSizeChanged = (_size: {height: number; width: number}) => {
    if (this.state.composerHeight !== _size.height) {
      if (
        Platform.OS === 'android' &&
        UIManager.setLayoutAnimationEnabledExperimental
      ) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation.configureNext({
        duration: 150,
        update: {
          type: LayoutAnimation.Types.easeInEaseOut,
        },
      });
      this.setState({composerHeight: _size.height});

      if (this._messageContainerRef && this._messageContainerRef.current) {
        setTimeout(() => {
          this.keepScrollPosition();
        }, 50);
      }
    }
  };

  private onInputTextChanged = guard('Typing', (text: string) => {

    if (isAgentConnect == true){
      if (text.length == 0){
        KoreBotClient.getInstance()?.sendEvent('stop_typing',false);
      }else{
        KoreBotClient.getInstance()?.sendEvent('typing',false);
      }
    }

    if (this.getIsTypingDisabled()) {
      return;
    }
    if (this.props.onInputTextChanged) {
      this.props.onInputTextChanged(text);
    }
    if (this.props.renderSuggestionsView) {
      this.props.renderSuggestionsView(text);
    }
    if (this.props.text === null || this.props.text === undefined) {
      this.setState({text});
    }
  });

  private notifyInputTextReset = () => {
    if (this.props.onInputTextChanged) {
      this.props.onInputTextChanged('');
    }
  };

  private onInitialLayoutViewLayout = (e: {
    nativeEvent: {layout: {height: number}};
  }) => {
    const {layout} = e.nativeEvent;
    if (layout.height <= 0) {
      return;
    }
    this.initialContainerHeight = Math.max(
      this.initialContainerHeight || 0,
      layout.height,
    );
    this.currentContainerHeight = layout.height;
    this.notifyInputTextReset();
    const initialText = this.props.initialText || '';
    this.setState({
      isInitialized: true,
      text: this.getTextFromProp(initialText),
    });
  };

  private adjustAndroidKeyboardPadding = (
    keyboardHeight: number,
    currentHeight: number,
  ) => {
    if (
      Platform.OS !== 'android' ||
      this.props.isKeyboardInternallyHandled === false
    ) {
      return;
    }
    if (!keyboardHeight) {
      if (this.state.androidKeyboardPadding !== 0) {
        this.setState({androidKeyboardPadding: 0});
      }
      return;
    }

    const windowHeight = Dimensions.get('window').height;
    const initialH =
      this.initialContainerHeight && this.initialContainerHeight > 0
        ? this.initialContainerHeight
        : windowHeight;
    const currH = currentHeight || initialH;
    const amountAlreadyShrunk = Math.max(0, initialH - currH);
    const bottomOffset = this.props.bottomOffset || 0;

    // If native OS window already shrunk (e.g. legacy adjustResize on older Android 10-13),
    // amountAlreadyShrunk will match keyboardHeight (within a ~15dp threshold).
    // In that case, neededPadding is 0 to avoid double padding.
    // On modern Android (Android 14, 15, 16, 17 on Google Pixel / Samsung S24-S26 / OnePlus),
    // React Native's keyboard height payload subtracts system navigation bar insets.
    // Adding currentBottomInset ensures the input box and disclaimer text rise completely
    // above tall keyboards (e.g. Samsung Keyboard number row and toolbar) without bottom clipping.
    let neededPadding = 0;
    if (amountAlreadyShrunk >= keyboardHeight - 15) {
      neededPadding = 0;
    } else {
      neededPadding = Math.max(
        0,
        Math.round(
          keyboardHeight +
            (this.currentBottomInset || 0) +
            4 -
            amountAlreadyShrunk -
            bottomOffset,
        ),
      );
    }

    if (this.state.androidKeyboardPadding !== neededPadding) {
      if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation.configureNext({
        duration: 200,
        update: {type: LayoutAnimation.Types.easeInEaseOut},
      });
      this.setState({androidKeyboardPadding: neededPadding}, () => {
        setTimeout(() => this.keepScrollPosition(), 100);
      });
    }
  };

  private onMainViewLayout = (e: {
    nativeEvent: {layout: {height: number}};
  }) => {
    const height = e?.nativeEvent?.layout?.height;
    if (height && height > 0) {
      this.currentContainerHeight = height;
      if (!this.isKeyboardVisible) {
        this.initialContainerHeight = Math.max(
          this.initialContainerHeight || 0,
          height,
        );
      } else if (Platform.OS === 'android') {
        this.adjustAndroidKeyboardPadding(this.currentKeyboardHeight, height);
      }
    }
    if (this.getIsFirstLayout() === true) {
      this.setIsFirstLayout(false);
    }
  };

  private isMediaAddedToSend = (): boolean => {
    let list = this.state?.mediaPayload?.filter((media: any) => media?.status);
    return list?.length > 0 || false;
  };
  
  private onSpeakerClicked = (_isSpeech: boolean) => {
    this.setState(
      {
        isTTSenable: _isSpeech,
      },
      () => {
        if (this.state.isTTSenable) {
          // User enabled TTS - create LazyTTS instance on demand
          this.initializeTTS();
        } else {
          // User disabled TTS - cleanup and destroy instance
          this.cleanupTTS();
        }
      },
    );
  };

  private onInputFocus = (e: any) => {
    if (this.props.textInputProps?.onFocus) {
      this.props.textInputProps.onFocus(e);
    }
    if (
      Platform.OS === 'android' &&
      this.props.isKeyboardInternallyHandled !== false
    ) {
      this.isKeyboardVisible = true;
      const kbHeight =
        this.currentKeyboardHeight > 0
          ? this.currentKeyboardHeight
          : this.lastAndroidKeyboardHeight ||
            Math.round(Dimensions.get('window').height * 0.36);
      this.adjustAndroidKeyboardPadding(kbHeight, this.currentContainerHeight);
      setTimeout(() => this.keepScrollPosition(), 120);
    }
  };

  private onInputBlur = (e: any) => {
    if (this.props.textInputProps?.onBlur) {
      this.props.textInputProps.onBlur(e);
    }
  };

  private renderInputToolbar = (): ReactNode => {
    if (this.state.showStartNewChat) {
      return (
        <StartNewChatFooter
          theme={this.state.activetheme}
          disabled={this.state.isRestartingChat}
          onPress={this.startNewChat}
        />
      );
    }
    if (this.isSendBlocked()) {
      return (
        <ConnectionStatusBar
          theme={this.state.activetheme}
          isFailed={
            !this.state.isOffline &&
            this.state.connectionStatus === CONNECTION_STATUS.FAILED
          }
          hideSpinner={this.state.isRestartingChat}
          onRetry={this.retryConnection}
        />
      );
    }
    const inputToolbarProps = {
      ...this.props,
      alwaysShowSend:
        this.props.alwaysShowSend !== undefined
          ? this.props.alwaysShowSend
          : true,
      text: this.getTextFromProp(this.state.text),
      composerHeight: Math.max(
        this.props.minComposerHeight || 0,
        this.state.composerHeight,
      ),
      onSend: this.onSendText,
      onInputSizeChanged: this.onInputSizeChanged,
      onTextChanged: this.onInputTextChanged,
      onSpeakerClicked: this.onSpeakerClicked,
      isTTSenable: this.state.isTTSenable,
      textInputProps: {
        ...this.props.textInputProps,
        ref: (textInput: any) => (this.textInput = textInput),
        maxLength: this.props.maxInputLength || MAX_INPUT_TEXT_LENGTH,
        onFocus: this.onInputFocus,
        onBlur: this.onInputBlur,
      },
      quick_replies: this.state.quickReplies,
      renderQuickRepliesView: this.renderQuickRepliesView,
      renderMediaView: this.renderMediaView,
      isMediaAddedToSend: this.isMediaAddedToSend(),
      isMediaLoading: this.state?.mediaPayload.length > 0 || false,

      onSTTValue: (value: any) => {
        this.setState({
          onSTTValue: value,
        });
      },

      onSendSTTClick: (isOnlyClearSTT: boolean) => {
        if (!isOnlyClearSTT) {
          this.onSend({message: {text: this.state.onSTTValue}});
        }

        this.setState({
          onSTTValue: null,
        });
      },

      onAttachedItemClick: () => {
        if (this.state?.mediaPayload.length >= MAX_SOURCE_LIMIT) {
          this.showCustomToast(
            'You can upload only ' +
              MAX_SOURCE_LIMIT +
              (MAX_SOURCE_LIMIT > 1 ? ' files' : ' file'),
          );
          return;
        }
        Keyboard.dismiss();
        this.setState({ showAttachmentModal: true });
      },
      onMenuItemClick: (menuItems: any) => {
        Keyboard.dismiss();
        this.setState({
          menuItems,
        });
      },
    };
    if (this.props.renderInputToolbar) {
      return this.props.renderInputToolbar(inputToolbarProps);
    }
    return <InputToolbar {...inputToolbarProps} />;
  };

  private renderChatFooter = (): ReactNode | null => {
    if (this.props.renderChatFooter) {
      return this.props.renderChatFooter();
    }
    return null;
  };

  private renderLoading = (): ReactNode | null => {
    if (this.props.renderLoading) {
      return this.props.renderLoading();
    }
    return this.renderLoader();
  };

  private renderTypingIndicator = (): ReactNode | null => {
    let isTypingIndicator = this.state.isBotResponseLoading;
    if (this.props.renderTypingIndicator) {
      return this.props.renderTypingIndicator({
        ...this.props,
        isTypingIndicator,
      });
    }
    return <TypingIndicator isTypingIndicator={isTypingIndicator} />;
  };

  renderSTTview(value: any): React.ReactNode {
    if (!value) {
      return <></>;
    }
    return (
      <View style={styles.stt_main}>
        <View>
          <Text numberOfLines={0} style={styles.stt_text}>
            {value}
          </Text>
        </View>
      </View>
    );
  }

  private refreshView = (): void => {
    this.resetInputToolbar();
  };

  private getViewMoreView(): React.ReactNode {
    let viewMoreObj = this.state.viewMoreObj;
    if (!viewMoreObj || !viewMoreObj.payload || !viewMoreObj.template_type) {
      return <></>;
    }

    switch (viewMoreObj.template_type) {
      case TEMPLATE_TYPES.TABLE_TEMPLATE:
        return (
          <TableTemplate
            payload={viewMoreObj.payload}
            isFromViewMore={true}
            theme={viewMoreObj?.theme}
          />
        );
    }

    return <></>;
  }

  private openFullScreenDialog = () => {
    const {modalVisible} = this.state;
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          this.setState({modalVisible: false});
        }}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.m_con2}>
              <TouchableOpacity
                style={styles.close_btn_con}
                onPress={() =>
                  this.setState({modalVisible: false, viewMoreObj: undefined})
                }>
                <Text style={styles.close_btn_txt}>{'X'}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.m_main_con}>{this.getViewMoreView()}</View>
          </View>
        </View>
      </Modal>
    );
  };

  private renderAttachedBottomSheet(): React.ReactNode {
    return (
      <Modal
        visible={this.state.showAttachmentModal || false}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          this.setState({ showAttachmentModal: false });
        }}>
        <View style={{
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}>
          <View style={{ 
            backgroundColor: '#fff',
            padding: 20,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.25,
            shadowRadius: 10,
            elevation: 10,
          }}>
            <View style={{
              width: 40,
              height: 4,
              backgroundColor: '#ccc',
              borderRadius: 2,
              alignSelf: 'center',
              marginBottom: 20,
            }} />
            <TouchableOpacity
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1,
                  }}
                  onPress={() => {
                    this.setState({ showAttachmentModal: false });
                  }}
                >
                  <SvgIcon
                    name={'HeaderClose'}
                    width={normalize(20)}
                    height={normalize(20)}
                    color={'#697586'}
                  />
                </TouchableOpacity>
            {this.renderAssetPopupComponent()}
          </View>
        </View>
      </Modal>
    );
  }

  private renderMenuBottomSheet(): React.ReactNode {
    const shouldShowModal =
      Array.isArray(this.state.menuItems) && this.state.menuItems.length > 0;
  
    return (
      <Modal
        visible={shouldShowModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          this.setState({ menuItems: undefined });
        }}
      >
        {/* Outer area to detect taps */}
        <TouchableWithoutFeedback
          onPress={() => {
            this.setState({ menuItems: undefined });
          }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: 'flex-end',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Prevent tap propagation into this area */}
            <TouchableWithoutFeedback
            onPress={() => {}}
            >
              <View
                style={{
                  minHeight: 300,
                  backgroundColor: '#fff',
                  padding: 20,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: -2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,
                  maxHeight: '75%',
                }}
              >
                {/* Drag handle */}
                <View
                  style={{
                    width: 40,
                    height: 4,
                    backgroundColor: '#ccc',
                    borderRadius: 2,
                    alignSelf: 'center',
                    marginBottom: 20,
                  }}
                />
                {/* Close icon button */}
                <TouchableOpacity
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1,
                  }}
                  onPress={() => {
                    this.setState({ menuItems: undefined });
                  }}
                >
                  <SvgIcon
                    name={'HeaderClose'}
                    width={normalize(20)}
                    height={normalize(20)}
                    color={'#697586'}
                  />
                </TouchableOpacity>
  
                {/* Title */}
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    marginBottom: 20,
                    textAlign: 'left',
                    color: '#333',
                    fontFamily:
                      this.state.themeData?.v3?.body?.font?.family || 'Inter',
                  }}
                >
                  Menu
                </Text>
  
                {/* Content */}
                {this.renderMenuPopupComponent()}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    );
  }

  private renderSeeMorePopupComponent(): any {
    const bubbleTheme = getBubbleTheme(this.state.themeData);
    switch (this.state.currentTemplate) {
      case TEMPLATE_TYPES.LIST_VIEW_TEMPLATE:
        const data = this.state.currentTemplateData;

        const selectedItem = data?.filter((d: any) => d?.isChecked);

        return (
          <View>
            <View>
              {this.state?.currentTemplateHeading && (
                <View style={styles.sub_container_title1}>
                  <Text style={[styles.displayTextHeaderStyle,{fontWeight: 600}]}>
                    {this.state?.currentTemplateHeading}
                  </Text>
                </View>
              )}
              <View style={{flexDirection: 'row'}}>
                {data?.map((tab: any, index: number) => {
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        if (tab?.isChecked) {
                          return;
                        }
                        let dataList = this.state.currentTemplateData.map(
                          (item: any, itemIndex: number) => {
                            if (index === itemIndex) {
                              return {
                                ...item,
                                isChecked: true,
                              };
                            }
                            return {
                              ...item,
                              isChecked: false,
                            };
                          },
                        );

                        this.setState({
                          currentTemplateData: dataList,
                        });
                      }}
                      style={[styles.tab_title_main]}>
                      <Text
                        style={[
                          styles.tab_title,
                          tab?.isChecked
                            ? {
                                backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR,
                                color: Color.white,
                              }
                            : {
                                backgroundColor: Color.white,
                                color: Color.black,
                              },
                        ]}>
                        {tab?.title}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <View style={styles.line} />
            </View>
            <ScrollView horizontal={false} style={styles.scrollView}>
              <View style={styles.sroll_sub}>
                <ListViewTemplate
                  payload={{
                    elements: selectedItem?.[0]?.list,
                    isLastMessage: true,
                    onListItemClick: (
                      template_type?: string,
                      item?: any,
                      isFromViewMore?: boolean,
                      theme?: IThemeType,
                    ) => {
                      this.setState({ showSeeMoreModal: false });
                      this.onListItemClick(
                        template_type,
                        item,
                        isFromViewMore,
                        theme,
                      );
                    },
                  }}
                  theme={this.state.themeData}
                  onBottomSheetClose={{}}
                />
              </View>
            </ScrollView>
          </View>
        );
        break;
      case TEMPLATE_TYPES.ARTICLE_TEMPLATE:
        const payload = this.state.currentTemplateData;
        return (
          <ScrollView horizontal={false} style={[styles.scrollView, {marginBottom: normalize(10)}]}>
              <View style={styles.sroll_sub}>
                <ArticleTemplate payload={payload} theme={this.state.themeData} onListItemClick={this.props.onListItemClick} onBottomSheetClose={{}} />;
            </View>
          </ScrollView>
        );
    }
  }
  private renderSeeMoreBottomSheet(): React.ReactNode {
    return (
      <Modal
        visible={this.state.showSeeMoreModal || false}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          this.setState({ showSeeMoreModal: false });
        }}>
        <View style={{
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}>
          <View style={{ 
            backgroundColor: '#fff',
            padding: 20,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.25,
            shadowRadius: 10,
            elevation: 10,
            maxHeight: '75%',
          }}>
            <View style={{
              width: 40,
              height: 4,
              backgroundColor: '#ccc',
              borderRadius: 2,
              alignSelf: 'center',
              marginBottom: 20,
            }} />
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                width: 30,
                height: 30,
                borderRadius: 15,
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1,
              }}
              onPress={() => {
                this.setState({ showSeeMoreModal: false });
              }}>
              <SvgIcon
                    name={'HeaderClose'}
                    width={normalize(20)}
                    height={normalize(20)}
                    color={'#697586'}
                  />
            </TouchableOpacity>
            {this.renderSeeMorePopupComponent()}
          </View>
        </View>
      </Modal>
    );
  }

  private renderMenuPopupComponent(): any {
    let buttons = this.state.menuItems || [];
    return (
      <View style={[styles.pop_sub]}>
        {buttons.map((btn: any, index: number) => {
          return (
            <TouchableOpacity
              key={index + ''}
              onPress={() => {
                this.setState({ menuItems: undefined });
                setTimeout(() => {
                  this.computePostBack(btn);
                }, 100);
              }}
              style={{padding: 15, backgroundColor: Color.white, borderBottomWidth: 1, borderBottomColor: '#f0f0f0'}}>
              <Text
                style={{
                  fontSize: normalize(16),
                  color: Color.text_color,
                  fontFamily:
                    this.state.themeData?.v3?.body?.font?.family || 'Inter',
                }}>
                {btn.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  private requestCameraPermission = async (): Promise<boolean> => {
    return new Promise((resolve) => {
      const { cameraPermission } = require('../utils/PermissionsUtils');
      cameraPermission((isSuccess: boolean) => {
        resolve(isSuccess);
      });
    });
  };

  private renderAssetPopupComponent(): any {
    return (
      <View style={[styles.pop_sub]}>
        {attach_menu_buttons.map((btn: any, index: number) => {
          return (
            <TouchableOpacity
              key={index + ''}
              onPress={async () => {
                this.setState({ showAttachmentModal: false });

                setTimeout(async () => {
                  switch (btn?.id) {
                    case 1:
                      const hasPermission = await this.requestCameraPermission();
                      if (!hasPermission) {
                        console.error('Camera permission denied');
                        return;
                      }
                      
                      try {
                      this.lazyLaunchCamera(
                        {
                          saveToPhotos: true,
                          mediaType: 'mixed',
                          quality: 0.8,
                          maxWidth: 1920,
                          maxHeight: 1920,
                        },
                        (response: any) => {
                          
                          if (response.didCancel) {
                            return;
                          }
                          
                          if (response.errorMessage) {
                            console.error('Camera error:', response.errorMessage);
                            return;
                          }
                          
                          if (response.errorCode) {
                            console.error('Camera error code:', response.errorCode);
                            return;
                          }

                          const res = response.assets?.[0];
                          if (res) {
                            let fileName = res.fileName;
                            if (res.fileName) {
                              let names = res.fileName.split('.');
                              fileName =
                                'img_' +
                                new Date().getTime() +
                                '.' +
                                names?.[1];
                            }
                            
                            let result = [
                              {
                                fileCopyUri: null,
                                name: fileName,
                                size: res.fileSize,
                                type: res.type,
                                uri: res.uri,
                              },
                            ];
                            
                            this.computeMediaResult(result);
                          } else {
                            console.warn('No camera result received');
                          }
                        },
                      );
                    } catch (error) {
                      console.error('Error launching camera:', error);
                    }
                    break;
                  case 2:
                    this.handleDocumentTypeSelection('images');
                    break;
                  case 3:
                    this.handleDocumentTypeSelection('documents');
                    break;
                    case 4:
                      this.handleDocumentTypeSelection('video');
                      break;
                  }
                }, 150);
              }}
              style={{padding: 15, backgroundColor: Color.white, borderBottomWidth: 1, borderBottomColor: '#f0f0f0'}}>
              <Text
                style={{
                  fontSize: normalize(16),
                  color: Color.text_color,
                  fontFamily:
                    this.state.themeData?.v3?.body?.font?.family || 'Inter',
                }}>
                {btn?.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }
  private onAttachItemClick(types: any) {
    if (isIOS) {
      documentPickIOSPermission((isSuccess: any) => {
        this.pickDocument(types);
      });
    } else {
      documentPickPermission((isSuccess: any) => {
        this.pickDocument(types);
      });
    }
  }

  private pickDocument = async (types: any) => {
    try {
      const DocumentPicker = await this.lazyDocumentPicker();
      if (!DocumentPicker) {
        console.warn('DocumentPicker not available');
        return;
      }
      
      const result = await DocumentPicker.pick({
        allowMultiSelection: MAX_SOURCE_LIMIT > 1,
        type: types,
      });
      this.computeMediaResult(result);
    } catch (err) {}
  };

  private getBeforeLoadingList(files: any) {
    return files.map((file: any) => {
      let itemId = getItemId();
      return {
        ...file,
        id: itemId,
        fileName: file?.name,
        status: false,
      };
    });
  }

  private computeMediaResult = guard('Attaching a file', (result: any) => {
    let totalLength = result?.length || 0;

    if (totalLength <= MAX_SOURCE_LIMIT) {
      let filesLessthan10Mb = result?.filter((item: {size: number}) => {
        let sizeInBytes: number = item?.size || 0;
        const fileSizeInMB = sizeInBytes / (1024 * 1024);
        return fileSizeInMB <= 10;
      });

      let filesGreaterthan10Mb = result?.filter((item: {size: number}) => {
        let sizeInBytes: number = item?.size || 1;
        const fileSizeInMB = sizeInBytes / (1024 * 1024);
        return fileSizeInMB > 10;
      });

      if (filesGreaterthan10Mb?.length > 0) {
        let msg = '';
        if (filesGreaterthan10Mb?.length === 1) {
          const name = filesGreaterthan10Mb.map(
            (file: {name: any}) => file?.name,
          );
          msg = "Couldn't attach " + name + ' - Size limit is 10 mb per file';
        } else {
          msg = "Couldn't attach few files Size limit is 10 mb per file";
        }
        this.showCustomToast(msg);
        return;
      }

      if (filesLessthan10Mb?.length > 0) {
        const beforeList = this.getBeforeLoadingList(filesLessthan10Mb);
        this.setState({
          mediaPayload: beforeList,
        });
        let payload = {
          files: beforeList,
        };

        if (payload?.files?.length > 0) {
          this.fileUploadQueue = new FileUploadQueue(
            (resultMedia: any) => {
              if (resultMedia) {
                let updatesList = this.state.mediaPayload.map((media: any) => {
                  if (media?.id === resultMedia?.id) {
                    return {
                      id: resultMedia?.id,
                      fileId: resultMedia?.fileUrl?.fileId,
                      fileName: resultMedia?.fileName,
                      status: resultMedia?.status,
                      uri: resultMedia?.uri,
                      filesize: resultMedia?.filesize,
                      type: resultMedia?.type,
                      mediaType: this.getFileType(resultMedia?.fileName),
                      isFromLocal: true,
                    };
                  }

                  return media;
                });
                this.setState({
                  mediaPayload: updatesList,
                });
              } else {
                this.showCustomToast('actionUploadFail');
              }
            },
            progressObj => {
              let updatesList = this.state.mediaPayload.map((media: any) => {
                if (media?.id === progressObj?.id) {
                  return {
                    ...media,
                    progress: progressObj.progress,
                    status: false,
                  };
                }
                return media;
              });
              this.setState({
                mediaPayload: updatesList,
              });
            },
          );

          payload?.files.forEach((file: any) => {
            this.fileUploadQueue?.addToQueue(file);
          });
        }
      }
    } else {
      this.showCustomToast(LIMIT_MESSAGE);
    }
  });

  private showCustomToast = (msg: any) => {
    // Toast.showWithGravity(msg, Toast.LONG, Toast.BOTTOM);
    Toast.show({
      type: 'error',
      text1: msg,
      position: 'bottom',
      bottomOffset: 100,
    });
  };

  private onHeaderActionsClick = guard('A header action', (item: any) => {
    switch (item) {
      case HeaderIconsId.BACK:
        this.minimizeChat();
        this.goBack();
        break;

      case HeaderIconsId.MINIMISE:
        this.handleDialogMinimize();
        break;

      case HeaderIconsId.CLOSE:
        Keyboard.dismiss();
        if (isSurveyTriggered) {
          this.closeChatDirectly();
          break;
        }
        this.setState(prevState => ({
          showBackButtonDialog: !prevState.showBackButtonDialog,
        }));
        break;

      case HeaderIconsId.HELP:
        let item = {
          type: 'url',
          url: 'https://kore.ai/',
        };
        this.computePostBack(item);
        break;
      case HeaderIconsId.RECONNECT:
        this.onReconnect();
        break;
      case HeaderIconsId.LIVE_AGENT:
        setTimeout(() => {
          this.onSend({
            message: {text: 'connect to agent'},
          });
        }, 1000);
        break;
    }
  });
  private renderHeader(): React.ReactNode {
    if (this.props.renderChatHeader) {
      return this.props.renderChatHeader();
    }
    let onClick = (item: any) => {
      if (item === HeaderIconsId.BACK || item === HeaderIconsId.MINIMISE) {
        this.minimizeChat();
      }
      if (this.props?.onHeaderActionsClick) {
        this.props?.onHeaderActionsClick?.(item);
      } else {
        this.onHeaderActionsClick(item);
      }
    };

    return (
      <ChatHeader
        onHeaderActionsClick={onClick}
        {...this.props}
      />
    );
  }
  private renderLoader = (): React.ReactNode => {
    if (this.state.showLoader) {
      return (
        <View style={styles.load}>
          <ActivityIndicator
            animating={true}
            style={styles.indicator}
            size={25}
            color={'#517BD2'}
          />
          <View style={styles.indicator_sub}>
            <Text
              style={[
                styles.loader_text,
                {
                  fontFamily:
                    this.state.themeData?.v3?.body?.font?.family || 'Inter',
                },
              ]}>
              {'Please wait'}
            </Text>
          </View>
        </View>
      );
    }
    return <></>;
  };

  private renderWelcomeComponent = () => {
    return (
      <Welcome
        activetheme={this.state.activetheme}
        onStartConversationClick={(postUtterance: any) => {
          this.setState(
            {
              wlcomeModalVisible: false,
            },
            () => {
              if (postUtterance) {
                setTimeout(() => {
                  this.onSend({
                    message: {text: postUtterance},
                  });
                }, 100);
              }
              if (this.props.statusBarColor && isIOS) {
                this.props.statusBarColor(
                  this.state.activetheme?.v3?.header?.bg_color,
                );
              }
            },
          );
        }}
      />
    );
  };

  private renderWelcomeScreenModel = () => {
    return (
      <Modal
        visible={this.state.wlcomeModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          this.setState({
            wlcomeModalVisible: false,
          });
        }}>
        {this.renderWelcomeComponent()}
      </Modal>
    );
  };

  private renderBackButtonDialog = () => {
    if (!this.state.showBackButtonDialog) {
      return null;
    }

    const title =
      this.props.leaveChatTitle ||
      this.getLocalizedString('leave_chat_title') ||
      'Do you really want to leave this chat?';
    const description =
      this.props.leaveChatDescription ||
      this.getLocalizedString('leave_chat_description') ||
      "Chat history isn't saved, but if you would like to download a transcript, select the chat icon in the header before closing.";
    const confirmText =
      this.props.leaveChatConfirmText ||
      this.getLocalizedString('yes_leave_chat') ||
      'Yes, leave chat';
    const cancelText =
      this.props.leaveChatCancelText ||
      this.getLocalizedString('no_stay_in_chat') ||
      'No, stay in chat';

    const buttonTheme = getButtonTheme(this.state.themeData);
    const bodyBtn =
      (this.state.themeData?.v3?.body as any)?.buttons ||
      (this.state.themeData?.v3?.body as any)?.button;
    const brandingBtnBg = buttonTheme?.ACTIVE_BG_COLOR || '#002259';
    const brandingBtnText = buttonTheme?.ACTIVE_TXT_COLOR || '#FFFFFF';
    const brandingBtnBorder =
      bodyBtn?.border_color || bodyBtn?.borderColor || brandingBtnBg;

    const primaryColor =
      this.props.leaveChatPrimaryColor || brandingBtnBg;
    const primaryBorderColor =
      this.props.leaveChatPrimaryBorderColor || brandingBtnBorder || primaryColor;
    const primaryTextColor =
      this.props.leaveChatPrimaryTextColor || brandingBtnText;

    const secondaryBgColor =
      this.props.leaveChatSecondaryBgColor || '#FFFFFF';
    const secondaryBorderColor =
      this.props.leaveChatSecondaryBorderColor || brandingBtnBorder || primaryColor;
    const secondaryTextColor =
      this.props.leaveChatSecondaryTextColor || secondaryBorderColor;

    const titleColor = this.props.leaveChatTitleColor || '#002259';
    const subtitleColor = this.props.leaveChatSubtitleColor || '#282828';
    const textAlign = this.props.leaveChatTextAlign || 'left';
    const fontFamily =
      this.props.fontFamily ||
      this.state.themeData?.v3?.body?.font?.family ||
      TEMPLATE_STYLE_VALUES.FONT_FAMILY;

    return (
      <View style={styles.leave_modal_container}>
        <View style={styles.leave_modal_card}>
          <Text
            style={[
              styles.leave_modal_title,
              {textAlign, color: titleColor},
              fontFamily ? {fontFamily} : null,
            ]}>
            {title}
          </Text>
          <Text
            style={[
              styles.leave_modal_desc,
              {textAlign, color: subtitleColor},
              fontFamily ? {fontFamily} : null,
            ]}>
            {description}
          </Text>

          <TouchableOpacity
            style={[
              styles.leave_modal_btn_primary,
              {
                backgroundColor: primaryColor,
                borderColor: primaryBorderColor,
                borderWidth: 1.5,
              },
            ]}
            activeOpacity={0.8}
            onPress={this.handleDialogClose}>
            <Text
              style={[
                styles.leave_modal_btn_primary_text,
                {color: primaryTextColor},
                fontFamily ? {fontFamily} : null,
              ]}>
              {confirmText}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.leave_modal_btn_secondary,
              {
                backgroundColor: secondaryBgColor,
                borderColor: secondaryBorderColor,
                borderWidth: 1.5,
              },
            ]}
            activeOpacity={0.8}
            onPress={this.handleDialogCancel}>
            <Text
              style={[
                styles.leave_modal_btn_secondary_text,
                {color: secondaryTextColor},
                fontFamily ? {fontFamily} : null,
              ]}>
              {cancelText}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  private renderSection = (render: () => React.ReactNode) => (
    <SectionErrorBoundary retryKey={this.state} render={render} />
  );

  render() {
    if (this.state.isInitialized === true && this.state.isThemeLoaded) {
      return (
        <SectionErrorBoundary
          retryKey={this.state.themeData}
          render={this.renderChat}
          onError={this.onScreenError}
        />
      );
    }
    return (
      <View style={styles.container} onLayout={this.onInitialLayoutViewLayout}>
        {this.renderLoading()}
        <CustomAlertComponent ref={this.alertRef} />
      </View>
    );
  }

  /**
   * The screen itself failed: show it again in the default colors, or, if it
   * already uses them, let SafeKoreChat restart the chat.
   */
  private onScreenError = (error: any) => {
    if (!this.state.themeData || this.state.themeData === defaultTheme) {
      this.setState(() => {
        throw error;
      });
      return;
    }
    this.setState({themeData: defaultTheme, activetheme: defaultTheme});
  };

  private renderChat = (): React.ReactNode => {
      const {wrapInSafeArea} = this.props;
      const Wrapper = wrapInSafeArea ? SafeAreaView : View;
      const bgColor = this.state.themeData?.v3?.header?.bg_color || '#EAECF0';
      const isWhiteStatus = isWhiteStatusBar(bgColor);
      const isBlackStatus = isBlackStatusBar(bgColor);

      return (
        <SafeAreaInsetsContext.Consumer>
          {insets => {
            const insetsTop =
              insets?.top ?? initialWindowMetrics?.insets?.top ?? 0;
            const rawTopInset = insetsTop;
            const statusBarHeight =
              Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0;
            const screenH = Dimensions.get('screen').height;
            const windowH = Dimensions.get('window').height;
            const potentialNavBar = Math.max(
              0,
              Math.round(screenH - windowH - (statusBarHeight || 0)),
            );
            const rawBottomInset =
              insets?.bottom ??
              initialWindowMetrics?.insets?.bottom ??
              (potentialNavBar > 16 ? potentialNavBar : 0);
            this.currentBottomInset = rawBottomInset;

            let androidTopPadding = 0;
            if (this.props.headerPaddingTop !== undefined) {
              androidTopPadding = this.props.headerPaddingTop;
            } else if (Platform.OS === 'android') {
              if (wrapInSafeArea !== false) {
                // Ensure header is never obscured by the status bar, notch, or camera cutout.
                // 1) If insetsTop is reported (> 0), use the max of insetsTop and statusBarHeight.
                // 2) If insetsTop is 0 (as in client host apps where insets aren't propagated but status bar is translucent),
                //    use statusBarHeight (or standard 36dp notch safe fallback).
                androidTopPadding =
                  insetsTop > 0
                    ? Math.max(insetsTop, statusBarHeight)
                    : (statusBarHeight > 0 ? statusBarHeight : 36);
              }
            }

            // When keyboard is not active, ensure bottom navigation pill / gesture bar is respected
            const defaultBottomPadding =
              this.state.androidKeyboardPadding === 0 &&
              Platform.OS === 'android' &&
              wrapInSafeArea !== false &&
              rawBottomInset > 0
                ? rawBottomInset
                : 0;

            return (
              <ThemeProvider theme={this.state.themeData || null}>
                <SendBlockedContext.Provider value={this.isSendBlocked()}>
                <Wrapper style={[styles.safeArea, {backgroundColor: bgColor}]}>
                  <View
                    style={[
                      styles.container,
                      {
                        flexDirection: 'column',
                        paddingTop: androidTopPadding,
                      },
                    ]}
                    onLayout={this.onMainViewLayout}>
                    {bgColor && !isWhiteStatus ? (
                      <StatusBar
                        barStyle={isBlackStatus ? 'default' : 'dark-content'}
                        backgroundColor={bgColor}
                      />
                    ) : (
                      <StatusBar
                        barStyle="dark-content" // Sets the text/icons to light color
                        backgroundColor={Color.white} // Sets the status bar background color
                      />
                    )}

                    {this.renderSection(() => this.renderHeader())}
                    {Platform.OS === 'ios' ? (
                      this.props.isKeyboardInternallyHandled !== false ? (
                        <KeyboardAvoidingView
                          style={styles.chat_body_container}
                          behavior="padding"
                          keyboardVerticalOffset={
                            (this.props.bottomOffset || 0) + (rawTopInset || 0)
                          }>
                          {this.renderSection(() => this.openFullScreenDialog())}
                          {this.renderSection(() => this.renderMessages())}
                          {this.renderSection(() => this.renderTypingIndicator())}
                          {this.renderSection(() => this.renderSTTview(this.state?.onSTTValue))}

                          {this.renderSection(() => this.renderInputToolbar())}
                          {this.state.activetheme && this.renderLoader()}
                          {this.renderSection(() => this.renderAttachedBottomSheet())}
                          {this.renderSection(() => this.renderMenuBottomSheet())}
                          {this.renderSection(() => this.renderSeeMoreBottomSheet())}
                          {this.renderSection(() => this.renderWelcomeScreenModel())}
                          {this.renderSection(() => this.renderBackButtonDialog())}
                          <CustomAlertComponent ref={this.alertRef} />
                        </KeyboardAvoidingView>
                      ) : (
                        <View style={styles.chat_body_container}>
                          {this.renderSection(() => this.openFullScreenDialog())}
                          {this.renderSection(() => this.renderMessages())}
                          {this.renderSection(() => this.renderTypingIndicator())}
                          {this.renderSection(() => this.renderSTTview(this.state?.onSTTValue))}

                          {this.renderSection(() => this.renderInputToolbar())}
                          {this.state.activetheme && this.renderLoader()}
                          {this.renderSection(() => this.renderAttachedBottomSheet())}
                          {this.renderSection(() => this.renderMenuBottomSheet())}
                          {this.renderSection(() => this.renderSeeMoreBottomSheet())}
                          {this.renderSection(() => this.renderWelcomeScreenModel())}
                          {this.renderSection(() => this.renderBackButtonDialog())}
                          <CustomAlertComponent ref={this.alertRef} />
                        </View>
                      )
                    ) : (
                      <View
                        style={[
                          styles.chat_body_container,
                          {
                            paddingBottom:
                              this.state.androidKeyboardPadding > 0
                                ? this.state.androidKeyboardPadding
                                : defaultBottomPadding,
                          },
                        ]}>
                        {this.renderSection(() => this.openFullScreenDialog())}
                        {this.renderSection(() => this.renderMessages())}
                        {this.renderSection(() => this.renderTypingIndicator())}
                        {this.renderSection(() => this.renderSTTview(this.state?.onSTTValue))}

                        {this.renderSection(() => this.renderInputToolbar())}
                        {this.state.activetheme && this.renderLoader()}
                        {this.renderSection(() => this.renderAttachedBottomSheet())}
                        {this.renderSection(() => this.renderMenuBottomSheet())}
                        {this.renderSection(() => this.renderSeeMoreBottomSheet())}
                        {this.renderSection(() => this.renderWelcomeScreenModel())}
                        {this.renderSection(() => this.renderBackButtonDialog())}
                        <CustomAlertComponent ref={this.alertRef} />
                      </View>
                    )}
                    {/* Covers header + body so the chat can't be closed while reconnecting. */}
                    {this.renderRestartChatLoader()}
                    <ExternalLinkDrawer
                      visible={!!this.state.showLinkDrawer}
                      url={this.state.linkDrawerUrl || ''}
                      bottomInset={rawBottomInset}
                      onContinue={this.continueToLink}
                      onClose={this.closeLinkDrawer}
                    />
                  </View>
                </Wrapper>
                </SendBlockedContext.Provider>
              </ThemeProvider>
            );
          }}
        </SafeAreaInsetsContext.Consumer>
      );
  };

  private onHistoryLoaded = (historyMessages: any[]) => {
    const cleanHistory = (Array.isArray(historyMessages) ? historyMessages : [])
      .filter((msg: any) => {
        if (!msg) {
          return false;
        }
        const tType = getTemplateType(msg?.message);
        return (
          tType !== TEMPLATE_TYPES.PDF_DATA_RESPONSE &&
          !shouldIgnoreChatMessage(msg)
        );
      })
      .reduce<any[]>(
        (acc, msg) => acc.concat(splitBotResponseOnBubbleBreak(msg).reverse()),
        [],
      );
    let newMessages = this.getMessages().concat(cleanHistory);
    newMessages = newMessages.filter(
      (item, index, self) =>
        index === self.findIndex(m => m.timeMillis === item.timeMillis),
    );
    this.setMessages(newMessages);
    // History (e.g. restoring a minimised chat): show the latest message.
    setTimeout(() => this.scrollToBottom(true), 150);
  };

  private loadHistory = async () => {
      const limit = Math.max(20, historyMessages);
      const apiService = new ApiService(this.props.botConfig.botUrl, KoreBotClient.getInstance());
      await apiService.getBotHistory(0, limit, this.props.botConfig, (response: any) => {

        if (response == null || !response?.data?.botHistory) {
          return;
        }
        this.onHistoryLoaded(response.data.botHistory);
      });
  };
}

const styles = StyleSheet.create({
  displayTextHeaderStyle: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontStyle: 'normal',
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    marginBottom: 10,
    textAlign: 'left',
    justifyContent: 'center',
    color: Color.text_color,
    fontWeight: '800',
  },
  sub_container_title1: {
    flexDirection: 'column',
    marginStart: 5,
    marginEnd: 10,
  },
  tab_title_main: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sroll_sub: {
    flex: 1,
  },
  scrollView: {
    backgroundColor: Color.white,
    width: windowWidth,
    marginBottom: normalize(50),
  },
  line: {
    width: windowWidth * 0.90,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Color.black,
    marginBottom: 10,
    marginTop: 10,
  },
  tab_title: {
    padding: 5,
    borderRadius: 5,
    paddingLeft: 10,
    paddingRight: 10,
  },
  loader_text: {
    fontSize: normalize(13),
    marginStart: normalize(5),
    color: Color.text_color,
  },
  indicator_sub: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicator: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  stt_main: {
    backgroundColor: Color.transparent,
    marginBottom: 35,
    marginRight: 10,
  },
  stt_text: {
    backgroundColor: 'rgba(75, 78, 222, 0.05)',
    flexWrap: 'nowrap',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderWidth: 1,
    borderColor: '#4B4EDE',
    margin: StyleSheet.hairlineWidth,
    padding: 10,
    flexShrink: 1,
    flexGrow: 1,
    alignSelf: 'flex-end',
  },
  progress_main: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  close_icon_main: {
    position: 'absolute',
    zIndex: 1,
    backgroundColor: Color.white,
    borderRadius: 200,
    borderWidth: 1,
    borderColor: Color.black,
    right: 0,
    marginEnd: -5,
    padding: 2,
  },
  media_sub1: {marginStart: 20},
  media_main: {
    flexDirection: 'row',
    flex: 1,
    padding: 5,
  },
  menu_item_main: {padding: 10, backgroundColor: Color.white},
  menu_item_text: {fontSize: normalize(16), color: Color.black},
  line1: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Color.gray,
    width: '100%',
    marginBottom: 7,
  },
  container1: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centered: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Example background color
    padding: 20,
    borderRadius: 10,
    left: '50%',
    top: '50%',
    zIndex: -1,
  },
  handle_container: {
    alignItems: 'center',
    height: 26,
    justifyContent: 'center',
  },
  handle: {
    width: 64,
    height: 5.8,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 0.45,
    borderColor: 'black',
    justifyContent: 'center',
  },
  pop_sub: {
    flexDirection: 'column',
    padding: 10,
    marginBottom: 10,
    backgroundColor: Color.white,
    minWidth: normalize(80),
  },
  pop_main: {
    position: 'absolute',
    end: 0,
    justifyContent: 'center',
    paddingLeft: 15,
    paddingTop: 5,
    paddingEnd: 10,
    paddingBottom: 5,
    marginEnd: 5,
    zIndex: 1,
  },
  dropdown_main: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  m_main_con: {
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 20,
  },
  close_btn_txt: {
    color: Color.blue,
    fontSize: normalize(18),
  },
  close_btn_con: {
    backgroundColor: Color.white,
    paddingEnd: 10,
    paddingStart: 10,
    paddingTop: 5,
    paddingBottom: 5,
    borderTopEndRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  m_con2: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    width: '100%',
  },
  image: {
    height: normalize(20),
    width: normalize(30),
    resizeMode: 'stretch',
    margin: 0,
  },
  quick_container: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    padding: 8,
    borderRadius: 4,
    marginStart: 15,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 0.5,
    },
    shadowRadius: 1,
    shadowOpacity: 0.1,
    borderColor: '#BDC1C6', //'#F8F9FA',
    borderWidth: 1,
    backgroundColor: 'white',
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
  },
  quick_container_2: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
    padding: 8,
    borderRadius: 4,
    marginStart: 15,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 0.5,
    },
    shadowRadius: 1,
    shadowOpacity: 0.1,
    borderColor: '#BDC1C6', //'#F8F9FA',
    borderWidth: 1,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    backgroundColor: '#0D6EFD',
  },
  quick_main_container: {
    marginStart: 5,
    marginEnd: 5,
    alignItems: 'flex-start',
    elevation: 2,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'flex-start',
    justifyContent: 'flex-start',
    marginBottom: 5,
    backgroundColor: '#FCFCFC',
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  // Same look as the PDF download loader overlay.
  restartChatOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    elevation: 999,
  },
  load: {
    flexDirection: 'row',
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chat_body_container: {
    flex: 1,
    position: 'relative',
  },
  leave_modal_container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    zIndex: 9999,
    elevation: 20,
  },
  leave_modal_card: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: normalize(24),
    paddingVertical: normalize(16),
    width: '100%',
  },
  leave_modal_title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#002259',
    lineHeight: 28,
    fontStyle: 'normal',
    marginBottom: 16,
    textAlign: 'left',
  },
  leave_modal_desc: {
    fontSize: 14,
    fontWeight: '400',
    color: '#282828',
    lineHeight: 20,
    fontStyle: 'normal',
    marginBottom: 16,
    textAlign: 'left',
  },
  leave_modal_btn_primary: {
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    width: '100%',
  },
  leave_modal_btn_primary_text: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    fontStyle: 'normal',
    lineHeight: 20,
    textAlign: 'center',
  },
  leave_modal_btn_secondary: {
    borderRadius: 24,
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    width: '100%',
  },
  leave_modal_btn_secondary_text: {
    fontSize: 14,
    fontWeight: '700',
    fontStyle: 'normal',
    lineHeight: 20,
    textAlign: 'center',
  },
});

KoreChat.defaultProps = {
  _actionSheetRef: null,
  messagesContainerStyle: null,
  text: null,
  placeholder: DEFAULT_PLACEHOLDER,
  disableComposer: false,
  messageIdGenerator: () => uuid.v4(),
  user: {},
  onSend: undefined,
  locale: null, // Auto-detect device locale
  timeFormat: TIME_FORMAT,
  dateFormat: DATE_FORMAT,
  loadEarlier: false,
  onLoadEarlier: () => {},
  isLoadingEarlier: false,
  renderLoading: null,
  renderLoadEarlier: null,
  renderAvatar: null,
  showUserAvatar: false,
  actionSheet: null,
  onPressAvatar: null,
  onLongPressAvatar: null,
  renderUsernameOnMessage: false,
  renderAvatarOnTop: false,
  onLongPress: null,
  renderMessage: null,
  renderMessageText: null,
  imageProps: {},
  videoProps: {},
  audioProps: {},
  lightboxProps: {},
  textInputProps: {},
  listViewProps: {},
  renderCustomView: null,
  isCustomViewBottom: false,
  renderDay: null,
  renderTime: null,
  renderFooter: null,
  renderChatEmpty: null,
  renderChatFooter: null,
  renderInputToolbar: null,
  renderComposer: null,
  renderActions: null,
  renderSend: null,
  alwaysShowSend: true,
  renderAccessory: null,
  isKeyboardInternallyHandled: true,
  onPressActionButton: null,
  bottomOffset: 0,
  minInputToolbarHeight: 44,
  keyboardShouldPersistTaps: Platform.select({
    ios: 'never',
    android: 'always',
    default: 'never',
  }),
  onInputTextChanged: null,
  maxInputLength: null,
  forceGetKeyboardHeight: false,
  inverted: false,
  extraData: null,
  minComposerHeight: MIN_COMPOSER_HEIGHT,
  maxComposerHeight: MAX_COMPOSER_HEIGHT,
  wrapInSafeArea: true,
  renderSuggestionsView: null,
  renderMediaView: null,
  Suggestions: [],
  renderQuickRepliesView: null,
  onFormAction: null,
  renderTypingIndicator: null,
  renderSpeechToText: null,
  clickSpeechToText: null,
  onDragList: null,
  alignTop: false,
  initialText: undefined,
  onListItemClick: undefined,
  menuItems: [],
};
