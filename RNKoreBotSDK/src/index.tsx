// Conditionally initialize react-native-svg to prevent NativeEventEmitter errors
try {
  require('react-native-svg');
} catch (error) {
  console.warn('react-native-svg not available, SVG features will be disabled');
}

export * from '../bot-sdk/constants/Constant';
export * from '../bot-sdk/theme/IThemeType';
export * from '../bot-sdk/templates/BotTemplate';
export * from '../bot-sdk/templates/CustomTemplate';

export {default as BotTemplate} from '../bot-sdk/templates/BotTemplate';
//import BotTemplate from '../bot-sdk/templates/BotTemplate';

import KoreChat from '../bot-sdk/chat/SafeKoreChat';
import { applyKoreBotClientPatches, resetSession } from '../bot-sdk/utils/patchKoreBotClient';

// Public socket/configuration API used by host applications.
applyKoreBotClientPatches();
export { applyKoreBotClientPatches, resetSession };
export {default as KoreBotClient, RTM_EVENT, APP_STATE} from 'rn-kore-bot-socket-lib-v79';
export type {BotConfigModel} from '../bot-sdk/models/BotConfigModel';

export {default as QuickReplies} from '../bot-sdk/templates/QuickReplies';
export {default as PdfDownloadTemplate} from '../bot-sdk/templates/PdfDownloadTemplate';
export {default as InternalAppNavigationTemplate} from '../bot-sdk/templates/InternalAppNavigationTemplate';
export {default as LiveAgentTemplate} from '../bot-sdk/templates/LiveAgentTemplate';
export type {ExternalLinkClickHandler} from '../bot-sdk/utils/ExternalLinkHelper';
export {
  parseInternalAppNavigationText,
  extractLiveAgentInfo,
  sanitizeHtmlToPlainText,
} from '../bot-sdk/utils/helpers';
export type {
  ParsedInternalAppNavigation,
  LiveAgentMessageInfo,
  LiveAgentSender,
  LiveAgentSenderUser,
  LiveAgentDisplayMessage,
} from '../bot-sdk/utils/helpers';
export {
  default as DisplayClaimsTemplate,
  formatCamelCaseToLabel,
  getBrandingButtonColor,
} from '../bot-sdk/templates/DisplayClaimsTemplate';
export {default as ClaimMoreDetailsTemplate} from '../bot-sdk/templates/ClaimMoreDetailsTemplate';
export {default as DisplayReferralsTemplate} from '../bot-sdk/templates/DisplayReferralsTemplate';
export {
  default as PdfDataResponseTemplate,
  downloadPdfDataResponse,
  extractPdfCards,
} from '../bot-sdk/templates/PdfDataResponseTemplate';
export {
  showPdfDownloadLoader,
  hidePdfDownloadLoader,
} from '../bot-sdk/utils/PdfDownloadLoader';

export {default as CustomTemplate} from '../bot-sdk/templates/CustomTemplate';

export {default as InputToolbar} from '../bot-sdk/chat/components/InputToolbar';

export {default as Color} from '../bot-sdk/theme/Color';

export { UUID } from '../bot-sdk/utils/uuid';

// Lazy loading components
export {default as LazyCommunications, useLazyCommunications, FallbackCommunications, FallbackCommunicationsAPI} from '../bot-sdk/components/LazyCommunications';
export {default as LazySound, useLazySound, FallbackSound, FallbackSoundAPI} from '../bot-sdk/components/LazySound';

// Voice Recognition
export {default as CustomVoiceRecognition} from '../bot-sdk/utils/CustomVoiceRecognition';

export default KoreChat;
