import * as React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import Svg, {Path} from 'react-native-svg';

import BaseView, {BaseViewProps, BaseViewState} from './BaseView';
import Button from './Button';
import MessageText from './MessageText';
import {TEMPLATE_TYPES} from '../constants/Constant';
import {leftBubbleStyles} from '../theme/styles';
import {getBubbleTheme} from '../theme/themeHelper';

interface FormButtonProps extends BaseViewProps {
  messageTextProps?: any;
}

interface FormButtonState extends BaseViewState {
  isExpanded: boolean;
}

/** Text bubble with an optional "Read more" toggle and Button-template buttons. */
export default class FormButtonTemplate extends BaseView<
  FormButtonProps,
  FormButtonState
> {
  constructor(props: FormButtonProps) {
    super(props);
    this.state = {isExpanded: false};
  }

  private toggleExpanded = () => {
    this.setState(prevState => ({isExpanded: !prevState.isExpanded}));
  };

  // One answer per message: a tap disables every button. The flags are kept on
  // the parsed message, so they survive the row being unmounted by the list.
  private onButtonClick = (templateType: string, item: any) => {
    this.props.payload?.buttons?.forEach((button: any) => {
      button.disabled = true;
    });
    this.forceUpdate();
    this.props.onListItemClick?.(templateType, item);
  };

  private renderToggle = (fontFamily: string) => {
    const {isExpanded} = this.state;
    return (
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityState={{expanded: isExpanded}}
        activeOpacity={0.7}
        hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
        style={styles.toggle}
        onPress={this.toggleExpanded}>
        <Svg width={12} height={12} viewBox="0 0 12 12" fill="none">
          <Path
            d={isExpanded ? 'M1.5 8.25L6 3.75L10.5 8.25' : 'M1.5 3.75L6 8.25L10.5 3.75'}
            stroke="#333333"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
        <Text style={[styles.toggleText, {fontFamily}]}>
          {isExpanded ? 'Collapse' : 'Read more'}
        </Text>
      </TouchableOpacity>
    );
  };

  render() {
    const {payload} = this.props;
    const theme = (this.props.theme || this.context) as any;
    const {text, collapsedText} = payload || {};
    const buttons = payload?.buttons || [];
    const bubbleTheme = getBubbleTheme(theme);
    const fontFamily = theme?.v3?.body?.font?.family || 'Inter';
    // A newer message below expires the options: show them as disabled too.
    const visibleButtons = this.isViewDisable()
      ? buttons.map((button: any) => ({...button, disabled: true}))
      : buttons;

    return (
      <View>
        {text ? (
          <View
            style={[
              styles.bubble,
              {backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR},
              leftBubbleStyles[theme?.v3?.body?.bubble_style || 'balloon']
                ?.bubble_style,
            ]}>
            {/* Default text formatter; the bubble itself is drawn above. */}
            <MessageText
              {...this.props.messageTextProps}
              position="left"
              payload={{
                text:
                  collapsedText && !this.state.isExpanded ? collapsedText : text,
              }}
              containerStyle={styles.textContainer}
              theme={theme}
            />
            {collapsedText ? this.renderToggle(fontFamily) : null}
          </View>
        ) : null}
        {buttons.length > 0 ? (
          <Button
            payload={{
              template_type: TEMPLATE_TYPES.BUTTON,
              buttons: visibleButtons,
              wrapButtons: true,
              isLastMessage: payload.isLastMessage,
            }}
            buttonContainerStyle={styles.buttonItem}
            theme={theme}
            onListItemClick={this.onButtonClick}
          />
        ) : null}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  bubble: {
    alignSelf: 'flex-start',
    marginRight: 30,
    minHeight: 20,
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  textContainer: {
    justifyContent: 'center',
  },
  buttonItem: {
    marginBottom: 8,
    // A label wider than the row wraps inside its button.
    maxWidth: '100%',
    flexShrink: 1,
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  // lineHeight intentionally unset ("normal").
  toggleText: {
    marginLeft: 8,
    color: '#2574BB',
    fontSize: 12,
    fontStyle: 'normal',
    fontWeight: '400',
  },
});
