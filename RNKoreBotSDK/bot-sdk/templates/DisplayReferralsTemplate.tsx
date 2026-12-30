import * as React from 'react';
import BaseView, {BaseViewProps, BaseViewState} from './BaseView';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Text from '../components/FormattedText';
import Svg, {Path} from 'react-native-svg';
import {TEMPLATE_TYPES} from '../constants/Constant';
import {IThemeType} from '../theme/IThemeType';
import {TEMPLATE_STYLE_VALUES} from '../theme/styles';
import {getWindowWidth} from '../charts';
import {getBrandingButtonColor} from './DisplayClaimsTemplate';
import {handleExternalLinkPress} from '../utils/ExternalLinkHelper';
import {replaceBreakLineTokens} from '../utils/formButtonParser';

export interface DisplayReferralsItem {
  /** Card title, e.g. "Botox 200 UNIT" or "Referral Details". */
  headerType?: string;
  status?: string;
  detailsStatusLabel?: string;
  detailsStatus?: string;
  /** Link added to the end of the detailsStatus text; ignored without LinkUrl. */
  Linktitle?: string;
  LinkUrl?: string;
  approvedFrom?: string;
  approvedTo?: string;
  /** Letter name -> URL, e.g. {"APPROVAL LETTER": "https://..."}. */
  decisionLetterLinks?: Record<string, string>;
  /** Every other key is a label/value row, shown in payload order. */
  [key: string]: any;
}

export interface DisplayReferralsPayloadData {
  template_type?: string;
  header_msg?: string;
  footer_msg?: string;
  buttons?: DisplayReferralsItem[];
  /** Link line below the cards: "<prefix> <label>". */
  viewDetailPrefixText?: string;
  viewDetailLinkLabel?: string;
  viewDetailLink?: string;
  payload?: any;
  [key: string]: any;
}

export interface DisplayReferralsTemplateProps extends BaseViewProps {
  payload?: DisplayReferralsPayloadData;
  theme?: IThemeType;
  currentMessage?: any;
  onListItemClick?: (type: string, item: any) => void;
  onBottomSheetClose?: any;
}

export interface DisplayReferralsTemplateState extends BaseViewState {}

interface ReferralLink {
  title: string;
  url: string;
}

/** Keys with their own place in the card (or below the cards). */
const NON_ROW_KEYS = [
  'headerType',
  'status',
  'detailsStatusLabel',
  'detailsStatus',
  'Linktitle',
  'LinkUrl',
  'decisionLetterLinks',
  'viewDetailPrefixText',
  'viewDetailLinkLabel',
  'viewDetailLink',
];
/** "authorizationNumber" or "Authorization Number"; with a trailing colon it is a row. */
const HEADER_NUMBER_KEY = /^(authorization|referral) ?number$/i;
const DISABLED_LINK_COLOR = '#7D7D7D';
const EXTERNAL_URL = /^(https?:\/\/|www\.|mailto:|tel:)/i;

const parseIfJson = (value: any): any => {
  if (typeof value !== 'string') {
    return value;
  }
  try {
    return JSON.parse(value);
  } catch (e) {
    return value;
  }
};

const toText = (value: any): string =>
  typeof value === 'string' || typeof value === 'number'
    ? replaceBreakLineTokens(String(value))
        .replace(/<br\s*\/?>/gi, '\n')
        .trim()
    : '';

/** "APPROVAL LETTER" -> "Approval letter" */
const toSentenceCase = (value: string): string => {
  const text = value.trim().toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/** "serviceType" -> "Service Type:"; labels like "Member Name:" stay as sent. */
const toRowLabel = (key: string): string =>
  /^[a-z]+([A-Z][a-z]*)*$/.test(key)
    ? `${key.charAt(0).toUpperCase()}${key
        .slice(1)
        .replace(/([A-Z])/g, ' $1')}:`
    : key;

/** Label/value rows in payload order, without empty values. */
const getRows = (item: DisplayReferralsItem) => {
  const rows: {label: string; value: string}[] = [];
  let hasApprovedRow = false;
  Object.keys(item).forEach(rawKey => {
    const key = rawKey.trim();
    if (key === 'approvedFrom' || key === 'approvedTo') {
      if (!hasApprovedRow) {
        hasApprovedRow = true;
        rows.push({
          label: 'Approved From/To:',
          value: [toText(item.approvedFrom), toText(item.approvedTo)]
            .filter(Boolean)
            .join('–'),
        });
      }
      return;
    }
    // authorizationNumber is shown in the card header and as a row
    if (
      NON_ROW_KEYS.includes(key) ||
      (HEADER_NUMBER_KEY.test(key) && key !== 'authorizationNumber')
    ) {
      return;
    }
    rows.push({label: toRowLabel(key), value: toText(item[rawKey])});
  });
  return rows.filter(row => row.value);
};

const getLink = (source: any): ReferralLink | null => {
  const title = toText(source?.Linktitle);
  const url = toText(source?.LinkUrl);
  return title && url ? {title, url} : null;
};

const LetterIcon = ({color}: {color: string}) => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path
      d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM14 2V8H20M12 11V18M9 15L12 18L15 15"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default class DisplayReferralsTemplate extends BaseView<
  DisplayReferralsTemplateProps,
  DisplayReferralsTemplateState
> {
  private getBadgeColors = (statusText: string) => {
    switch (statusText.toLowerCase()) {
      case 'approved':
      case 'partially approved':
      case 'completed':
        return {bg: '#0D4877', border: '#0D4877', text: '#FFFFFF'};
      case 'denied':
        return {bg: '#FFECEC', border: '#FFECEC', text: '#AD2929'};
      default:
        // Pending, In Progress and anything unknown
        return {bg: '#F4F2F0', border: '#DDD', text: '#282828'};
    }
  };

  /** Full URL -> external link. Page name (e.g. "id-cards") -> in-app navigation. */
  private handleLinkPress = ({title, url}: ReferralLink) => {
    // A newer bot or user message below expires the links.
    if (this.isViewDisable()) {
      return;
    }
    if (EXTERNAL_URL.test(url)) {
      handleExternalLinkPress(url, {title, source: 'display_referrals'});
      return;
    }
    this.props.onListItemClick?.(
      TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE,
      {title, url, navigationUrl: url, payload: url},
    );
  };

  private renderCard = (
    item: DisplayReferralsItem,
    index: number,
    isLast: boolean,
    font: {fontFamily: string} | null,
    textColor: string,
    linkColor: string,
  ) => {
    const title = toText(item.headerType);
    const status = toText(item.status);
    const badge = this.getBadgeColors(status);
    const numberKey = Object.keys(item).find(key =>
      HEADER_NUMBER_KEY.test(key.trim()),
    );
    const rawNumber = numberKey ? toText(item[numberKey]) : '';
    const number = rawNumber ? `#${rawNumber.replace(/^#/, '')}` : '';
    // "Referral Details" / "Authorization Details" cards show the number beside the badge.
    const isNumberBesideBadge = /\bdetails$/i.test(title);

    const rows = getRows(item);
    const detailsLink = getLink(item);
    const detailsStatus = toText(item.detailsStatus);
    const letterLinks = parseIfJson(item.decisionLetterLinks);
    const letters: ReferralLink[] =
      letterLinks && typeof letterLinks === 'object'
        ? Object.keys(letterLinks)
            .map(key => ({
              title: toSentenceCase(key),
              url: toText(letterLinks[key]),
            }))
            .filter(letter => letter.url)
        : [];

    const numberView = number ? (
      <Text style={[styles.number, font]}>{number}</Text>
    ) : null;

    return (
      <View
        key={`referral-card-${index}`}
        style={[styles.card, isLast && styles.lastCard]}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, {color: textColor}, font]}>{title}</Text>
          {isNumberBesideBadge ? null : numberView}
        </View>
        <View style={styles.headerRow}>
          {status ? (
            <View
              style={[
                styles.badge,
                {backgroundColor: badge.bg, borderColor: badge.border},
              ]}>
              <Text style={[styles.badgeText, {color: badge.text}, font]}>
                {status}
              </Text>
            </View>
          ) : (
            <View />
          )}
          {isNumberBesideBadge ? numberView : null}
        </View>

        {rows.length > 0 ? (
          <View style={styles.section}>
            {rows.map(row => (
              <View key={row.label} style={styles.row}>
                <Text style={[styles.rowLabel, font]}>{row.label}</Text>
                <Text style={[styles.rowValue, {color: textColor}, font]}>
                  {row.value}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        {detailsStatus || detailsLink || letters.length > 0 ? (
          <View style={styles.section}>
            {detailsStatus || detailsLink ? (
              <>
                <Text style={[styles.detailsLabel, {color: textColor}, font]}>
                  {toText(item.detailsStatusLabel) || 'Detailed Status'}
                </Text>
                <Text style={[styles.detailsText, {color: textColor}, font]}>
                  {detailsStatus}
                  {detailsStatus && detailsLink ? ' ' : ''}
                  {detailsLink
                    ? this.renderInlineLink(detailsLink, linkColor)
                    : null}
                </Text>
              </>
            ) : null}
            {letters.map(letter => (
              <TouchableOpacity
                key={letter.title}
                activeOpacity={0.7}
                disabled={this.isViewDisable()}
                style={styles.letterButton}
                accessibilityRole="link"
                accessibilityState={{disabled: this.isViewDisable()}}
                accessibilityLabel={letter.title}
                onPress={() => this.handleLinkPress(letter)}>
                <LetterIcon color={linkColor} />
                <Text style={[styles.letterText, {color: linkColor}, font]}>
                  {letter.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}
      </View>
    );
  };

  private renderInlineLink = (link: ReferralLink, linkColor: string) => (
    <Text
      style={[styles.link, {color: linkColor}]}
      accessibilityRole="link"
      accessibilityState={{disabled: this.isViewDisable()}}
      onPress={
        this.isViewDisable() ? undefined : () => this.handleLinkPress(link)
      }>
      {link.title}
    </Text>
  );

  render() {
    const rawPayload = parseIfJson(this.props?.payload);
    const nested = parseIfJson(rawPayload?.payload);
    const payload: DisplayReferralsPayloadData =
      nested && typeof nested === 'object' ? nested : rawPayload;

    const rawButtons = parseIfJson(payload?.buttons);
    const items: DisplayReferralsItem[] = Array.isArray(rawButtons)
      ? rawButtons.filter(item => item && typeof item === 'object')
      : [];
    const headerMsg = toText(payload?.header_msg);
    const footerMsg = toText(payload?.footer_msg);
    // Shown once below the cards, whether sent on the payload or on a card.
    const viewDetail = [payload, ...items].find(
      source =>
        toText(source?.viewDetailLink) && toText(source?.viewDetailLinkLabel),
    );
    const viewDetailPrefix = toText(viewDetail?.viewDetailPrefixText);

    const theme: IThemeType = this.props?.theme || (this.context as IThemeType);
    const fontFamily =
      theme?.v3?.body?.font?.family || TEMPLATE_STYLE_VALUES.FONT_FAMILY;
    const font = fontFamily ? {fontFamily} : null;
    const linkColor = this.isViewDisable()
      ? DISABLED_LINK_COLOR
      : getBrandingButtonColor(theme);
    const botMessage = theme?.v3?.body?.bot_message;
    // Same fallbacks as the claims templates
    const bubbleColor =
      botMessage?.bg_color && botMessage.bg_color !== '#3F51B5'
        ? botMessage.bg_color
        : '#EFF1F5';
    const textColor =
      botMessage?.color && botMessage.color !== '#FFFFFF'
        ? botMessage.color
        : '#282828';

    return (
      <View
        style={[
          styles.container,
          {
            width: Math.min(getWindowWidth() * 0.85, 380),
            backgroundColor: bubbleColor,
          },
        ]}>
        {headerMsg ? (
          <Text
            style={[styles.message, styles.headerMsg, {color: textColor}, font]}>
            {headerMsg}
          </Text>
        ) : null}
        {items.map((item, index) =>
          this.renderCard(
            item,
            index,
            index === items.length - 1,
            font,
            textColor,
            linkColor,
          ),
        )}
        {viewDetail ? (
          <Text
            style={[
              styles.message,
              styles.belowCards,
              {color: textColor},
              font,
            ]}>
            {viewDetailPrefix ? `${viewDetailPrefix} ` : ''}
            {this.renderInlineLink(
              {
                title: toText(viewDetail.viewDetailLinkLabel),
                url: toText(viewDetail.viewDetailLink),
              },
              linkColor,
            )}
          </Text>
        ) : null}
        {footerMsg ? (
          <Text
            style={[
              styles.message,
              styles.belowCards,
              {color: textColor},
              font,
            ]}>
            {footerMsg}
          </Text>
        ) : null}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 2,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
  },
  message: {fontSize: 14, fontWeight: '400', lineHeight: 20},
  headerMsg: {marginBottom: 12},
  belowCards: {marginTop: 12},
  link: {textDecorationLine: 'underline'},
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    marginBottom: 12,
  },
  lastCard: {marginBottom: 0},
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {flex: 1, fontSize: 16, fontWeight: '700', lineHeight: 22},
  number: {fontSize: 12, lineHeight: 16, color: '#666666', marginLeft: 8},
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 9999,
    borderWidth: 1,
  },
  badgeText: {fontSize: 11, fontWeight: '600', lineHeight: 16.5},
  section: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    marginTop: 4,
    paddingTop: 12,
    paddingBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  rowLabel: {
    flexShrink: 0,
    maxWidth: '55%',
    fontSize: 12,
    lineHeight: 18,
    color: '#666666',
    marginRight: 12,
  },
  rowValue: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 18,
    textAlign: 'right',
  },
  detailsLabel: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 18,
    marginBottom: 2,
  },
  detailsText: {fontSize: 12, fontWeight: '400', lineHeight: 18},
  letterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  letterText: {
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 4,
    textDecorationLine: 'underline',
  },
});
