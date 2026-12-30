import * as React from 'react';
import BaseView, {BaseViewProps, BaseViewState} from './BaseView';
import {
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Text from '../components/FormattedText';
import Color from '../theme/Color';
import {TEMPLATE_STYLE_VALUES} from '../theme/styles';
import {getBubbleTheme} from '../theme/themeHelper';
import Svg, { Path, Polyline, Rect } from 'react-native-svg';
import SurveySkipButton, {
  SURVEY_DISABLED_BG_COLOR,
  SURVEY_DISABLED_TEXT_COLOR,
  SurveyBubble,
  sendSurveySkip,
} from './SurveySkipButton';
import {CustomRatingBar as RatingBar} from '../components/CustomRatingBar';
import {SvgIcon} from '../utils/SvgIcon';
import {normalize} from '../utils/helpers';

const windowWidth = Dimensions.get('window').width;
let width = windowWidth * 0.8 ;

interface FeedbackProps extends BaseViewProps {
  /** The chat is not connected: grey and not tappable until it is again. */
  isDisconnected?: boolean;
}
interface FeedbackState extends BaseViewState {
  rating?: any;
  selectedThumbIndex?: number;
  /** NPS: a number was chosen or Skip was pressed. */
  isNpsAnswered?: boolean;
  isSkipClicked?: boolean;
  /** NPS: index of the tapped number, -1 if none. */
  selectedNpsIndex?: number;
  /** Measured width of the NPS dashed line. */
  npsLineWidth?: number;
}

const NPS_ARROW_COLOR = '#98A5B5';
const NPS_NEGATIVE_COLOR = '#EE1725';
const NPS_POSITIVE_COLOR = '#00AE42';

const FeedbackTypes = {
  star: 'star',
  CSAT: 'CSAT',
  NPS: 'NPS',
  THUMBS_UP_DOWN: 'ThumbsUpDown',
};
const ThumbsUpDown = [
  {
    icon: 'Like',
    bg: '#E2FBE8',
    color: '#16A34A',
  },
  {
    icon: 'Unlike',
    bg: '#FCF2F2',
    color: '#DC2626',
  },
];

export default class FeedbackTemplate extends BaseView<
  FeedbackProps,
  FeedbackState
> {
  constructor(props: FeedbackProps) {
    super(props);
    this.state = {
      rating: 0,
      selectedThumbIndex: -1,
      isSkipClicked: props?.payload?.isSkipClicked === true,
      selectedNpsIndex:
        typeof props?.payload?.selectedNpsIndex === 'number'
          ? props.payload.selectedNpsIndex
          : -1,
      isNpsAnswered:
        props?.payload?.isNpsAnswered === true ||
        props?.payload?.isSkipClicked === true,
    };
    if (this.props.onBottomSheetClose) {
      width = windowWidth * 0.90;
    }else{
      width = windowWidth * 0.80;
    }
  }

  protected isViewDisable = (): boolean =>
    !!this.props.isDisconnected ||
    (!this.props.onBottomSheetClose && !this.props.payload?.isLastMessage);

  // SVG Star Components
  private renderFullStar = (size: number, color: string) => (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path 
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" 
        fill={color}
      />
    </Svg>
  );

  private renderHalfStar = (size: number, color: string) => (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path 
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" 
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
      <Path 
        d="M12 2v15.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" 
        fill={color}
      />
    </Svg>
  );

  private renderEmptyStar = (size: number, color: string) => (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path 
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" 
        fill="none"
        stroke={color}
        strokeWidth="2"
      />
    </Svg>
  );

  // SVG Emoji Components  
  private renderSadFace = (size: number, color: string) => (
    <Text style={{fontSize: size, color}}>😞</Text>
  );

  private renderNeutralFace = (size: number, color: string) => (
    <Text style={{fontSize: size, color}}>😐</Text>
  );

  private renderHappyFace = (size: number, color: string) => (
    <Text style={{fontSize: size, color}}>😊</Text>
  );

  private renderFeedbackView = (viewType: any) => {
    switch (viewType) {
      case FeedbackTypes.star:
        return this.renderStarViewFeedback();
      case FeedbackTypes.CSAT:
        return this.renderEmojiViewFeedback();
      case FeedbackTypes.THUMBS_UP_DOWN:
        return this.renderThumbsUpDownFeedback();
      case FeedbackTypes.NPS:
        return this.renderNpsFeedback();
      default:
        return this.renderPendingFeedback(viewType);
    }
  };

  private renderPendingFeedback = (viewType: any) => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    
    return (
      <View
        pointerEvents={this.isViewDisable() ? 'none' : 'auto'}
        style={[styles.container, {width: width, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color.black }]}>
        {this.props.payload?.text && (
          <Text style={styles.title}>{this.props.payload?.text}</Text>
        )}
        <View style={{marginTop: 10, marginBottom: 10}}>
          <View>
            <Text>
              {'The feedback template view type "' + viewType + '" is pending'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  private renderEmojiViewFeedback = () => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    
    return (
      <View
        pointerEvents={this.isViewDisable() ? 'none' : 'auto'}
        style={[styles.container, {width: width, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color.black }]}>
        <Text style={styles.title}>{this.props.payload?.text}</Text>
        <View style={{marginTop: 10, marginBottom: 10}}>
          <RatingBar
            initialRating={0}
            itemCount={5}
            itemPadding={4}
            itemBuilder={index => {
              switch (index) {
                case 0:
                  return <Text style={{fontSize: 40}}>😡</Text>;
                case 1:
                  return <Text style={{fontSize: 40}}>😞</Text>;
                case 2:
                  return <Text style={{fontSize: 40}}>😐</Text>;
                case 3:
                  return <Text style={{fontSize: 40}}>😊</Text>;
                case 4:
                  return <Text style={{fontSize: 40}}>😍</Text>;
                default:
                  return <View />;
              }
            }}
            onRatingUpdate={value => {
              // console.log('Rating  --------->:', value);

              let starObjArray = (this.props.payload?.starArrays || []).filter(
                (obj: any) => obj?.starId === value,
              );

              let startObj = starObjArray?.[0] || null;

              if (startObj && startObj?.value) {
                if (this.props.onListItemClick) {
                  setTimeout(() => {
                    this.props.onListItemClick(
                      this.props.payload.template_type,
                      {
                        title: startObj?.value + '',
                        value: startObj?.value,
                        type: 'postback',
                      },
                    );
                  }, 1000);
                }
                if (this.props.onBottomSheetClose){
                  this.props.onBottomSheetClose()
                }
              }
            }}
          />
        </View>
      </View>
    );
  };

  private renderStarViewFeedback = () => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    let paddingHorizontal = this.props.onBottomSheetClose ? normalize(35) : normalize(25)
    return (
      <View
        pointerEvents={this.isViewDisable() ? 'none' : 'auto'}
        style={[styles.container, { width: width, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color.black }]}>
        <Text style={styles.title}>{this.props.payload?.text}</Text>
        <View style={[styles.rating_container, {paddingHorizontal: paddingHorizontal}]}>
          <RatingBar
            initialRating={0}
            direction="horizontal"
            allowHalfRating={false}
            itemCount={5}
            itemPadding={4}
            ratingElement={{
              full: this.renderFullStar(40, '#F59E0B'),
              half: this.renderHalfStar(40, '#F59E0B'),
              empty: this.renderEmptyStar(40, '#a7b0be'),
            }}
            onRatingUpdate={value => {
              // console.log('Rating  --------->:', value);

              let starObjArray = (this.props.payload?.starArrays || []).filter(
                (obj: any) => obj?.starId === value,
              );

              let startObj = starObjArray?.[0] || null;

              if (startObj && startObj?.value) {
                if (this.props.onListItemClick) {
                  setTimeout(() => {
                    this.props.onListItemClick(
                      this.props.payload.template_type,
                      {
                        title: startObj?.value + '',
                        value: startObj?.value,
                        type: 'postback',
                      },
                    );
                  }, 1000);
                }
                if (this.props.onBottomSheetClose){
                  this.props.onBottomSheetClose()
                }
              }
            }}
          />
        </View>
      </View>
    );
  };

  private renderThumbsUpDownFeedback = () => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    
    return (
      <View
        pointerEvents={this.isViewDisable() ? 'none' : 'auto'}
        style={[styles.container, { width: width, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color.black }]}>
        <Text style={[styles.title1, {}]}>{this.props.payload?.text}</Text>
        <View style={styles.thumb_main}>
          {this.props.payload?.thumpsUpDownArrays?.map(
            (item: any, index: number) => {
              const isLiked = this.state.selectedThumbIndex === index;
              return (
                <TouchableOpacity
                  onPress={() => {
                    // Update the selected index state
                    this.setState({ selectedThumbIndex: index });
                    
                    // console.log('item ---->:', item);
                    if (this.props.onListItemClick) {
                      this.props.onListItemClick(
                        this.props.payload.template_type,
                        {
                          title: item?.value + '',
                          type: 'postback',
                          ...item,
                        },
                      );
                    }
                    if (this.props.onBottomSheetClose){
                      this.props.onBottomSheetClose()
                    }
                  }}
                  style={styles.thumb_item_main}>
                  <View
                    style={[
                      styles.thumb_item,
                      {backgroundColor: isLiked ? ThumbsUpDown[index % 2].color : ThumbsUpDown[index % 2].bg},
                    ]}>
                    <SvgIcon
                      name={ThumbsUpDown[index % 2].icon}
                      width={normalize(22)}
                      height={normalize(22)}
                      color={isLiked ? '#ffffff' : ThumbsUpDown[index % 2].color}
                    />
                    <Text
                      style={[
                        styles.thumb_text,
                        {color: isLiked ? '#ffffff' : ThumbsUpDown[index % 2].color},
                      ]}>
                      {item?.reviewText}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            },
          )}
        </View>
      </View>
    );
  };

  // Marks the NPS view answered and persists it on the payload so it stays disabled on re-mount.
  private markNpsAnswered = (extra: Partial<FeedbackState> = {}) => {
    this.setState({isNpsAnswered: true, ...extra});
    if (this.props.payload) {
      this.props.payload.isNpsAnswered = true;
      if (extra.isSkipClicked) {
        this.props.payload.isSkipClicked = true;
      }
      if (typeof extra.selectedNpsIndex === 'number') {
        this.props.payload.selectedNpsIndex = extra.selectedNpsIndex;
      }
    }
  };

  private onNpsNumberPress = (item: any, index: number) => {
    if (this.state.isNpsAnswered || this.isViewDisable()) {
      return;
    }
    this.markNpsAnswered({selectedNpsIndex: index});
    this.props.onListItemClick?.(this.props.payload?.template_type, {
      title: item?.value + '',
      value: item?.value,
      type: 'postback',
    });
    if (this.props.onBottomSheetClose) {
      this.props.onBottomSheetClose();
    }
  };

  private onNpsSkipPress = (skipText: string) => {
    if (this.state.isNpsAnswered || this.isViewDisable()) {
      return;
    }
    this.markNpsAnswered({isSkipClicked: true});
    sendSurveySkip(this.props.onListItemClick, skipText);
  };

  // Chevron with square ends and a sharp point (2pt stroke, 12pt tall).
  private renderNpsChevron = (direction: 'left' | 'right') => (
    <Svg width={7} height={12} viewBox="0 0 7 12">
      <Polyline
        points={direction === 'left' ? '6,1 1.5,6 6,11' : '1,1 5.5,6 1,11'}
        fill="none"
        stroke={NPS_ARROW_COLOR}
        strokeWidth={2}
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </Svg>
  );

  // Square 2x2 dot at each end, 4pt dashes in between; gaps (~5pt) are spread
  // evenly so the line always ends on a dot at both sides.
  private renderNpsDashedLine = () => {
    const w = this.state.npsLineWidth || 0;
    const DOT = 2;
    const DASH = 4;
    const MIN_GAP = 5;
    const y = 6 - DOT / 2;
    const inner = w - DOT * 2;
    const count = inner > MIN_GAP ? Math.max(0, Math.floor((inner - MIN_GAP) / (DASH + MIN_GAP))) : 0;
    const gap = count > 0 ? (inner - count * DASH) / (count + 1) : inner;
    const dashes = [];
    for (let i = 0; i < count; i++) {
      dashes.push(
        <Rect
          key={`dash-${i}`}
          x={DOT + gap + i * (DASH + gap)}
          y={y}
          width={DASH}
          height={DOT}
          fill={NPS_ARROW_COLOR}
        />,
      );
    }
    return (
      <View
        style={styles.nps_arrow_line}
        onLayout={e => {
          const width = Math.floor(e.nativeEvent.layout.width);
          if (width !== this.state.npsLineWidth) {
            this.setState({npsLineWidth: width});
          }
        }}>
        {w > 0 && (
          <Svg width={w} height={12}>
            <Rect x={0} y={y} width={DOT} height={DOT} fill={NPS_ARROW_COLOR} />
            {dashes}
            <Rect x={w - DOT} y={y} width={DOT} height={DOT} fill={NPS_ARROW_COLOR} />
          </Svg>
        )}
      </View>
    );
  };

  // ‹▪ ▬ ▬ ▬ ▬ ▪›
  private renderNpsArrow = () => (
    <View style={styles.nps_arrow}>
      {this.renderNpsChevron('left')}
      {this.renderNpsDashedLine()}
      {this.renderNpsChevron('right')}
    </View>
  );

  private renderNpsFeedback = () => {
    const payload = this.props.payload || {};
    const theme = this.props?.theme as any;
    const bubbleTheme = getBubbleTheme(theme);
    const fontFamily = theme?.v3?.body?.font?.family || 'Inter';
    const numbers: any[] = Array.isArray(payload?.numbersArrays)
      ? payload.numbersArrays
      : [];
    const labelNps = payload?.labelNps;
    const skipText =
      typeof payload?.skipBtn_text === 'string'
        ? payload.skipBtn_text.trim()
        : '';
    const isLocked = this.state.isNpsAnswered || this.isViewDisable();

    return (
      <View>
        <SurveyBubble theme={theme} isDisabled={isLocked}>
            {!!payload?.text && (
              <Text
                style={[
                  styles.nps_text,
                  {color: bubbleTheme.BUBBLE_LEFT_TEXT_COLOR, fontFamily},
                ]}>
                {payload.text}
              </Text>
            )}
            <View style={styles.nps_numbers_row}>
              {numbers.map((item: any, index: number) => {
                const itemColor =
                  item?.color || bubbleTheme.BUBBLE_LEFT_TEXT_COLOR;
                const isSelected = this.state.selectedNpsIndex === index;
                // Selected: filled with its own color. Other locked numbers: default disabled style.
                const boxBg = isSelected
                  ? itemColor
                  : isLocked
                  ? SURVEY_DISABLED_BG_COLOR
                  : '#ffffff';
                const textColor = isSelected
                  ? '#ffffff'
                  : isLocked
                  ? SURVEY_DISABLED_TEXT_COLOR
                  : itemColor;
                return (
                  <TouchableOpacity
                    key={`nps-${item?.numberId ?? index}`}
                    activeOpacity={0.7}
                    disabled={isLocked}
                    accessibilityRole="button"
                    accessibilityLabel={item?.value + ''}
                    accessibilityState={{disabled: isLocked, selected: isSelected}}
                    onPress={() => this.onNpsNumberPress(item, index)}
                    style={[styles.nps_number_box, {backgroundColor: boxBg}]}>
                    <Text
                      style={[
                        styles.nps_number_text,
                        {color: textColor, fontFamily},
                      ]}>
                      {item?.value}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {labelNps?.enable === true && (
              <View style={styles.nps_label_row}>
                <Text
                  style={[styles.nps_label_text, {color: NPS_NEGATIVE_COLOR, fontFamily}]}>
                  {labelNps?.negative}
                </Text>
                {this.renderNpsArrow()}
                <Text
                  style={[styles.nps_label_text, {color: NPS_POSITIVE_COLOR, fontFamily}]}>
                  {labelNps?.positive}
                </Text>
              </View>
            )}
        </SurveyBubble>
        {!!skipText && (
          <SurveySkipButton
            text={skipText}
            theme={theme}
            isDisabled={isLocked}
            onPress={() => this.onNpsSkipPress(skipText)}
          />
        )}
      </View>
    );
  };

  render() {
    let viewType = this.props.payload?.view;
    return (
      <View
        pointerEvents={this.isViewDisable() ? 'none' : 'auto'}
        style={
          // NPS draws its own disabled style.
          this.props.isDisconnected && viewType !== FeedbackTypes.NPS
            ? styles.disconnected
            : undefined
        }>
        {this.renderFeedbackView(viewType)}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  disconnected: {
    opacity: 0.4,
  },
  nps_text: {
    fontStyle: 'normal',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    marginBottom: 24,
  },
  nps_numbers_row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  // Up to 58px wide; shrinks evenly when the row is narrower.
  nps_number_box: {
    flex: 1,
    maxWidth: 58,
    height: 32,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nps_number_text: {
    fontStyle: 'normal',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 18,
  },
  nps_label_row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  nps_label_text: {
    fontStyle: 'normal',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 16,
  },
  nps_arrow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 12,
  },
  nps_arrow_line: {
    flex: 1,
    height: 12,
    marginHorizontal: 2,
  },
  thumb_text: {
    fontSize: normalize(12),
    marginLeft: 2,
    fontFamily: 'inter',
  },
  thumb_item: {
    padding: 10,
    margin: 7,
    flexDirection: 'row',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  thumb_item_main: {
    flexShrink: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb_main: {
    marginTop: 10,
    marginBottom: 10,
    flexDirection: 'row',
  },
  rating_container: {
    flexShrink: 1,
    marginTop: normalize(10), 
    paddingVertical: normalize(10), 
    borderRadius: 6,
    alignSelf: 'center', 
    backgroundColor:'#EEF2F6'
  },
  title: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: Color.text_color,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: '800',
  },
  title1: {
    color: Color.text_color,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: '500',
    fontSize: TEMPLATE_STYLE_VALUES.SUB_TEXT_SIZE,
  },
  container: {
    marginBottom: 10,
    padding: 10,
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
    // borderColor removed - will be applied dynamically
  },
});
