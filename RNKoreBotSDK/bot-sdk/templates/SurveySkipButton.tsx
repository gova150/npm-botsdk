import * as React from 'react';
import {Dimensions, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {TEMPLATE_TYPES} from '../constants/Constant';
import {leftBubbleStyles} from '../theme/styles';
import {getBubbleTheme} from '../theme/themeHelper';

const DEFAULT_BTN_COLOR = '#2574BB';
export const SURVEY_DISABLED_BG_COLOR = '#DDDDDD';
export const SURVEY_DISABLED_TEXT_COLOR = '#7D7D7D';
export const SURVEY_SKIP_MESSAGE = 'skip';
/** Grey bubble width for the feedback/survey templates. */
export const SURVEY_BUBBLE_WIDTH = Dimensions.get('window').width * 0.9;

/**
 * Sends the silent survey "skip" message (handled in KoreChat under
 * FEEDBACK_SURVEY_TEMPLATE; not displayed in the chat).
 */
export const sendSurveySkip = (onListItemClick: any, skipText: string) => {
  onListItemClick?.(TEMPLATE_TYPES.FEEDBACK_SURVEY_TEMPLATE, {
    title: skipText,
    payload: SURVEY_SKIP_MESSAGE,
  });
};

interface SurveyBubbleProps {
  theme?: any;
  isDisabled?: boolean;
  children?: React.ReactNode;
}

/** Default bot-response grey bubble at SURVEY_BUBBLE_WIDTH. */
export const SurveyBubble = ({theme, isDisabled, children}: SurveyBubbleProps) => {
  const bubbleTheme = getBubbleTheme(theme);
  return (
    <View
      pointerEvents={isDisabled ? 'none' : 'auto'}
      style={[
        styles.bubble,
        {backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR},
        leftBubbleStyles[
          (theme?.v3?.body?.bubble_style ||
            'balloon') as keyof typeof leftBubbleStyles
        ]?.bubble_style,
      ]}>
      {children}
    </View>
  );
};

interface SurveySkipButtonProps {
  text: string;
  theme?: any;
  /** Clicked, answered, or a newer message exists: grey disabled style, not tappable. */
  isDisabled: boolean;
  onPress: () => void;
}

/** Right-aligned outlined "Skip" button shown under a survey bubble. */
const SurveySkipButton = ({
  text,
  theme,
  isDisabled,
  onPress,
}: SurveySkipButtonProps) => {
  const btnColor = theme?.v3?.body?.buttons?.bg_color || DEFAULT_BTN_COLOR;

  return (
    <View style={styles.skipContainer}>
      <TouchableOpacity
        activeOpacity={0.7}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel={text}
        accessibilityState={{disabled: isDisabled}}
        onPress={onPress}
        style={[
          styles.skipButton,
          {
            borderColor: isDisabled ? SURVEY_DISABLED_BG_COLOR : btnColor,
            backgroundColor: isDisabled
              ? SURVEY_DISABLED_BG_COLOR
              : 'transparent',
          },
        ]}>
        <Text
          style={[
            styles.skipText,
            {
              color: isDisabled ? SURVEY_DISABLED_TEXT_COLOR : btnColor,
              fontFamily: theme?.v3?.body?.font?.family || 'Inter',
            },
          ]}>
          {text}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SurveySkipButton;

const styles = StyleSheet.create({
  bubble: {
    width: SURVEY_BUBBLE_WIDTH,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  skipContainer: {
    alignSelf: 'stretch',
    alignItems: 'flex-end',
    marginTop: 12,
  },
  skipButton: {
    borderWidth: 1.5,
    borderStyle: 'solid',
    borderRadius: 9999,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // lineHeight intentionally unset ("normal").
  skipText: {
    fontStyle: 'normal',
    fontSize: 14,
    fontWeight: '400',
  },
});
