import * as React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import BaseView, {BaseViewProps, BaseViewState} from './BaseView';
import SurveySkipButton, {
  SurveyBubble,
  sendSurveySkip,
} from './SurveySkipButton';
import {getBubbleTheme} from '../theme/themeHelper';

export interface FeedbackSurveyTemplateProps extends BaseViewProps {}

export interface FeedbackSurveyTemplateState extends BaseViewState {
  isSkipClicked: boolean;
}

/**
 * Renders `feedback_template_survey`:
 * {
 *   template_type: 'feedback_template_survey',
 *   text: 'why did you give us that rating?',
 *   skipBtn_text: 'Skip'
 * }
 * The question uses the default bot bubble (90% width); the skip button sits below it,
 * right aligned. Skip is disabled once clicked or when a newer message exists.
 */
export default class FeedbackSurveyTemplate extends BaseView<
  FeedbackSurveyTemplateProps,
  FeedbackSurveyTemplateState
> {
  constructor(props: FeedbackSurveyTemplateProps) {
    super(props);
    this.state = {
      isSkipClicked: props?.payload?.isSkipClicked === true,
    };
  }

  private onSkipPress = (skipText: string) => {
    if (this.state.isSkipClicked || this.isViewDisable()) {
      return;
    }
    this.setState({isSkipClicked: true});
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
    const text = typeof payload?.text === 'string' ? payload.text.trim() : '';
    const skipText =
      typeof payload?.skipBtn_text === 'string'
        ? payload.skipBtn_text.trim()
        : '';

    const theme = this.props?.theme as any;
    const bubbleTheme = getBubbleTheme(theme);
    const isDisabled = this.state.isSkipClicked || this.isViewDisable();

    return (
      <View>
        {!!text && (
          <SurveyBubble theme={theme} isDisabled={isDisabled}>
            <Text
              style={[
                styles.text,
                {
                  color: bubbleTheme.BUBBLE_LEFT_TEXT_COLOR,
                  fontFamily: theme?.v3?.body?.font?.family || 'Inter',
                },
              ]}>
              {text}
            </Text>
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
    fontStyle: 'normal',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
});
