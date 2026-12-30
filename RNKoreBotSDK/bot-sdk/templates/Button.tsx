import BaseView, {BaseViewProps, BaseViewState} from './BaseView';

import * as React from 'react';
import {
  FlatList,
  TouchableOpacity,
  View,
  StyleSheet,
} from 'react-native';
import Text from '../components/FormattedText';
import {TEMPLATE_STYLE_VALUES, botStyles} from '../theme/styles';
import Color from '../theme/Color';
import BotText from './BotText';
import {ThemeContext} from '../theme/ThemeContext';
import {BubbleTheme, ButtonTheme} from '../constants/Constant';
import {getBubbleTheme, getButtonTheme} from '../theme/themeHelper';
import { getWindowWidth } from '../charts';

interface ButtonProps extends BaseViewProps {
  buttonContainerStyle?: any;
  buttonTextStyle?: any;
}
interface ButtonState extends BaseViewState {
  disabledIndices: Set<number>;
  clickedIndices: Set<number>;
}

export default class Button extends BaseView<ButtonProps, ButtonState> {
  static contextType = ThemeContext;
  static propTypes: {
    payload: any;
    onListItemClick?: any;
  };

  constructor(props: any) {
    super(props);
    const initialDisabled = new Set<number>();
    const buttons = props?.payload?.buttons || [];
    buttons.forEach((btn: any, idx: number) => {
      if (btn?.disabled || btn?.isDownloaded) {
        initialDisabled.add(idx);
      }
    });
    this.state = {
      disabledIndices: initialDisabled,
      clickedIndices: new Set<number>(),
    };
  }

  // shouldComponentUpdate(nextProps: ButtonProps) {
  //   return (
  //     !!this.props.payload &&
  //     !!nextProps.payload &&
  //     this.props.payload !== nextProps.payload
  //   );
  // }

  private getSingleButtonsViewForFlatList = (item: any, payload: any) => {
    return this.getSingleButtonView(
      item.item,
      item.index,
      item?.btheme,
      item?.bbtheme,
      payload
    );
  };

  private getSingleButtonView = (
    item: any,
    index = 0,
    btheme: ButtonTheme,
    bbtheme: BubbleTheme,
    payload: any
  ) => {
    const isPermanentlyDisabled =
      item?.disabled === true ||
      item?.isDownloaded === true ||
      this.state.disabledIndices?.has(index);
    const isCurrentlyClicked = this.state.clickedIndices?.has(index);
    const isButtonDisabled = isPermanentlyDisabled || isCurrentlyClicked;

    const bodyBtn =
      (this.props?.theme?.v3?.body as any)?.buttons ||
      (this.props?.theme?.v3?.body as any)?.button;
    const bodyBtnBg =
      bodyBtn?.bg_color || bodyBtn?.bgColor || btheme.ACTIVE_BG_COLOR;

    // Outlined pill for every variation: text and border use body.buttons.bg_color.
    let btnBgColor = 'transparent';
    let btnBorderColor = bodyBtnBg || '#1B365D';
    let btnTextColor = bodyBtnBg || '#1B365D';

    if (isButtonDisabled) {
      btnBgColor = '#DDDDDD';
      btnBorderColor = '#DDDDDD';
      btnTextColor = '#7D7D7D';
    }

    return (
      <View
        key={index + ''}
        style={[styles.item_container, this.props.buttonContainerStyle]}>
        <TouchableOpacity
          key={index}
          disabled={isButtonDisabled}
          activeOpacity={0.7}
          style={[
            styles.btn_view,
            {
              width: payload.fullWidth ? getWindowWidth() * 0.75 : undefined,
              backgroundColor: btnBgColor,
              borderColor: btnBorderColor,
            },
          ]}
          onPress={() => {
            if (isButtonDisabled) {
              return;
            }
            this.setState(prevState => {
              const nextClicked = new Set(prevState.clickedIndices);
              nextClicked.add(index);
              const nextDisabled = new Set(prevState.disabledIndices);
              nextDisabled.add(index);
              if (item) {
                item.disabled = true;
              }
              return {
                clickedIndices: nextClicked,
                disabledIndices: nextDisabled,
              };
            });
            if (this.props.onListItemClick) {
              this.props.onListItemClick(
                this.props.payload.template_type,
                item,
              );
            }
          }}>
          <Text
            style={[
              styles.item_text,
              {
                color: btnTextColor,
                fontFamily:
                  this.props?.theme?.v3?.body?.font?.family || 'Inter',
              },
            ]}>
            {item?.title}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  private renderHorizontalButton = ({item, index}: {item: any; index: number}) => {
    const btheme = getButtonTheme(this.props?.theme);
    const bbtheme = getBubbleTheme(this.props?.theme);

    return this.getSingleButtonView(item, index, btheme, bbtheme, this.props.payload);
  };

  private renderButtonsView = (payload: any) => {
    let list = payload.buttons;
    if (!list || list.length === 0) {
      return <></>;
    }
    const btheme = getButtonTheme(this.props?.theme);
    const bbtheme = getBubbleTheme(this.props?.theme);

    if (!payload.stackedButtons && !payload.fullWidth && !payload.wrapButtons) {
      return (
        <FlatList
          pointerEvents={this.isViewDisable() ? 'none' : 'auto'}
          horizontal
          inverted={false}
          contentOffset={{x: 0, y: 0}}
          data={list}
          renderItem={this.renderHorizontalButton}
          keyExtractor={(_item, index) => `button-${index}`}
          showsHorizontalScrollIndicator={false}
          nestedScrollEnabled
          keyboardShouldPersistTaps="always"
          removeClippedSubviews={false}
          style={styles.horizontal_button_list}
          contentContainerStyle={styles.horizontal_button_content}
        />
      );
    }

    return (
      <View
        pointerEvents={this.isViewDisable() ? 'none' : 'auto'}
        style={payload.wrapButtons ? styles.wrapped_buttons : styles.stacked_buttons}>
        {list.map((item: any, index: any) => {
          return this.getSingleButtonsViewForFlatList({
            item,
            index,
            btheme,
            bbtheme
          }, payload);
        })}
      </View>
    );
  };

  render() {
    return (
      <View>
        {this.props.payload && (
          <View>
            {this.props.payload?.text && (
              <BotText
                text={this.props.payload?.text?.trim()}
                isFilterApply={true}
                isLastMsz={!this.isViewDisable()}
                theme={this.props.theme}
              />
            )}
            {/* 12px gap above the buttons (BotText already adds a 5px marginBottom). */}
            <View style={{marginTop: this.props.payload?.text ? 7 : 12}}>
              {this.renderButtonsView(this.props.payload)}
            </View>
          </View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  item_container: {
    flexWrap: 'wrap',
    flexShrink: 0,
    marginBottom: 5,
    marginRight: 10,
  },
  mainContainer: {
    backgroundColor: Color.white,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    minWidth: TEMPLATE_STYLE_VALUES.MIN_WIDTH,
    marginRight: TEMPLATE_STYLE_VALUES.TEMPLATE_RIGHT_MARGIN,
    marginLeft: TEMPLATE_STYLE_VALUES.TEMPLATE_LEFT_MARGIN,
  },

  text: {
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    marginStart: 10,
    marginEnd: 10,
    marginTop: 10,
    marginBottom: 10,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
  },

  bottom_btns: {flexDirection: 'row', marginTop: 0},
  wrapped_buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  stacked_buttons: {
    flexDirection: 'column',
  },
  horizontal_button_list: {
    alignSelf: 'stretch',
    flexGrow: 0,
  },
  horizontal_button_content: {
    alignItems: 'flex-start',
    paddingRight: 10,
  },
  btn_view: {
    flexDirection: 'column',
    alignItems: 'center',
    borderRadius: 9999,
    borderWidth: 1.5,
    borderStyle: 'solid',
    paddingVertical: 8,
    paddingHorizontal: 20,
  },

  // lineHeight intentionally unset ("normal").
  item_text: {
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    alignSelf: 'center',
    fontStyle: 'normal',
    fontSize: 14,
    fontWeight: '400',
  },
  main_view_1: {
    padding: 5,
  },
  btn_views_1: {
    flexDirection: 'column',
  },
});
