import * as React from 'react';
import {Text} from 'react-native';
import {TEMPLATE_TYPES} from '../constants/Constant';
import {IThemeType} from '../theme/IThemeType';
import {SendBlockedContext} from '../chat/ConnectionContext';
import {dropEmptyListItems} from '../utils/dropEmptyListItems';
import AdvancedListTemplate from './AdvancedListTemplate';
import CardTemplate from './CardTemplate';
import CarouselTemplate from './CarouselTemplate';
import DateTemplate from './DateTemplate';
import ErrorTemplate from './ErrorTemplate';
import ImageTemplate from './ImageTemplate';
import ListTemplate from './ListTemplate';
import MiniTableTemplate from './MiniTableTemplate';
import TableTemplate from './TableTemplate';
import BarChartTemplate from './charts/BarChartTemplate';
import LineChartTemplate from './charts/LineChartTemplate';
import PieChartView from './charts/PieChartView';
import StackBarChartTemplate from './charts/StackBarChartTemplate';
import Button from './Button';
import FormButtonTemplate from './FormButtonTemplate';
import MessageText from './MessageText';
import BotText from './BotText';
import TableListTemplate from './TableListTemplate';
import AdvanceMultiSelectTemplate from './AdvanceMultiSelectTemplate';
import MultiSelectTemplate from './MultiSelectTemplate';
import RadioOptionTemplate from './RadioOptionTemplate';
import ListViewTemplate from './ListViewTemplate';
import DropdownTemplate from './DropdownTemplate';
import FeedbackTemplate from './FeedbackTemplate';
import FeedbackSurveyTemplate from './FeedbackSurveyTemplate';
import FormTemplate from './FormTemplate';
import ClockTemplate from './ClockTemplate';
import ListWidgetTemplate from './ListWidgetTemplate';
import AudioTemplate from './AudioTemplate';
import VideoTemplate from './VideoTemplate';
import Attachements from './Attachemnts';
import ArticleTemplate from './ArticleTemplate';
import AnswerTemplate from './AnswerTemplate';
import OTPTemplate from './OTPTemplate';
import ResetPinTemplate from './ResetPinTemplate';
import LinkTemplate from './LinkTemplate';
import DigitalFormTemplate from './DigitalFormTemplate';
import PdfDownloadTemplate from './PdfDownloadTemplate';
import PdfDataResponseTemplate from './PdfDataResponseTemplate';
import InternalAppNavigationTemplate from './InternalAppNavigationTemplate';
import DisplayClaimsTemplate from './DisplayClaimsTemplate';
import ClaimMoreDetailsTemplate from './ClaimMoreDetailsTemplate';
import DisplayReferralsTemplate from './DisplayReferralsTemplate';
import LiveAgentTemplate from './LiveAgentTemplate';
import {
  extractLiveAgentInfo,
  parseInternalAppNavigationText,
} from '../utils/helpers';
export interface BotTemplateProps {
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

export interface BotTemplateState {}

export interface onListItemClickProps {
  templateType: string;
  item?: any;
}

export default class BotTemplate extends React.Component<
  BotTemplateProps,
  BotTemplateState
> {
  static defaultProps: {
    currentMessage: null;
  };

  private renderBubbleViews = (
    templateType?: string,
    payload?: any,
    theme?: IThemeType,
    onListItemClick?: any,
    onSeeMoreClick?: any,
  ) => {
    payload = dropEmptyListItems(payload);
    if (onListItemClick) {
      payload = {
        ...payload,
        onListItemClick: (
          type: any,
          data: any,
          isFromSeeMore: boolean = false,
        ) => {
          if (onSeeMoreClick && isFromSeeMore) {
            onSeeMoreClick(type, data);
          } else if (onListItemClick) {
            onListItemClick(type, data, isFromSeeMore);
          }
        },
      };
    }
    // theme = undefined;
    //console.log('templateType ----->:', templateType);
    // console.log('================ ================ ===============');
    // console.log('templateType ----->:', templateType);
    // console.log('template payload ----->:', JSON.stringify(payload));
    // console.log('================ ================ ===============');
    let resolvedType = (templateType || '').trim();
    if (
      !resolvedType ||
      resolvedType === 'other' ||
      resolvedType === TEMPLATE_TYPES.OTHER ||
      resolvedType === 'template'
    ) {
      let parsedPayload = payload;
      if (typeof payload === 'string') {
        try {
          parsedPayload = JSON.parse(payload);
        } catch (e) {}
      }
      const extracted =
        parsedPayload?.template_type ||
        parsedPayload?.payload?.template_type ||
        parsedPayload?.type ||
        this.props.currentMessage?.message?.[0]?.component?.payload?.template_type ||
        this.props.currentMessage?.message?.[0]?.component?.payload?.payload?.template_type ||
        this.props.currentMessage?.message?.[0]?.component?.template_type ||
        this.props.currentMessage?.message?.[0]?.template_type;

      if (extracted && typeof extracted === 'string') {
        resolvedType = extracted.trim();
      }
    }

    switch (resolvedType) {
      case TEMPLATE_TYPES.TEXT:
        return this.renderMessageText(payload, theme, templateType);
      case TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE:
      case TEMPLATE_TYPES.SYSTEM_TEMPLATE:
      case 'system': {
        const liveAgentInfo = extractLiveAgentInfo(
          this.props.currentMessage || payload,
        );
        if (liveAgentInfo?.senderType === 'user') {
          return this.renderMessageText(payload, theme, templateType);
        }
        return (
          <LiveAgentTemplate
            payload={payload}
            theme={theme}
            currentMessage={this.props.currentMessage}
            onListItemClick={this.props.onListItemClick}
          />
        );
      }
      case TEMPLATE_TYPES.BUTTON:
        return <Button payload={payload} theme={theme} onListItemClick={this.props.onListItemClick}/>;
      case TEMPLATE_TYPES.FORM_BUTTON_TEMPLATE:
        return <FormButtonTemplate payload={payload} theme={theme} messageTextProps={this.props.messageTextProps} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.CARD_TEMPLATE:
        return <CardTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.LIST_TEMPLATE:
        return <ListTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.IMAGE_MESSAGE:
        return <ImageTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.TABLE_TEMPLATE:
        return <TableTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.QUICK_REPLIES:
        return this.renderBotText(payload, templateType, theme);
      case TEMPLATE_TYPES.ERROR_TEMPLATE:
        return <ErrorTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.CAROUSEL_TEMPLATE:
        return <CarouselTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.ADVANCED_LIST_TEMPLATE:
        return <AdvancedListTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.MINI_TABLE_TEMPLATE:
        return <MiniTableTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.BAR_CHART_TEMPLATE:
        if (payload?.stacked) {
          return <StackBarChartTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
        }
        return <BarChartTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.PIE_CHART_TEMPLATE:
        return <PieChartView payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.LINE_CHART_TEMPLATE:
        return <LineChartTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.DATE_TEMPLATE:
        return <DateTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.DATE_RANGE_TEMPLATE:
        return <DateTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.TABLE_LIST_TEMPLATE:
        return <TableListTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.ADVANCED_MULTI_SELECT_TEMPLATE:
        return <AdvanceMultiSelectTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.MULTI_SELECT_TEMPLATE:
        return <MultiSelectTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.RADIO_OPTION_TEMPLATE:
        return <RadioOptionTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.LIST_VIEW_TEMPLATE:
        return <ListViewTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.DROPDOWN_TEMPLATE:
        return <DropdownTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.FEEDBACK_TEMPLATE:
        return (
          <SendBlockedContext.Consumer>
            {isBlocked => (
              <FeedbackTemplate
                payload={payload}
                theme={theme}
                isDisconnected={isBlocked}
                onListItemClick={this.props.onListItemClick}
              />
            )}
          </SendBlockedContext.Consumer>
        );
      case TEMPLATE_TYPES.FEEDBACK_SURVEY_TEMPLATE:
        return (
          <SendBlockedContext.Consumer>
            {isBlocked => (
              <FeedbackSurveyTemplate
                payload={payload}
                theme={theme}
                isDisconnected={isBlocked}
                onListItemClick={this.props.onListItemClick}
              />
            )}
          </SendBlockedContext.Consumer>
        );
      case TEMPLATE_TYPES.FORM_TEMPLATE:
        return <FormTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.CLOCK_TEMPLATE:
        return <ClockTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.LISTWIDGET_TEMPLATE:
        return <ListWidgetTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.AUDIO_MESSAGE:
        return <AudioTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.VIDEO_MESSAGE:
        return <VideoTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE:
        return <Attachements payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.ARTICLE_TEMPLATE:
        return <ArticleTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.ANSWER_TEMPLATE:
        return <AnswerTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.OTP_TEMPLATE:
          return <OTPTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.RESET_PIN_TEMPLATE:
            return <ResetPinTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.LINK_MESSAGE:
              return <LinkTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.DIGITALFORM_TEMPLATE:
          return <DigitalFormTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.PDF_DOWNLOAD_TEMPLATE:
          return <PdfDownloadTemplate payload={payload} theme={theme} onListItemClick={this.props.onListItemClick} />;
      case TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE:
          let navPayload = payload;
          if (!navPayload?.buttons || navPayload.buttons.length === 0) {
            const rawText =
              navPayload?.title ||
              navPayload?.text ||
              navPayload?.heading ||
              (typeof navPayload === 'string' ? navPayload : null);
            if (
              typeof rawText === 'string' &&
              rawText.includes('$navigationStart$') &&
              rawText.includes('$navigationEnd$')
            ) {
              const parsed = parseInternalAppNavigationText(rawText);
              if (parsed) {
                navPayload = { ...navPayload, ...parsed };
              }
            }
          }
          return (
            <InternalAppNavigationTemplate
              payload={{
                ...(typeof navPayload === 'object' ? navPayload : {}),
                onListItemClick: this.props.onListItemClick,
              }}
              theme={theme}
              currentMessage={this.props.currentMessage}
              onListItemClick={this.props.onListItemClick}
            />
          );
      case TEMPLATE_TYPES.PDF_DATA_RESPONSE:
          return (
            <PdfDataResponseTemplate
              payload={payload}
              theme={theme}
              currentMessage={this.props.currentMessage}
              onListItemClick={this.props.onListItemClick}
            />
          );
      case TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS:
          return (
            <DisplayClaimsTemplate
              payload={payload}
              theme={theme}
              currentMessage={this.props.currentMessage}
              onListItemClick={this.props.onListItemClick}
            />
          );
      case TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE:
          return (
            <ClaimMoreDetailsTemplate
              payload={payload}
              theme={theme}
              currentMessage={this.props.currentMessage}
              onListItemClick={this.props.onListItemClick}
            />
          );
      case TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_REFERRALS:
      case TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_AUTHORIZATIONS:
          return (
            <DisplayReferralsTemplate
              payload={payload}
              theme={theme}
              currentMessage={this.props.currentMessage}
              onListItemClick={this.props.onListItemClick}
            />
          );
      case TEMPLATE_TYPES.AGENT_START_TYPING:
      case TEMPLATE_TYPES.AGENT_STOP_TYPING:
          return null;
    }

    if (
      resolvedType === TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS ||
      payload?.template_type === TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS ||
      payload?.payload?.template_type ===
        TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS
    ) {
      return (
        <DisplayClaimsTemplate
          payload={payload}
          theme={theme}
          currentMessage={this.props.currentMessage}
          onListItemClick={this.props.onListItemClick}
        />
      );
    }

    if (
      resolvedType === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE ||
      payload?.template_type === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE ||
      payload?.payload?.template_type ===
        TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE
    ) {
      return (
        <ClaimMoreDetailsTemplate
          payload={payload}
          theme={theme}
          currentMessage={this.props.currentMessage}
          onListItemClick={this.props.onListItemClick}
        />
      );
    }

    return this.renderMessageText(
      {
        text: "I can't help with that. However, I can help you with ID cards and claims. What would you like to do?",
      },
      theme,
      TEMPLATE_TYPES.TEXT,
    );
  };

  private renderMessageText = (
    payload: any,
    theme?: IThemeType,
    template_type?: any,
  ) => {
    if (payload) {
      const text =
        payload?.text ||
        payload?.payload?.text ||
        (typeof payload === 'string' ? payload : null);

      if (
        typeof text === 'string' &&
        text.includes('$navigationStart$') &&
        text.includes('$navigationEnd$')
      ) {
        const parsed = parseInternalAppNavigationText(text);
        if (parsed) {
          const navPayload = {
            ...(typeof payload === 'object' ? payload : {}),
            ...parsed,
            onListItemClick: this.props.onListItemClick,
          };
          return (
            <InternalAppNavigationTemplate
              payload={navPayload}
              theme={theme}
              currentMessage={this.props.currentMessage}
              onListItemClick={this.props.onListItemClick}
            />
          );
        }
      }

      const {...messageTextProps} = this.props;
      if (this.props.renderMessageText) {
        return this.props.renderMessageText(messageTextProps);
      }

      return (
        <MessageText
          {...messageTextProps?.messageTextProps}
          payload={payload}
          containerStyle={this.props.textContainerStyle}
          theme={theme}
          template_type={template_type}
          //position={'left'}
        />
      );
    }
    return null;
  };

  private renderBotText = (
    payload: any,
    template_type?: string,
    theme?: IThemeType,
  ) => {
    let text = null;

    if (payload) {
      text = payload?.text;
      text = text ? text : payload?.payload?.text;
      text = text ? text : payload?.text?.text;
      if (template_type && template_type !== TEMPLATE_TYPES.QUICK_REPLIES) {
        text = text ? text : payload;
      }
    }
    if (text && typeof text === 'object') {
      let newText: {text: any} = text;
      text = newText?.text;
    }

    if (!text) {
      return null;
    }
    if (typeof text !== 'string') {
      return <></>;
    }
    return (
      <BotText
        // {...this.props}
        //template_type={template_type}
        text={text}
        isFilterApply={true}
        theme={theme as IThemeType}
        //isLastMsz={isLastMsz}
      />
    );
  };

  render() {
    return this.renderBubbleViews(
      this.props.templateType,
      this.props.payload,
      this.props.theme,
      this.props.onListItemClick,
      this.props.onSeeMoreClick,
    );
  }
}
