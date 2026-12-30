import * as React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const DEFAULT_BTN_COLOR = '#2574BB';

interface ConnectionStatusBarProps {
  theme?: any;
  /** All automatic attempts failed: offer "Try again" instead of the spinner. */
  isFailed: boolean;
  /** The full-screen loader is already showing: avoid a second spinner. */
  hideSpinner?: boolean;
  onRetry: () => void;
}

/** Shown in place of the input box while the chat has no usable socket. */
const ConnectionStatusBar = ({
  theme,
  isFailed,
  hideSpinner,
  onRetry,
}: ConnectionStatusBarProps) => {
  const fontFamily = theme?.v3?.body?.font?.family || 'Inter';
  const color = theme?.v3?.body?.buttons?.bg_color || DEFAULT_BTN_COLOR;

  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      {!isFailed && !hideSpinner && (
        <ActivityIndicator size="small" color={color} />
      )}
      {isFailed && (
        <Text style={[styles.text, {fontFamily}]}>Unable to connect</Text>
      )}
      {isFailed && (
        <TouchableOpacity
          activeOpacity={0.7}
          accessibilityRole="button"
          onPress={onRetry}
          style={[styles.button, {backgroundColor: color}]}>
          <Text style={[styles.buttonText, {fontFamily}]}>Try again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ConnectionStatusBar;

const styles = StyleSheet.create({
  container: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#EBECF0',
  },
  text: {
    fontSize: 14,
    fontWeight: '400',
    color: '#282828',
  },
  button: {
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#ffffff',
  },
});
