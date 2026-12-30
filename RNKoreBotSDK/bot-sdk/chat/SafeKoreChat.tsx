import * as React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import KoreChat from './KoreChat';
import {HeaderIconsId} from '../constants/Constant';
import {guard} from '../utils/safeCall';

const MAX_RECOVERIES = 2;
/** Failures further apart than this are counted separately. */
const RECOVERY_RESET_MS = 60000;

interface RecoveryProps {
  chatProps: any;
  chatRef: React.Ref<KoreChat>;
}

interface RecoveryState {
  hasError: boolean;
  recoveries: number;
}

/**
 * Keeps an error in the chat screen from closing the host app. The chat is
 * restarted silently with its messages and connection, in the default colors.
 */
class ChatRecovery extends React.Component<RecoveryProps, RecoveryState> {
  state: RecoveryState = {hasError: false, recoveries: 0};
  private lastErrorAt = 0;

  static getDerivedStateFromError(): Partial<RecoveryState> {
    // Runs before the failed chat unmounts, which would end the session.
    KoreChat.isRecovering = true;
    return {hasError: true};
  }

  componentDidCatch(error: any) {
    console.warn('The chat screen failed:', error?.message || error);
    const now = Date.now();
    const recoveries =
      now - this.lastErrorAt > RECOVERY_RESET_MS ? 0 : this.state.recoveries;
    this.lastErrorAt = now;
    if (recoveries < MAX_RECOVERIES) {
      this.setState({hasError: false, recoveries: recoveries + 1});
    } else {
      KoreChat.endFailedChat();
    }
  }

  private close = guard('Closing the chat', () => {
    const {onClose, navigation, onHeaderActionsClick} = this.props.chatProps;
    if (onClose) {
      onClose();
    } else if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      onHeaderActionsClick?.(HeaderIconsId.CLOSE);
    }
  });

  render() {
    if (this.state.hasError) {
      // Blank screen that can still be closed.
      return (
        <View style={styles.blank}>
          <TouchableOpacity
            onPress={this.close}
            style={styles.close}
            accessibilityRole="button"
            accessibilityLabel="Close">
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>
      );
    }
    const {chatProps, chatRef} = this.props;
    return (
      <KoreChat
        {...chatProps}
        ref={chatRef}
        useDefaultTheme={this.state.recoveries > 0}
      />
    );
  }
}

/** Same callback -> same wrapper, so re-renders don't look like new props. */
const guardedCallbacks = new WeakMap<object, any>();

const guardCallbacks = (props: any) => {
  const result: any = {};
  Object.keys(props).forEach(key => {
    const value = props[key];
    const isCallback =
      typeof value === 'function' &&
      (/^(on|render)[A-Z]/.test(key) || key === 'statusBarColor');
    if (!isCallback) {
      result[key] = value;
      return;
    }
    if (!guardedCallbacks.has(value)) {
      guardedCallbacks.set(value, guard(`Host app callback ${key}`, value));
    }
    result[key] = guardedCallbacks.get(value);
  });
  return result;
};

const SafeKoreChat = Object.assign(
  React.forwardRef<KoreChat, any>((props, ref) => (
    <ChatRecovery chatProps={guardCallbacks(props)} chatRef={ref} />
  )),
  {resetSession: KoreChat.resetSession, append: KoreChat.append},
) as unknown as typeof KoreChat;
// Usable as a type too, e.g. useRef<KoreChat>(null).
type SafeKoreChat = KoreChat;

export default SafeKoreChat;

const styles = StyleSheet.create({
  blank: {flex: 1, backgroundColor: '#FFFFFF'},
  close: {alignSelf: 'flex-end', marginTop: 48, marginRight: 8, padding: 12},
  closeText: {fontSize: 20, color: '#111827'},
});
