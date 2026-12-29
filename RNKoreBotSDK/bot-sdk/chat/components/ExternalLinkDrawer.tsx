import * as React from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SvgIcon} from '../../utils/SvgIcon';
import {getDisplayDomain, getDisplayUrl} from '../../utils/ExternalLinkHelper';
import {TEMPLATE_STYLE_VALUES} from '../../theme/styles';

interface ExternalLinkDrawerProps {
  visible: boolean;
  url: string;
  bottomInset?: number;
  onContinue: () => void;
  onClose: () => void;
}

// Drawer copy: replace with the final wording when available.
const getTitle = (domain: string) => `Leaving the app to go to ${domain}`;
const getDescription = (displayUrl: string) =>
  `By selecting “Continue”, you acknowledge that you have read and understood the statement below and you wish to visit the ${displayUrl} website.`;
const DISCLAIMER =
  'Your use of the selected site is subject to the Terms of Use and Privacy Policies of the publisher of that site. This app’s Terms of Use and Privacy Policy do not apply at the selected site. Use of any such site, including the information, services, products, materials, and any other resources contained on it, is conducted solely at your own risk.';

const TITLE_COLOR = '#0D4877';
const TEXT_COLOR = '#282828';
const CLOSE_ICON_COLOR = '#666666';
const PRIMARY_COLOR = '#2574BB';

/** Bottom drawer shown before leaving the app for a link flagged with `alert=y`. */
const ExternalLinkDrawer = ({
  visible,
  url,
  bottomInset = 0,
  onContinue,
  onClose,
}: ExternalLinkDrawerProps) => {
  const domain = getDisplayDomain(url);
  const fontFamily = TEMPLATE_STYLE_VALUES.FONT_FAMILY;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.sheet, {paddingBottom: 24 + bottomInset}]}>
          <TouchableOpacity
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close"
            hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
            onPress={onClose}>
            <SvgIcon
              name={'HeaderClose'}
              width={24}
              height={24}
              color={CLOSE_ICON_COLOR}
            />
          </TouchableOpacity>

          <ScrollView style={styles.scroll} bounces={false}>
            <Text
              accessibilityRole="header"
              style={[styles.title, {fontFamily}]}>
              {getTitle(domain)}
            </Text>
            <Text style={[styles.body, {fontFamily}]}>
              {getDescription(getDisplayUrl(url))}
            </Text>
            <Text style={[styles.disclaimer, {fontFamily}]}>
              {DISCLAIMER}
            </Text>
          </ScrollView>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            accessibilityRole="button"
            onPress={onContinue}>
            <Text style={[styles.buttonText, styles.primaryText, {fontFamily}]}>
              {'Continue in browser'}
            </Text>
            <SvgIcon
              name={'Right'}
              width={18}
              height={18}
              color={'#FFFFFF'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            accessibilityRole="button"
            onPress={onClose}>
            <Text
              style={[styles.buttonText, styles.secondaryText, {fontFamily}]}>
              {'Go back'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sheet: {
    maxHeight: '90%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  closeButton: {
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  title: {
    fontStyle: 'normal',
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '700',
    color: TITLE_COLOR,
    marginBottom: 12,
  },
  body: {
    fontStyle: 'normal',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    color: TEXT_COLOR,
    marginBottom: 20,
  },
  disclaimer: {
    fontStyle: 'normal',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    color: TEXT_COLOR,
    marginBottom: 24,
  },
  button: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: PRIMARY_COLOR,
    marginBottom: 16,
  },
  buttonText: {
    fontStyle: 'normal',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    paddingVertical: 10,
  },
  primaryText: {
    color: '#FFFFFF',
    marginRight: 8,
  },
  secondaryText: {
    color: PRIMARY_COLOR,
  },
});

export default ExternalLinkDrawer;
