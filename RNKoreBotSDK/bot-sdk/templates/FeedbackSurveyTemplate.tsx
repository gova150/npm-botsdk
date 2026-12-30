import * as React from "react";
import { StyleSheet, View } from "react-native";
import Text from '../components/FormattedText';
import BaseView, { BaseViewProps, BaseViewState } from "./BaseView";
import SurveySkipButton, {
  SurveyBubble,
  sendSurveySkip,
} from "./SurveySkipButton";
import { getBubbleTheme } from "../theme/themeHelper";
import { TEMPLATE_TYPES } from "../constants/Constant";
import SurveyStarRating, { SurveyStar } from "./SurveyStarRating";

export interface FeedbackSurveyTemplateProps extends BaseViewProps {
  /** The chat is not connected: disabled until it is again. */
  isDisconnected?: boolean;
}

export interface FeedbackSurveyTemplateState extends BaseViewState {
  isSkipClicked: boolean;
  selectedStar: number | null;
}

/**
 * Renders `feedback_template_survey`:
 * {
 *   template_type: 'feedback_template_survey',
 *   text: 'why did you give us that rating?',
 *   stars: [{value: 1, title: ''}, ..., {value: 5, title: ''}], // optional
 *   skipBtn_text: 'Skip'
 * }
 * The question uses the default bot bubble (90% width); when `stars` is present the
 * star row renders inside the bubble below the text. The skip button sits below the
 * bubble, right aligned. Stars and Skip are disabled once a star is selected, Skip is
 * clicked, or a newer message exists (selected stars stay gold, the rest turn grey).
 * Selecting a star silently sends its value (e.g. "4").
 */
export default class FeedbackSurveyTemplate extends BaseView<
  FeedbackSurveyTemplateProps,
  FeedbackSurveyTemplateState
> {
  constructor(props: FeedbackSurveyTemplateProps) {
    super(props);
    this.state = {
      isSkipClicked: props?.payload?.isSkipClicked === true,
      selectedStar:
        typeof props?.payload?.selectedStar === "number"
          ? props.payload.selectedStar
          : null,
    };
  }

  private isLocked = () =>
    !!this.props.isDisconnected ||
    this.state.isSkipClicked ||
    this.state.selectedStar != null ||
    this.isViewDisable();

  private onStarPress = (star: SurveyStar) => {
    if (this.isLocked()) {
      return;
    }
    this.setState({ selectedStar: star.value });
    // Persist on the payload so the rating stays when the bubble re-mounts.
    if (this.props.payload) {
      this.props.payload.selectedStar = star.value;
    }
    const value = String(star.value);
    this.props.onListItemClick?.(TEMPLATE_TYPES.FEEDBACK_SURVEY_TEMPLATE, {
      title: value,
      payload: value,
    });
  };

  private onSkipPress = (skipText: string) => {
    if (this.isLocked()) {
      return;
    }
    this.setState({ isSkipClicked: true });
    // Persist on the payload so the button stays disabled when the bubble re-mounts.
    if (this.props.payload) {
      this.props.payload.isSkipClicked = true;
    }
    sendSurveySkip(this.props.onListItemClick, skipText);
  };

  render() {
    const payload = this.props.payload;
    if (!payload) {
      return null;
    }
    const text = typeof payload?.text === "string" ? payload.text.trim() : "";
    const skipText =
      typeof payload?.skipBtn_text === "string"
        ? payload.skipBtn_text.trim()
        : "";

    const theme = this.props?.theme as any;
    const bubbleTheme = getBubbleTheme(theme);
    const isDisabled = this.isLocked();
    const stars: SurveyStar[] = Array.isArray(payload?.stars)
      ? payload.stars.filter(
          (s: any) => s && typeof s.value === "number" && !isNaN(s.value),
        )
      : [];
    const hasStars = stars.length > 0;

    return (
      <View>
        {(!!text || hasStars) && (
          <SurveyBubble theme={theme} isDisabled={isDisabled}>
            {!!text && (
              <Text
                style={[
                  styles.text,
                  {
                    color: bubbleTheme.BUBBLE_LEFT_TEXT_COLOR,
                    fontFamily: theme?.v3?.body?.font?.family || "Inter",
                  },
                ]}
              >
                {text}
              </Text>
            )}
            {hasStars && (
              <SurveyStarRating
                stars={stars}
                selectedValue={this.state.selectedStar}
                isDisabled={isDisabled}
                onSelect={this.onStarPress}
                withTopSpacing={!!text}
              />
            )}
          </SurveyBubble>
        )}
        {!!skipText && (
          <SurveySkipButton
            text={skipText}
            theme={this.props.theme}
            isDisabled={isDisabled}
            onPress={() => this.onSkipPress(skipText)}
          />
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  text: {
    fontStyle: "normal",
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
});
