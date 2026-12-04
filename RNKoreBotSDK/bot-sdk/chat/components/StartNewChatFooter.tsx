import * as React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';

const DEFAULT_BTN_COLOR = '#2574BB';

interface StartNewChatFooterProps {
  theme?: any;
  onPress: () => void;
  disabled?: boolean;
}

/**
 * Footer shown in place of the input box: a "Start a new chat" button
 * with the AI disclaimer underneath (same disclaimer styles as InputToolbar).
 */
const StartNewChatFooter = ({theme, onPress, disabled}: StartNewChatFooterProps) => {
  const fontFamily = theme?.v3?.body?.font?.family || 'Inter';
  const btnColor = theme?.v3?.body?.buttons?.bg_color || DEFAULT_BTN_COLOR;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.7}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel="Start a new chat"
        onPress={onPress}
        style={[styles.button, {backgroundColor: btnColor}]}>
        <Text style={[styles.buttonText, {fontFamily}]}>Start a new chat</Text>
      </TouchableOpacity>
      <Text style={[styles.disclaimerText, {fontFamily}]}>
        AI responses may occasionally be incorrect or outdated.
      </Text>
    </View>
  );
};

export default StartNewChatFooter;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EBECF0',
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 8,
    alignItems: 'center',
  },
  button: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // lineHeight intentionally unset ("normal").
  buttonText: {
    fontStyle: 'normal',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    color: '#ffffff',
  },
  // Same as InputToolbar's disclaimerText (marginTop replaced by the container gap).
  disclaimerText: {
    fontSize: 11,
    fontWeight: '400',
    textAlign: 'center',
    color: '#666666',
  },
});
