import {
  DefaultLoader,
  ErrorFallback,
  FallbackCommunications,
  FallbackCommunicationsAPI,
  LazyCommunications_default,
  LazyLoader,
  __esm,
  __export,
  __require,
  __toCommonJS,
  init_esm_shims,
  useLazyCommunications
} from "./chunk-6D5MCQ3X.mjs";

// bot-sdk/constants/Constant.tsx
import { Platform } from "react-native";
var MAX_SOURCE_LIMIT, LIMIT_MESSAGE, MAX_FILE_NAME_LENGTH, FILE_CONTEXT, attach_menu_buttons, CONNECTION_STATE, HeaderIconsId, ChatHeaderType, SHOW_BUTTONS_LIMIT, MAX_INPUT_TEXT_LENGTH, MIN_COMPOSER_HEIGHT, MIN_TOOL_BAR_HEIGHT, MAX_TOOL_BAR_HEIGHT, MIN_HEADER_HEIGHT, BRANDING_RESPONSE_FILE, MAX_COMPOSER_HEIGHT, DEFAULT_PLACEHOLDER, DATE_FORMAT, TIME_FORMAT, BOT_ICON_URL, URL_VERSION, TEMPLATE_TYPES, RENDER_KORA_BUBBLE, KORA_ITEM_CLICK, WelcomeHeaderConstants;
var init_Constant = __esm({
  "bot-sdk/constants/Constant.tsx"() {
    init_esm_shims();
    MAX_SOURCE_LIMIT = 1;
    LIMIT_MESSAGE = "Only " + MAX_SOURCE_LIMIT + " sources are allowed";
    MAX_FILE_NAME_LENGTH = 24;
    FILE_CONTEXT = "workflows";
    attach_menu_buttons = [
      {
        id: 1,
        title: "Take Photo"
      },
      {
        id: 2,
        title: "Upload Photo"
      },
      {
        id: 3,
        title: "Upload File"
      },
      {
        id: 4,
        title: "Upload Video"
      }
    ];
    CONNECTION_STATE = {
      CONNECTING: 0,
      CONNECTED: 1,
      DISCONNECTED: 2
    };
    HeaderIconsId = {
      BACK: "BACK",
      HELP: "HELP",
      LIVE_AGENT: "live_agent",
      MINIMISE: "Minimise",
      CLOSE: "CLOSE",
      THREE_DOTS: "THREE_DOTS",
      RECONNECT: "Reconnect",
      EXPAND: "Expand"
    };
    ChatHeaderType = {
      COMPACT: "compact",
      LARGE: "large",
      MEDIUM: "medium",
      REGULAR: "regular"
    };
    SHOW_BUTTONS_LIMIT = 4;
    MAX_INPUT_TEXT_LENGTH = 256;
    MIN_COMPOSER_HEIGHT = Platform.select({
      ios: 30,
      android: 30
    });
    MIN_TOOL_BAR_HEIGHT = Platform.select({
      ios: 76,
      android: 72
    });
    MAX_TOOL_BAR_HEIGHT = Platform.select({
      ios: 180,
      android: 180
    });
    MIN_HEADER_HEIGHT = Platform.select({
      ios: 55,
      android: 55,
      web: 34
    });
    BRANDING_RESPONSE_FILE = "branding";
    MAX_COMPOSER_HEIGHT = 200;
    DEFAULT_PLACEHOLDER = "Type a message";
    DATE_FORMAT = "ll";
    TIME_FORMAT = "LT, ddd";
    BOT_ICON_URL = "BOT_ICON_URL";
    URL_VERSION = "/1.1";
    TEMPLATE_TYPES = {
      TEXT: "text",
      BUTTON: "button",
      CUSTOM: "custom",
      OTHER: "other",
      AUDIO_MESSAGE: "message",
      VIDEO_MESSAGE: "video_message",
      LINK_MESSAGE: "link",
      IMAGE_MESSAGE: "image",
      CARD_TEMPLATE: "cardTemplate",
      LIST_TEMPLATE: "list",
      IMAGE_TEMPLATE: "image",
      TABLE_TEMPLATE: "table",
      QUICK_REPLIES: "quick_replies",
      HIDDEN_DIALOG: "hidden_dialog",
      ERROR_TEMPLATE: "error",
      CAROUSEL_TEMPLATE: "carousel",
      LIVE_AGENT_TEMPLATE: "live_agent",
      SYSTEM_TEMPLATE: "SYSTEM",
      START_TIMER: "start_timer",
      ADVANCED_LIST_TEMPLATE: "advancedListTemplate",
      MINI_TABLE_TEMPLATE: "mini_table",
      BAR_CHART_TEMPLATE: "barchart",
      PIE_CHART_TEMPLATE: "piechart",
      LINE_CHART_TEMPLATE: "linechart",
      DATE_TEMPLATE: "dateTemplate",
      DATE_RANGE_TEMPLATE: "daterange",
      TABLE_LIST_TEMPLATE: "tableList",
      ADVANCED_MULTI_SELECT_TEMPLATE: "advanced_multi_select",
      MULTI_SELECT_TEMPLATE: "multi_select",
      RADIO_OPTION_TEMPLATE: "radioOptionTemplate",
      LIST_VIEW_TEMPLATE: "listView",
      DROPDOWN_TEMPLATE: "dropdown_template",
      FEEDBACK_TEMPLATE: "feedbackTemplate",
      FORM_TEMPLATE: "form_template",
      CLOCK_TEMPLATE: "clockTemplate",
      LISTWIDGET_TEMPLATE: "listWidget",
      USER_ATTACHEMENT_TEMPLATE: "user_attachement",
      ARTICLE_TEMPLATE: "articleTemplate",
      ANSWER_TEMPLATE: "answerTemplate",
      OTP_TEMPLATE: "otpValidationTemplate",
      RESET_PIN_TEMPLATE: "resetPinTemplate",
      DIGITALFORM_TEMPLATE: "digitalform",
      PDF_DOWNLOAD_TEMPLATE: "pdf_download",
      PDF_DATA_RESPONSE: "pdf_dataResponse",
      INTERNAL_APP_NAVIGATION_TEMPLATE: "internal_app_navigation",
      CUSTOM_TEMPLATE_DISPLAY_CLAIMS: "customTemplate_displayClaims",
      CLAIM_MORE_DETAILS_TEMPLATE: "claimMoreDetails_template",
      AGENT_START_TYPING: "agent_start_typing",
      AGENT_STOP_TYPING: "agent_stop_typing"
    };
    RENDER_KORA_BUBBLE = "RENDER_KORA_BUBBLE";
    KORA_ITEM_CLICK = "KORA_ITEM_CLICK";
    WelcomeHeaderConstants = {
      COMPACT: "compact",
      LARGE: "large",
      MEDIUM: "medium",
      REGULAR: "regular"
    };
  }
});

// bot-sdk/theme/Color.tsx
var Color_default;
var init_Color = __esm({
  "bot-sdk/theme/Color.tsx"() {
    init_esm_shims();
    Color_default = {
      defaultColor: "#b2b2b2",
      backgroundTransparent: "transparent",
      transparent: "transparent",
      defaultBlue: "#0084ff",
      leftBubbleBackground: "#f0f0f0",
      carrot: "#e67e22",
      emerald: "#2ecc71",
      peterRiver: "#3498db",
      wisteria: "#8e44ad",
      alizarin: "#e74c3c",
      midnightBlue: "#2c3e50",
      optionTintColor: "#007AFF",
      timeTextColor: "#aaa",
      bot_blue: "#4B4EDE",
      red: "#FF0000",
      green: "#009933",
      //'#00FF00',
      blue: "#0000FF",
      cyan: "#00FFFF",
      magenta: "#FF00FF",
      yellow: "#FFFF00",
      black: "#000000",
      white: "#FFFFFF",
      gray: "#808080",
      silver: "#C0C0C0",
      maroon: "#800000",
      olive: "#808000",
      navy: "#000080",
      purple: "#800080",
      teal: "#008080",
      indigo: "#4B0082",
      orange: "#FFA500",
      pink: "#FFC0CB",
      violet: "#EE82EE",
      peach: "#FFDAB9",
      lavender: "#E6E6FA",
      coral: "#FF7F50",
      turquoise: "#40E0D0",
      chocolate: "#D2691E",
      lime: "#00FF00",
      gold: "#FFD700",
      crimson: "#DC143C",
      plum: "#DDA0DD",
      slate: "#708090",
      khaki: "#F0E68C",
      aquamarine: "#7FFFD4",
      bisque: "#FFE4C4",
      cornsilk: "#FFF8DC",
      firebrick: "#B22222",
      midnightblue: "#191970",
      text_color: "#444444",
      sub_text_color: "#A4A4A4",
      button_blue: "#303f9f",
      header_blue: "#2D5BCC"
    };
  }
});

// bot-sdk/utils/colorMappings.tsx
var ColorMappings, colorMappings_default;
var init_colorMappings = __esm({
  "bot-sdk/utils/colorMappings.tsx"() {
    init_esm_shims();
    init_Color();
    ColorMappings = {
      ...Color_default
    };
    colorMappings_default = ColorMappings;
  }
});

// bot-sdk/assets/index.tsx
var images, placeholder;
var init_assets = __esm({
  "bot-sdk/assets/index.tsx"() {
    init_esm_shims();
    images = {
      article: __require("./images/article.png"),
      back: __require("./images/back.png"),
      blur: __require("./images/blur.png"),
      close: __require("./images/close.png"),
      decrease10Seconds: __require("./images/decrease10Seconds.png"),
      dot: __require("./images/dot.png"),
      error: __require("./images/error.png"),
      exitFullScreen: __require("./images/exitFullScreen.png"),
      expand: __require("./images/expand.png"),
      eye: __require("./images/eye.png"),
      fullScreen: __require("./images/fullScreen.png"),
      fullSound: __require("./images/fullSound.png"),
      ic_automation_ai: __require("./images/ic_automation_ai.png"),
      increase10Seconds: __require("./images/increase10Seconds.png"),
      muteSound: __require("./images/muteSound.png"),
      pause: __require("./images/pause.png"),
      play: __require("./images/play.png"),
      playlist: __require("./images/playlist.png"),
      quality: __require("./images/quality.png"),
      settings: __require("./images/settings.png"),
      soundMixer: __require("./images/soundMixer.png"),
      speed: __require("./images/speed.png")
    };
    placeholder = {
      default_bot_icon: __require("./placeholder/default_bot_icon.png"),
      digitalForm: __require("./placeholder/digitalForm.png"),
      download: __require("./placeholder/download.png"),
      image: __require("./placeholder/image.png"),
      mobile: __require("./placeholder/mobile.png"),
      pdf: __require("./placeholder/pdf.png")
    };
  }
});

// bot-sdk/utils/RenderImage.tsx
import React4, { Component as Component3 } from "react";
import { View, Image } from "react-native";
import { SvgCssUri } from "react-native-svg/css";
var RenderImage, ICON_SHAPE, styles, RenderImage_default;
var init_RenderImage = __esm({
  "bot-sdk/utils/RenderImage.tsx"() {
    init_esm_shims();
    init_helpers();
    init_assets();
    RenderImage = class extends Component3 {
      constructor(props) {
        super(props);
        this.state = {
          error: false
        };
      }
      handleSvgError = () => {
        this.setState({ error: true });
      };
      render() {
        let {
          image = "",
          iconShape = void 0,
          iconSize = "",
          width: width8 = 10,
          height = 10
        } = this.props;
        const { error } = this.state;
        if (!image || image.length === 0) {
          return null;
        }
        let fileExtension = image?.split?.(".")?.pop()?.toLowerCase();
        if (iconSize && iconSize.trim() !== "") {
          switch (iconSize) {
            case "small":
              width8 = 16;
              height = 16;
              break;
            case "medium":
              width8 = 22;
              height = 22;
              break;
            case "large":
              width8 = 35;
              height = 35;
              break;
            default:
              width8 = 16;
              height = 16;
          }
        }
        return /* @__PURE__ */ React4.createElement(
          View,
          {
            style: {
              ...styles.image_container,
              height: normalize(height),
              width: normalize(width8)
            }
          },
          fileExtension === "svg" ? /* @__PURE__ */ React4.createElement(
            SvgCssUri,
            {
              uri: error ? placeholder.image : image,
              height: normalize(height),
              width: normalize(width8),
              style: {
                overflow: "hidden",
                borderWidth: iconShape !== ICON_SHAPE.CIRCLE_IMG ? 1 : 0,
                borderRadius: iconShape !== ICON_SHAPE.CIRCLE_IMG ? 5 : 0
              },
              onError: this.handleSvgError
            }
          ) : this.state.error ? /* @__PURE__ */ React4.createElement(React4.Fragment, null) : /* @__PURE__ */ React4.createElement(
            Image,
            {
              source: {
                uri: image
              },
              style: {
                ...styles.unfurlUrl4,
                borderRadius: iconShape === ICON_SHAPE.CIRCLE_IMG ? 150 / 2 : 0,
                overflow: "hidden",
                height: normalize(height),
                width: normalize(width8)
              },
              resizeMode: "contain",
              onError: () => {
                this.setState({ error: true });
                console.log("Image loading error:");
              }
            }
          )
        );
      }
    };
    ICON_SHAPE = {
      CIRCLE_IMG: "circle-img"
    };
    styles = {
      image_container: {},
      // Define your image container styles
      unfurlUrl4: {
        borderColor: "gray",
        resizeMode: "cover",
        //alignSelf: 'center',
        //  borderRadius: 6,
        //alignContent: 'center',
        overflow: "hidden"
      }
    };
    RenderImage_default = RenderImage;
  }
});

// bot-sdk/utils/helpers.tsx
import * as React5 from "react";
import { Dimensions, Platform as Platform2, PixelRatio } from "react-native";
import dayjs from "dayjs";
function createDateRange(start, end) {
  const startDate = dayjs(start);
  const endDate = dayjs(end);
  let currentDate = startDate;
  const dateArray = [];
  while (currentDate.isBefore(endDate) || currentDate.isSame(endDate)) {
    dateArray.push(currentDate.toDate());
    currentDate = currentDate.add(1, "day");
  }
  return dateArray;
}
function padZero(str, len) {
  len = len || 2;
  var zeros = new Array(len).join("0");
  return (zeros + str).slice(-len);
}
function invertColor(hex, bw) {
  if (hex.indexOf("#") === 0) {
    hex = hex.slice(1);
  }
  if (hex.length !== 6) {
    const hexValue = colorMappings_default[hex?.toLowerCase()];
    if (!hexValue) {
      return Color_default.black;
    }
    hex = hexValue;
  }
  if (!hex) {
    return void 0;
  }
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  var r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
  if (hex?.toLowerCase() === "#000000") {
    return "#FFFFFF";
  }
  if (hex?.toLowerCase() === "#ffffff") {
    return "#000000";
  }
  if (bw) {
    return r * 0.299 + g * 0.587 + b * 0.114 > 186 ? "#000000" : "#FFFFFF";
  }
  r = (255 - r).toString(16);
  g = (255 - g).toString(16);
  b = (255 - b).toString(16);
  let finalResultColor = "#" + padZero(r) + padZero(g) + padZero(b);
  return finalResultColor;
}
function normalize(size) {
  const newSize = size * scale;
  if (Platform2.OS === "ios") {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.ceil(PixelRatio.roundToNearestPixel(newSize));
  }
}
function generateColor() {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
  return `#${randomColor}`;
}
function isSameDay(currentMessage, diffMessage) {
  const currentCreatedAt = dayjs(currentMessage.createdOn);
  const diffCreatedAt = dayjs(diffMessage.createdOn);
  if (!currentCreatedAt.isValid() || !diffCreatedAt.isValid()) {
    return false;
  }
  return currentCreatedAt.isSame(diffCreatedAt, "day");
}
function isSameUser(currentMessage, diffMessage) {
  return !!(diffMessage?.user && currentMessage?.user && diffMessage.user._id === currentMessage.user._id);
}
function getDrawableByExt(ext) {
  if (imageTypes.includes(ext)) {
    return "&#128247;";
  } else if (videoTypes.includes(ext)) {
    return "&#127909;";
  } else {
    return "&#128195;";
  }
}
function isHexColor(color) {
  const hexPattern = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
  return hexPattern.test(color);
}
function isNearWhiteRGB(r, g, b, threshold = 15) {
  return Math.abs(255 - r) <= threshold && Math.abs(255 - g) <= threshold && Math.abs(255 - b) <= threshold;
}
function isWhiteStatusBar(color) {
  if (!color || color.toLowerCase() === "white") {
    return true;
  }
  color = color.trim();
  if (isHexColor(color)) {
    const { r, g, b } = hexToRGB(color);
    return isWhite(color) || isNearWhiteRGB(r, g, b, 15);
  }
  return false;
}
function isDarkColor(r, g, b, brightnessThreshold = 80) {
  const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return brightness < brightnessThreshold;
}
function isBlackStatusBar(color) {
  if (!color || color.toLowerCase() === "black") {
    return true;
  }
  if (isHexColor(color)) {
    const { r, g, b } = hexToRGB(color);
    return isDarkColor(r, g, b);
  }
  return false;
}
function parseInternalAppNavigationText(text) {
  if (typeof text !== "string") {
    return null;
  }
  if (!text.includes("$navigationStart$") || !text.includes("$navigationEnd$")) {
    return null;
  }
  const navRegex = /\$navigationStart\$(.*?)\$navigationEnd\$/gis;
  const buttons = [];
  let match;
  while ((match = navRegex.exec(text)) !== null) {
    const content = (match[1] || "").trim();
    if (!content)
      continue;
    const buttonChunks = content.split(/;+/).map((c) => c.trim()).filter(Boolean);
    for (const chunk of buttonChunks) {
      const btn = {
        type: "postback",
        title: "",
        navigationUrl: ""
      };
      const pairs = chunk.split(",");
      for (const pair of pairs) {
        const colonIdx = pair.indexOf(":");
        if (colonIdx > -1) {
          const rawKey = pair.slice(0, colonIdx).trim();
          const key = rawKey.toLowerCase();
          const value = pair.slice(colonIdx + 1).trim();
          if (key === "title") {
            btn.title = value;
          } else if (key === "linkurl" || key === "link_url" || key === "link" || key === "navigationurl" || key === "url") {
            btn.navigationUrl = value;
          } else if (key === "type") {
            btn.type = value;
          } else {
            btn[rawKey] = value;
          }
        }
      }
      Object.defineProperty(btn, "linkurl", {
        get() {
          return this.navigationUrl;
        },
        set(v) {
          this.navigationUrl = v;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(btn, "linkUrl", {
        get() {
          return this.navigationUrl;
        },
        set(v) {
          this.navigationUrl = v;
        },
        enumerable: false,
        configurable: true
      });
      if (btn.title || btn.navigationUrl) {
        buttons.push(btn);
      }
    }
  }
  const cleanTitle = text.replace(/\$navigationStart\$(.*?)\$navigationEnd\$/gis, "").trim();
  return {
    template_type: TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE,
    title: cleanTitle,
    text: cleanTitle,
    heading: cleanTitle,
    buttons
  };
}
function getTemplateType(message) {
  const msg = Array.isArray(message) ? message[0] : message;
  let compPayload = msg?.component?.payload;
  if (typeof compPayload === "string") {
    try {
      compPayload = JSON.parse(compPayload);
    } catch (e) {
    }
  }
  const navTextCandidate = msg?.component?.payload?.text || compPayload?.text || compPayload?.payload?.text || (typeof compPayload === "string" ? compPayload : null) || msg?.cInfo?.body || msg?.text;
  if (typeof navTextCandidate === "string" && navTextCandidate.includes("$navigationStart$") && navTextCandidate.includes("$navigationEnd$")) {
    return TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE;
  }
  const detectedCustomType = compPayload?.payload?.template_type || compPayload?.template_type || compPayload?.type || msg?.component?.template_type || msg?.template_type;
  if (detectedCustomType === TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS) {
    return TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS;
  }
  if (detectedCustomType === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE) {
    return TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE;
  }
  if (detectedCustomType === TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE || typeof detectedCustomType === "string" && detectedCustomType.toLowerCase() === "live_agent") {
    return TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE;
  }
  if (detectedCustomType === TEMPLATE_TYPES.SYSTEM_TEMPLATE || typeof detectedCustomType === "string" && detectedCustomType.toLowerCase() === "system") {
    return TEMPLATE_TYPES.SYSTEM_TEMPLATE;
  }
  if (detectedCustomType === TEMPLATE_TYPES.AGENT_START_TYPING || typeof detectedCustomType === "string" && detectedCustomType.toLowerCase() === "agent_start_typing") {
    return TEMPLATE_TYPES.AGENT_START_TYPING;
  }
  if (detectedCustomType === TEMPLATE_TYPES.AGENT_STOP_TYPING || typeof detectedCustomType === "string" && detectedCustomType.toLowerCase() === "agent_stop_typing") {
    return TEMPLATE_TYPES.AGENT_STOP_TYPING;
  }
  if ((msg?.component?.type === "template" || compPayload?.template_type || compPayload?.payload?.template_type) && (compPayload?.type === "template" || compPayload?.payload?.template_type || compPayload?.template_type)) {
    const templateType = compPayload?.payload?.template_type || compPayload?.template_type;
    if (templateType === TEMPLATE_TYPES.BUTTON && compPayload?.formData != null) {
      return TEMPLATE_TYPES.DIGITALFORM_TEMPLATE;
    }
    if (templateType) {
      return templateType;
    }
  }
  if (message?.[0]?.component?.type === "text" && message?.[0]?.component?.payload?.text) {
    return TEMPLATE_TYPES.TEXT;
  }
  if (message?.[0]?.component?.type === TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE) {
    return TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE;
  }
  if (message?.[0]?.type === "text" && (message[0]?.component?.type === "template" || message[0]?.component?.type === "text") && message[0].component?.payload) {
    if (message[0].component?.payload?.type === "link") {
      return TEMPLATE_TYPES.LINK_MESSAGE;
    }
    if (message[0].component?.payload?.type === "message") {
      if (message[0].component?.payload?.payload?.audioUrl) {
        return TEMPLATE_TYPES.AUDIO_MESSAGE;
      }
      if (message[0].component?.payload?.payload?.videoUrl) {
        return TEMPLATE_TYPES.VIDEO_MESSAGE;
      }
    }
    if (message[0].component?.payload?.type === "image") {
      return TEMPLATE_TYPES.IMAGE_MESSAGE;
    }
    if (message[0].component?.payload?.type === "error") {
      return TEMPLATE_TYPES.ERROR_TEMPLATE;
    }
    if (typeof message[0].component?.payload === "string") {
      return TEMPLATE_TYPES.TEXT;
    }
    if (message[0].component?.payload?.text && typeof message[0].component?.payload?.text === "string" || message[0].component?.payload?.text?.length === 0) {
      return TEMPLATE_TYPES.TEXT;
    }
    if (message[0].component?.payload?.payload?.text && typeof message[0].component?.payload?.payload?.text === "string") {
      return TEMPLATE_TYPES.TEXT;
    }
    if (message?.[0]?.component?.payload?.[0]?.isFromLocal && message?.[0]?.component?.payload?.[0]?.fileId) {
      return TEMPLATE_TYPES.TEXT;
    }
  }
  if (message?.[0]?.component?.payload?.lastMessage?.messagePayload?.message?.attachments?.[0]?.isFromLocal && message?.[0]?.component?.payload?.lastMessage?.messagePayload?.message?.attachments?.[0]?.fileId) {
    return TEMPLATE_TYPES.TEXT;
  }
  return TEMPLATE_TYPES.OTHER;
}
function convertToRNStyle(elementStyles) {
  const rnStyle = {};
  for (const [key, value] of Object.entries(elementStyles)) {
    switch (key) {
      case "border":
        const array = value.split(" ");
        if (array?.length === 2) {
          rnStyle.borderStyle = array[0];
          let color1 = array?.[1].replace(";", "");
          rnStyle.borderColor = color1;
        } else if (array?.length === 3) {
          rnStyle.borderStyle = array[1];
          let color2 = array?.[2].replace(";", "");
          rnStyle.borderColor = color2;
        }
        break;
      case "border-width":
        const borderWidths = value.split(" ").map((v) => parseFloat(v));
        if (borderWidths.length === 1) {
          rnStyle.borderWidth = borderWidths[0];
        } else {
          rnStyle.borderTopWidth = borderWidths[0];
          rnStyle.borderRightWidth = borderWidths[1];
          rnStyle.borderBottomWidth = borderWidths[2];
          rnStyle.borderLeftWidth = borderWidths[3];
        }
        break;
      case "padding-left":
        rnStyle.paddingLeft = value.includes("%") ? `${value}` : parseFloat(value);
        break;
      case "box-shadow":
        const [offsetX, offsetY, blurRadius] = value.split(" ").map((v) => parseFloat(v));
        rnStyle.shadowOffset = { width: offsetX, height: offsetY };
        rnStyle.shadowRadius = blurRadius;
        rnStyle.shadowOpacity = 0.5;
        rnStyle.shadowColor = "#000";
        break;
      case "border-radius":
        rnStyle.borderRadius = parseFloat(value);
        break;
      case "font-style":
        rnStyle.fontFamily = value;
        break;
      case "color":
        rnStyle.color = value;
        break;
      case "font-size":
        let num = value?.replace?.(/px/g, "") || "14";
        rnStyle.fontSize = normalize(parseFloat(num));
        break;
      case "background-color":
        rnStyle.backgroundColor = value;
        break;
      default:
        break;
    }
  }
  return rnStyle;
}
function sanitizeHtmlToPlainText(input) {
  if (input === null || input === void 0) {
    return "";
  }
  const raw = typeof input === "string" ? input : String(input);
  if (!raw) {
    return "";
  }
  if (!raw.includes("<") && !raw.includes("&")) {
    return raw.trim();
  }
  let cleaned = raw.replace(
    /<(script|style|iframe|object|embed|noscript|template|head)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
    " "
  ).replace(
    /<(script|style|iframe|object|embed|noscript|template|head)\b[^>]*>[\s\S]*$/gi,
    ""
  ).replace(/<!--[\s\S]*?-->/g, "").replace(/<!DOCTYPE\b[^>]*>/gi, "").replace(/<br\s*\/?>/gi, "\n").replace(/<hr\b[^>]*\/?>/gi, "\n").replace(/<li\b[^>]*>/gi, "\n\u2022 ").replace(
    /<\/(?:p|div|tr|h[1-6]|blockquote|section|article|header|footer|pre|ul|ol)\s*>/gi,
    "\n"
  ).replace(/<\/?[a-zA-Z!][a-zA-Z0-9:-]*(?:\s+[^<>]*)?\/?>/g, "");
  cleaned = cleaned.replace(/&#(\d+);/g, (_match, dec) => {
    const code = Number(dec);
    if (Number.isFinite(code) && code >= 0 && code <= 1114111) {
      try {
        return String.fromCodePoint(code);
      } catch (e) {
        return "";
      }
    }
    return "";
  }).replace(/&#x([0-9a-fA-F]+);/g, (_match, hex) => {
    const code = parseInt(hex, 16);
    if (Number.isFinite(code) && code >= 0 && code <= 1114111) {
      try {
        return String.fromCodePoint(code);
      } catch (e) {
        return "";
      }
    }
    return "";
  }).replace(/&([a-zA-Z]+);/g, (match, name) => {
    const mapped = NAMED_HTML_ENTITIES[name.toLowerCase()];
    return mapped !== void 0 ? mapped : match;
  });
  return cleaned.replace(/\r\n?/g, "\n").split("\n").map((line) => line.replace(/[ \t]{2,}/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function extractLiveAgentInfo(input) {
  if (!input) {
    return null;
  }
  const msg = Array.isArray(input?.message) ? input.message[0] : input?.message || input;
  let compPayload = msg?.component?.payload ?? input?.payload ?? input;
  if (typeof compPayload === "string") {
    try {
      compPayload = JSON.parse(compPayload);
    } catch (e) {
    }
  }
  let innerPayload = compPayload?.payload;
  if (typeof innerPayload === "string") {
    try {
      innerPayload = JSON.parse(innerPayload);
    } catch (e) {
    }
  }
  const resolvedPayload = innerPayload && typeof innerPayload === "object" ? innerPayload : compPayload;
  const templateType = (resolvedPayload?.template_type || compPayload?.template_type || msg?.component?.template_type || msg?.template_type || input?.template_type || "").toString().trim();
  if (templateType !== TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE && templateType !== TEMPLATE_TYPES.SYSTEM_TEMPLATE && templateType.toLowerCase() !== "live_agent" && templateType.toLowerCase() !== "system") {
    return null;
  }
  let sender = resolvedPayload?.sender || compPayload?.sender || msg?.component?.sender || msg?.sender || input?.sender;
  if (typeof sender === "string") {
    try {
      sender = JSON.parse(sender);
    } catch (e) {
    }
  }
  let displayMessage = resolvedPayload?.displayMessage ?? compPayload?.displayMessage ?? msg?.component?.displayMessage ?? msg?.displayMessage ?? input?.displayMessage;
  if (typeof displayMessage === "string") {
    displayMessage = parseJsonSafe(displayMessage);
  }
  if (!displayMessage || typeof displayMessage !== "object") {
    displayMessage = void 0;
  }
  const rawText = resolvedPayload?.text ?? compPayload?.text ?? msg?.cInfo?.body ?? msg?.text ?? input?.text ?? "";
  const text = sanitizeHtmlToPlainText(rawText);
  const rawSenderType = (sender?.type || "").toString().toLowerCase().trim();
  const screenName = sender?.user?.screenName || sender?.user?.name || void 0;
  let senderType = "system";
  if (templateType === TEMPLATE_TYPES.SYSTEM_TEMPLATE) {
    senderType = "system";
  } else if (rawSenderType === "user") {
    senderType = "user";
  } else if (rawSenderType === "system") {
    senderType = "system";
  } else if (screenName) {
    senderType = "user";
  }
  return {
    templateType,
    text,
    sender,
    senderType,
    screenName,
    displayMessage
  };
}
function isEmptyBotResponseMessage(msgObj) {
  if (!msgObj || msgObj?.type !== "bot_response") {
    return false;
  }
  const msg = Array.isArray(msgObj?.message) ? msgObj.message[0] : msgObj?.message;
  const templateType = (getTemplateType(msgObj?.message) || "").toString().trim();
  if (!TEXT_ONLY_TEMPLATE_TYPES.has(templateType)) {
    return false;
  }
  let compPayload = msg?.component?.payload;
  if (typeof compPayload === "string") {
    const trimmed = compPayload.trim();
    if (!trimmed) {
      return true;
    }
    try {
      compPayload = JSON.parse(trimmed);
    } catch (e) {
      return sanitizeHtmlToPlainText(trimmed).length === 0;
    }
  }
  let innerPayload = compPayload?.payload;
  if (typeof innerPayload === "string") {
    try {
      innerPayload = JSON.parse(innerPayload);
    } catch (e) {
    }
  }
  const resolvedPayload = innerPayload && typeof innerPayload === "object" ? innerPayload : compPayload;
  const hasRichItems = Array.isArray(resolvedPayload?.attachments) && resolvedPayload.attachments.length > 0 || Array.isArray(compPayload?.attachments) && compPayload.attachments.length > 0 || Array.isArray(resolvedPayload?.buttons) && resolvedPayload.buttons.length > 0 || Array.isArray(resolvedPayload?.elements) && resolvedPayload.elements.length > 0 || Array.isArray(resolvedPayload?.cards) && resolvedPayload.cards.length > 0 || Array.isArray(resolvedPayload?.quick_replies) && resolvedPayload.quick_replies.length > 0;
  if (hasRichItems) {
    return false;
  }
  const hasPayloadTextField = compPayload && typeof compPayload === "object" && "text" in compPayload || innerPayload && typeof innerPayload === "object" && "text" in innerPayload;
  if (hasPayloadTextField) {
    const payloadText = innerPayload?.text ?? compPayload?.text;
    return sanitizeHtmlToPlainText(payloadText).length === 0;
  }
  const cInfoText = msg?.cInfo?.text ?? msg?.cInfo?.body ?? msgObj?.cInfo?.text ?? msgObj?.cInfo?.body;
  if (msg?.cInfo && ("text" in msg.cInfo || "body" in msg.cInfo) || msgObj?.cInfo && ("text" in msgObj.cInfo || "body" in msgObj.cInfo)) {
    return sanitizeHtmlToPlainText(cInfoText).length === 0;
  }
  const fallbackText = msg?.text ?? msgObj?.text;
  return sanitizeHtmlToPlainText(fallbackText).length === 0;
}
function stripBubbleBreakMarker(input) {
  if (typeof input !== "string") {
    return "";
  }
  return input.split(BUBBLE_BREAK_MARKER).map((part) => part.trim()).filter((part) => part.length > 0).join(" ");
}
function parseJsonSafe(value) {
  if (typeof value !== "string") {
    return value;
  }
  const trimmed = value.trim();
  if (!trimmed || trimmed[0] !== "{" && trimmed[0] !== "[") {
    return value;
  }
  try {
    return JSON.parse(trimmed);
  } catch (e) {
    return value;
  }
}
function clonePayloadWithSegmentText(messageObj, segmentText, isLastSegment) {
  const msgArray = Array.isArray(messageObj?.message) ? messageObj.message : messageObj?.message ? [messageObj.message] : [];
  const firstMsg = msgArray[0];
  const cloned = {
    ...messageObj
  };
  if (typeof cloned.text === "string") {
    cloned.text = segmentText;
  }
  if (cloned.cInfo && typeof cloned.cInfo === "object") {
    cloned.cInfo = {
      ...cloned.cInfo,
      ..."text" in cloned.cInfo ? { text: segmentText } : {},
      ..."body" in cloned.cInfo ? { body: segmentText } : {}
    };
  }
  if (firstMsg && typeof firstMsg === "object") {
    const nextFirstMsg = {
      ...firstMsg,
      ..."text" in firstMsg ? { text: segmentText } : {}
    };
    if (firstMsg.cInfo && typeof firstMsg.cInfo === "object") {
      nextFirstMsg.cInfo = {
        ...firstMsg.cInfo,
        ..."text" in firstMsg.cInfo ? { text: segmentText } : {},
        ..."body" in firstMsg.cInfo ? { body: segmentText } : {}
      };
    }
    if (firstMsg.component && typeof firstMsg.component === "object") {
      const nextComponent = { ...firstMsg.component };
      const rawCompPayload = firstMsg.component.payload;
      const parsedCompPayload = parseJsonSafe(rawCompPayload);
      if (parsedCompPayload && typeof parsedCompPayload === "object") {
        const nextCompPayload = { ...parsedCompPayload };
        const rawInnerPayload = parsedCompPayload.payload;
        const parsedInnerPayload = parseJsonSafe(rawInnerPayload);
        if (parsedInnerPayload && typeof parsedInnerPayload === "object") {
          const nextInnerPayload = {
            ...parsedInnerPayload,
            text: segmentText
          };
          if (!isLastSegment) {
            delete nextInnerPayload.buttons;
            delete nextInnerPayload.quick_replies;
            delete nextInnerPayload.elements;
            delete nextInnerPayload.cards;
            delete nextInnerPayload.attachments;
          }
          nextCompPayload.payload = nextInnerPayload;
        }
        if ("text" in nextCompPayload || !(parsedInnerPayload && typeof parsedInnerPayload === "object")) {
          nextCompPayload.text = segmentText;
        }
        if (!isLastSegment) {
          delete nextCompPayload.buttons;
          delete nextCompPayload.quick_replies;
          delete nextCompPayload.elements;
          delete nextCompPayload.cards;
          delete nextCompPayload.attachments;
        }
        nextComponent.payload = nextCompPayload;
      } else {
        nextComponent.payload = segmentText;
      }
      nextFirstMsg.component = nextComponent;
    }
    cloned.message = [nextFirstMsg, ...msgArray.slice(1)];
  }
  return cloned;
}
function splitBotResponseOnBubbleBreak(messageObj, options) {
  if (!messageObj) {
    return [];
  }
  if (messageObj?.type !== "bot_response") {
    return [messageObj];
  }
  const firstMsg = Array.isArray(messageObj?.message) ? messageObj.message[0] : messageObj?.message;
  const compPayload = parseJsonSafe(firstMsg?.component?.payload);
  const innerPayload = compPayload && typeof compPayload === "object" ? parseJsonSafe(compPayload?.payload) : void 0;
  const rawText = (innerPayload && typeof innerPayload === "object" ? innerPayload?.text : void 0) ?? (compPayload && typeof compPayload === "object" ? compPayload?.text : typeof compPayload === "string" ? compPayload : void 0) ?? firstMsg?.cInfo?.text ?? firstMsg?.cInfo?.body ?? messageObj?.cInfo?.text ?? messageObj?.cInfo?.body ?? firstMsg?.text ?? messageObj?.text;
  if (typeof rawText !== "string" || !rawText.includes(BUBBLE_BREAK_MARKER)) {
    return [messageObj];
  }
  const segments = rawText.split(BUBBLE_BREAK_MARKER).map((part) => part.trim()).filter(
    (part) => part.length > 0 && sanitizeHtmlToPlainText(part).length > 0
  );
  if (segments.length === 0) {
    return [];
  }
  const parsedTimeMillis = Number(messageObj?.timeMillis);
  const baseTimeMillis = Number.isFinite(parsedTimeMillis) && parsedTimeMillis > 0 ? parsedTimeMillis : Date.now();
  const baseMessageId = messageObj?.messageId;
  const preserveStreamMessageId = options?.preserveStreamMessageId === true;
  return segments.map((segmentText, index) => {
    const isLastSegment = index === segments.length - 1;
    const itemId = index === 0 && messageObj?.itemId ? messageObj.itemId : getItemId();
    const nextMsg = clonePayloadWithSegmentText(
      messageObj,
      segmentText,
      isLastSegment
    );
    nextMsg.itemId = itemId;
    nextMsg.timeMillis = segments.length === 1 ? messageObj?.timeMillis ?? baseTimeMillis : baseTimeMillis + index;
    if (messageObj?._id) {
      nextMsg._id = index === 0 ? messageObj._id : `${messageObj._id}_part_${index}`;
    } else {
      nextMsg._id = itemId;
    }
    if (baseMessageId != null && segments.length > 1) {
      if (preserveStreamMessageId) {
        nextMsg.messageId = isLastSegment ? baseMessageId : `${baseMessageId}_part_${index}_${baseTimeMillis}`;
      } else if (index > 0) {
        nextMsg.messageId = `${baseMessageId}_part_${index}`;
      }
    }
    return nextMsg;
  });
}
function isAgentTypingTemplate(templateType) {
  const normalized = (templateType || "").toString().trim().toLowerCase();
  return normalized === TEMPLATE_TYPES.AGENT_START_TYPING || normalized === TEMPLATE_TYPES.AGENT_STOP_TYPING;
}
function isHiddenLiveAgentMessage(messageObj) {
  const liveAgentInfo = extractLiveAgentInfo(messageObj);
  if (!liveAgentInfo) {
    return false;
  }
  const isLiveAgentTemplate = liveAgentInfo.templateType.toLowerCase() === TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE;
  const rawSenderType = (liveAgentInfo.sender?.type || "").toString().toLowerCase().trim();
  return isLiveAgentTemplate && rawSenderType === "system" && liveAgentInfo.displayMessage?.mobile === false;
}
function shouldIgnoreChatMessage(messageObj) {
  if (!messageObj) {
    return false;
  }
  const tType = getTemplateType(messageObj?.message ?? messageObj);
  return isAgentTypingTemplate(tType) || isEmptyBotResponseMessage(messageObj) || isHiddenLiveAgentMessage(messageObj);
}
var SCREEN_WIDTH, SCREEN_HEIGHT, NEW_SCREEN_WIDTH, scale, imageTypes, videoTypes, renderImage, getItemId, hexToRGB, isWhite, NAMED_HTML_ENTITIES, TEXT_ONLY_TEMPLATE_TYPES, BUBBLE_BREAK_MARKER;
var init_helpers = __esm({
  "bot-sdk/utils/helpers.tsx"() {
    init_esm_shims();
    init_Color();
    init_colorMappings();
    init_RenderImage();
    init_Constant();
    ({ width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window"));
    NEW_SCREEN_WIDTH = SCREEN_WIDTH > SCREEN_HEIGHT ? SCREEN_HEIGHT : SCREEN_WIDTH;
    scale = NEW_SCREEN_WIDTH / 375;
    imageTypes = [
      "bmp",
      "dds",
      "gif",
      "heic",
      "jpg",
      "png",
      "psd",
      "pspimage",
      "tga",
      "thm",
      "tif",
      "tiff",
      "yuv",
      "jpeg"
    ];
    videoTypes = [
      "3g2",
      "3gp",
      "asf",
      "avi",
      "flv",
      "m4v",
      "mov",
      "mp4",
      "mpg",
      "rm",
      "srt",
      "swf",
      "vob",
      "wmv"
    ];
    renderImage = ({
      image,
      iconShape = void 0,
      iconSize = "",
      width: width8 = 10,
      height = 10
    }) => {
      return /* @__PURE__ */ React5.createElement(
        RenderImage_default,
        {
          image,
          iconShape,
          iconSize,
          width: width8,
          height
        }
      );
    };
    getItemId = (pattern) => {
      var _pattern = pattern || "xyxxyxxy";
      _pattern = _pattern.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c === "x" ? r : r & 3 | 8;
        return v.toString(16);
      });
      return _pattern;
    };
    hexToRGB = (hex) => {
      const bigint = parseInt(hex.slice(1), 16);
      const r = bigint >> 16 & 255;
      const g = bigint >> 8 & 255;
      const b = bigint & 255;
      return { r, g, b };
    };
    isWhite = (hex) => {
      const { r, g, b } = hexToRGB(hex);
      return r === 255 && g === 255 && b === 255;
    };
    NAMED_HTML_ENTITIES = {
      nbsp: " ",
      amp: "&",
      lt: "<",
      gt: ">",
      quot: '"',
      apos: "'"
    };
    TEXT_ONLY_TEMPLATE_TYPES = /* @__PURE__ */ new Set([
      "",
      TEMPLATE_TYPES.TEXT,
      TEMPLATE_TYPES.OTHER,
      TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE,
      TEMPLATE_TYPES.SYSTEM_TEMPLATE
    ]);
    BUBBLE_BREAK_MARKER = "@@QQ-BubbleBreak-@@QQ";
  }
});

// bot-sdk/assets/playerIcons.tsx
var playerIcons_exports = {};
__export(playerIcons_exports, {
  Back: () => Back,
  Blur: () => Blur,
  Close: () => Close,
  Decrease10Seconds: () => Decrease10Seconds,
  Dot: () => Dot,
  Error: () => Error2,
  ExitFullScreen: () => ExitFullScreen,
  Expand: () => Expand,
  Eye: () => Eye,
  FullScreen: () => FullScreen,
  FullSound: () => FullSound,
  Increase10Seconds: () => Increase10Seconds,
  MuteSound: () => MuteSound,
  PPause: () => PPause,
  PPlay: () => PPlay,
  Playlist: () => Playlist,
  Quality: () => Quality,
  Settings: () => Settings,
  Soundmixer: () => Soundmixer,
  Speed: () => Speed
});
import * as React15 from "react";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";
var WIDTH6, HEIGHT6, renderPlayerIcon, Speed, Soundmixer, Playlist, Settings, PPlay, Quality, PPause, MuteSound, Increase10Seconds, FullSound, FullScreen, Eye, Expand, ExitFullScreen, Error2, Dot, Decrease10Seconds, Close, Back, Blur;
var init_playerIcons = __esm({
  "bot-sdk/assets/playerIcons.tsx"() {
    init_esm_shims();
    init_helpers();
    init_Color();
    WIDTH6 = 17;
    HEIGHT6 = 17;
    renderPlayerIcon = (iconName, props) => {
      const width8 = props.width || normalize(WIDTH6);
      const height = props.height || normalize(HEIGHT6);
      const size = Math.min(width8, height);
      const color = props.color || Color_default.black;
      return /* @__PURE__ */ React15.createElement(FontAwesome6, { name: iconName, size, color, solid: true });
    };
    Speed = (props) => renderPlayerIcon("gauge-high", props);
    Soundmixer = (props) => renderPlayerIcon("sliders", props);
    Playlist = (props) => renderPlayerIcon("list", props);
    Settings = (props) => renderPlayerIcon("gear", props);
    PPlay = (props) => renderPlayerIcon("play", props);
    Quality = (props) => renderPlayerIcon("sliders", props);
    PPause = (props) => renderPlayerIcon("pause", props);
    MuteSound = (props) => renderPlayerIcon("volume-xmark", props);
    Increase10Seconds = (props) => renderPlayerIcon("rotate-right", props);
    FullSound = (props) => renderPlayerIcon("volume-high", props);
    FullScreen = (props) => renderPlayerIcon("expand", props);
    Eye = (props) => renderPlayerIcon("eye", props);
    Expand = (props) => renderPlayerIcon("expand", props);
    ExitFullScreen = (props) => renderPlayerIcon("compress", props);
    Error2 = (props) => renderPlayerIcon("circle-exclamation", props);
    Dot = (props) => renderPlayerIcon("circle-dot", props);
    Decrease10Seconds = (props) => renderPlayerIcon("rotate-left", props);
    Close = (props) => renderPlayerIcon("xmark", props);
    Back = (props) => renderPlayerIcon("arrow-left", props);
    Blur = (props) => renderPlayerIcon("droplet", props);
  }
});

// bot-sdk/utils/PlatformCheck.tsx
import { Platform as Platform3 } from "react-native";
var isIOS, isAndroid;
var init_PlatformCheck = __esm({
  "bot-sdk/utils/PlatformCheck.tsx"() {
    init_esm_shims();
    isIOS = Platform3.OS === "ios";
    isAndroid = Platform3.OS === "android";
  }
});

// bot-sdk/utils/PermissionAlert.js
import { Alert as Alert6, Linking as Linking3 } from "react-native";
function showPermissionsAlert(title, on) {
  let message = "It seems you denied the access for " + title + " earlier, To enable access tap Settings and turn on " + on;
  Alert6.alert(isAndroid ? "" : message, isAndroid ? message : "", [
    {
      text: "Cancel",
      onPress: () => console.log("Cancel Pressed"),
      style: "Cancel"
    },
    { text: "Settings", onPress: () => Linking3.openSettings() }
  ]);
}
var init_PermissionAlert = __esm({
  "bot-sdk/utils/PermissionAlert.js"() {
    init_esm_shims();
    init_PlatformCheck();
  }
});

// bot-sdk/utils/PermissionsUtils.js
var PermissionsUtils_exports = {};
__export(PermissionsUtils_exports, {
  cameraPermission: () => cameraPermission,
  documentPickIOSPermission: () => documentPickIOSPermission,
  documentPickPermission: () => documentPickPermission
});
import { Platform as Platform21, PermissionsAndroid, Alert as Alert7, Linking as Linking4 } from "react-native";
import {
  PERMISSIONS,
  request,
  check,
  RESULTS
} from "react-native-permissions";
function documentPickPermission(callback = (isSuccess) => {
}) {
  if (Platform21.OS !== "android") {
    callback(false);
    return;
  }
  const androidVersion = Platform21.Version;
  let permissions = [];
  if (androidVersion >= 33) {
    permissions = [
      PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
      PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO
    ];
  } else {
    permissions = [PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE];
  }
  console.log("Requesting Android permissions:", permissions, "for API level:", androidVersion);
  PermissionsAndroid.requestMultiple(permissions).then((result) => {
    console.log("Permission request result:", result);
    let allGranted = true;
    let hasBlockedPermissions = false;
    for (const permission of permissions) {
      const status = result[permission];
      if (status !== PermissionsAndroid.RESULTS.GRANTED) {
        allGranted = false;
        if (status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
          hasBlockedPermissions = true;
        }
      }
    }
    if (allGranted) {
      console.log("All Android permissions granted");
      callback(true);
    } else {
      console.log("Some Android permissions denied");
      callback(false);
      if (hasBlockedPermissions) {
        Alert7.alert(
          "Permission Required",
          "This app needs access to your photos and media files to upload images. Please enable the permissions in your device settings.",
          [
            { text: "Cancel", style: "cancel" },
            { text: "Settings", onPress: () => Linking4.openSettings() }
          ]
        );
      } else {
        let title = "photos, media and files";
        let on = "permission";
        showPermissionsAlert(title, on);
      }
    }
  }).catch((error) => {
    console.error("Error requesting Android permissions:", error);
    callback(false);
  });
}
function documentPickIOSPermission(callback = (isSuccess) => {
}) {
  if (Platform21.OS !== "ios") {
    callback(false);
    return;
  }
  if (!PERMISSIONS || !check || !request || !RESULTS) {
    console.warn("react-native-permissions not available, trying native fallback");
    tryIOSNativePermission(callback);
    return;
  }
  const permission = PERMISSIONS.IOS.PHOTO_LIBRARY;
  console.log("Checking iOS photo library permission");
  check(permission).then((result) => {
    console.log("iOS permission check result:", result);
    if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
      console.log("iOS photo library permission already granted");
      callback(true);
    } else if (result === RESULTS.DENIED) {
      console.log("iOS photo library permission denied, requesting...");
      return request(permission);
    } else if (result === RESULTS.UNAVAILABLE) {
      console.error("iOS photo library permission unavailable - check Podfile configuration");
      tryIOSNativePermission(callback);
      return;
    } else {
      console.log("iOS photo library permission blocked:", result);
      callback(false);
      showPermissionBlockedAlert();
    }
  }).then((requestResult) => {
    if (requestResult) {
      console.log("iOS permission request result:", requestResult);
      if (requestResult === RESULTS.GRANTED || requestResult === RESULTS.LIMITED) {
        console.log("iOS photo library permission granted after request");
        callback(true);
      } else {
        console.log("iOS photo library permission denied after request");
        callback(false);
        if (requestResult === RESULTS.BLOCKED) {
          showPermissionBlockedAlert();
        }
      }
    }
  }).catch((error) => {
    console.error("Error with iOS photo library permission:", error);
    tryIOSNativePermission(callback);
  });
}
async function tryIOSNativePermission(callback) {
  console.log("Trying iOS native permission fallback");
  try {
    const ImagePicker = await import("react-native-image-picker");
    if (ImagePicker && ImagePicker.requestMediaLibraryPermission) {
      ImagePicker.requestMediaLibraryPermission().then((granted) => {
        console.log("iOS native permission result:", granted);
        callback(granted);
      }).catch((error) => {
        console.error("iOS native permission error:", error);
        callback(false);
      });
    } else {
      console.log("No native permission fallback available, proceeding...");
      callback(true);
    }
  } catch (error) {
    console.error("Error with iOS native permission fallback:", error);
    callback(false);
  }
}
function showPermissionBlockedAlert() {
  Alert7.alert(
    "Permission Required",
    "This app needs access to your photo library to select and share images. Please enable photo library access in your device settings.",
    [
      { text: "Cancel", style: "cancel" },
      { text: "Settings", onPress: () => Linking4.openSettings() }
    ]
  );
}
function cameraPermission(callback = (isSuccess) => {
}) {
  if (!PERMISSIONS || !check || !request || !RESULTS) {
    console.warn("react-native-permissions not available for camera, trying native fallback");
    tryNativeCameraPermission(callback);
    return;
  }
  const permission = Platform21.select({
    android: PERMISSIONS.ANDROID.CAMERA,
    ios: PERMISSIONS.IOS.CAMERA
  });
  if (!permission) {
    console.error("Camera permission not supported on this platform");
    callback(false);
    return;
  }
  console.log("Checking camera permission");
  check(permission).then((result) => {
    console.log("Camera permission check result:", result);
    if (result === RESULTS.GRANTED) {
      callback(true);
    } else if (result === RESULTS.DENIED) {
      console.log("Camera permission denied, requesting...");
      return request(permission);
    } else if (result === RESULTS.UNAVAILABLE) {
      console.error("Camera permission unavailable - trying native fallback");
      tryNativeCameraPermission(callback);
      return;
    } else {
      console.log("Camera permission blocked or unavailable:", result);
      callback(false);
      showCameraPermissionBlockedAlert();
    }
  }).then((requestResult) => {
    if (requestResult) {
      console.log("Camera permission request result:", requestResult);
      if (requestResult === RESULTS.GRANTED) {
        callback(true);
      } else {
        callback(false);
        if (requestResult === RESULTS.BLOCKED) {
          showCameraPermissionBlockedAlert();
        }
      }
    }
  }).catch((error) => {
    console.error("Error with camera permission:", error);
    tryNativeCameraPermission(callback);
  });
}
async function tryNativeCameraPermission(callback) {
  console.log("Trying native camera permission fallback");
  try {
    const ImagePicker = await import("react-native-image-picker");
    if (ImagePicker && ImagePicker.requestCameraPermission) {
      ImagePicker.requestCameraPermission().then((granted) => {
        console.log("Native camera permission result:", granted);
        callback(granted);
      }).catch((error) => {
        console.error("Native camera permission error:", error);
        callback(false);
      });
    } else {
      console.log("No native camera permission fallback available, proceeding...");
      callback(true);
    }
  } catch (error) {
    console.error("Error with native camera permission fallback:", error);
    callback(false);
  }
}
function showCameraPermissionBlockedAlert() {
  Alert7.alert(
    "Camera Permission Required",
    "This app needs camera access to take photos. Please enable camera permission in your device settings.",
    [
      { text: "Cancel", style: "cancel" },
      { text: "Settings", onPress: () => Linking4.openSettings() }
    ]
  );
}
var init_PermissionsUtils = __esm({
  "bot-sdk/utils/PermissionsUtils.js"() {
    init_esm_shims();
    init_PermissionAlert();
  }
});

// src/index.tsx
init_esm_shims();
init_Constant();

// bot-sdk/theme/IThemeType.tsx
init_esm_shims();

// bot-sdk/templates/BotTemplate.tsx
init_esm_shims();
init_Constant();
import * as React86 from "react";

// bot-sdk/templates/AdvancedListTemplate.tsx
init_esm_shims();
import * as React19 from "react";

// bot-sdk/templates/BaseView.tsx
init_esm_shims();
import * as React3 from "react";

// bot-sdk/theme/ThemeContext.tsx
init_esm_shims();
init_Constant();
import React2, { createContext, useContext, Component } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// bot-sdk/theme/AppTheme.tsx
init_esm_shims();
var defaultTheme = {
  _id: "wsth-b578c51a-0518-57ad-bbb3-7f404a053528",
  streamId: "st-b0439232-9345-508f-a1fb-cfcb5099c1fa",
  __v: 0,
  activeTheme: true,
  createdBy: "u-e10dd737-167e-5e46-88d0-a2b55394f0f3",
  createdOn: "2023-11-28T09:33:19.921Z",
  defaultTheme: true,
  lastModifiedBy: "u-e10dd737-167e-5e46-88d0-a2b55394f0f3",
  lastModifiedOn: "2023-11-28T11:05:43.265Z",
  refId: "06ad9db9-fb35-5632-b9b1-7dabacc323b1",
  state: "published",
  themeName: "Default dark theme 2",
  v3: {
    general: {
      bot_icon: "url",
      size: "small",
      themeType: "light",
      colors: {
        primary: "#a37645",
        secondary: "#101828",
        primary_text: "#ffffff",
        secondary_text: "#1d2939",
        useColorPaletteOnly: false
      }
    },
    chat_bubble: {
      style: "rounded",
      icon: {
        icon_url: "icon-1.svg",
        size: "medium",
        type: "default"
      },
      minimise: {
        icon: "m-icon-1.svg",
        theme: "rounded",
        type: "default"
      },
      sound: "themeOne",
      alignment: "block",
      animation: "slide",
      expand_animation: "quick",
      primary_color: "#a37645",
      secondary_color: "#1d2939"
    },
    welcome_screen: {
      show: true,
      layout: "medium",
      logo: {
        logo_url: "/images/sc-small.svg"
      },
      title: {
        name: "Hello"
      },
      sub_title: {
        name: "Welcome to Kore.ai"
      },
      note: {
        name: "Our Community is ready to help you to join our best platform"
      },
      background: {
        type: "color",
        color: "#a37645",
        img: "https://picsum.photos/seed/picsum/200/300"
      },
      top_fonts: {
        color: "#ffffff"
      },
      bottom_background: {
        color: "#1d2939"
      },
      templates: [],
      starter_box: {
        show: true,
        icon: {
          show: true
        },
        title: "Start New Conversation",
        sub_text: "I'm your personal assistant I'm here to help",
        start_conv_button: {
          color: "#a37645"
        },
        start_conv_text: {
          color: "#ffffff"
        },
        quick_start_buttons: {
          show: true,
          style: "slack",
          buttons: [
            {
              title: "Contact Sales",
              action: {
                type: "postback",
                value: "Contact Sales"
              }
            },
            {
              title: "Free Trail",
              action: {
                type: "postback",
                value: "Free Trail"
              }
            },
            {
              title: "Support",
              action: {
                type: "postback",
                value: "Support"
              }
            },
            {
              title: "Hours of Operation",
              action: {
                type: "postback",
                value: "Hours of Operation"
              }
            },
            {
              title: "Kore.ai",
              action: {
                type: "postback",
                value: "https://kore.ai/"
              }
            }
          ],
          input: "button",
          action: {
            type: "postback",
            value: "Hello"
          }
        }
      },
      static_links: {
        show: true,
        layout: "carousel",
        links: [
          {
            title: "Kore.ai",
            description: "Kore.ai automates front-office and back-office interactions",
            action: {
              type: "url",
              value: "https://kore.ai/"
            }
          },
          {
            title: "Kore",
            description: "Kore.ai automates front-office and back-office interactions",
            action: {
              type: "url",
              value: "https://kore.ai/"
            }
          }
        ]
      },
      promotional_content: {
        show: true,
        promotions: [
          {
            banner: "https://picsum.photos/seed/picsum/200/300",
            action: {
              type: "url",
              value: "http://abc.com"
            }
          },
          {
            banner: "https://picsum.photos/seed/picsum/200/300",
            action: {
              type: "url",
              value: "http://abc.com"
            }
          }
        ]
      }
    },
    header: {
      bg_color: "#EAECF0",
      size: "compact",
      icon: {
        show: true,
        icon_url: "/images/avatar-bot.svg",
        //icon_url : "icon-1"
        type: "default"
      },
      icons_color: "#000000",
      title: {
        name: "Support",
        color: "#000000"
      },
      sub_title: {
        name: "Your personal assistant",
        color: "#000000"
      },
      buttons: {
        close: {
          show: true,
          icon: "/images/close-large.svg"
        },
        minimise: {
          show: true,
          icon: "url|icomoon"
        },
        expand: {
          show: false,
          icon: "url|icomoon"
        },
        reconnect: {
          show: false,
          icon: "url|icomoon"
        },
        help: {
          show: true,
          action: {
            type: "postback|url",
            value: "https://kore.ai",
            icon: "url|icomoon"
          }
        },
        live_agent: {
          show: true,
          action: {
            type: "postback|url",
            value: "https://kore.ai",
            icon: "url|icomoon"
          }
        }
      }
    },
    footer: {
      bg_color: "#EAECF0",
      layout: "keypad",
      compose_bar: {
        bg_color: "#fffffe",
        "outline-color": "#E5E5E5",
        placeholder: "Type a message"
      },
      icons_color: "#000000",
      buttons: {
        menu: {
          show: true,
          icon_color: "#000000",
          actions: [
            {
              title: "About",
              type: "postback",
              value: "About",
              icon: "url|icomoon"
            },
            {
              title: "Kore.ai",
              type: "url",
              value: "https://kore.ai/",
              icon: "url|icomoon"
            }
          ]
        },
        emoji: {
          show: true,
          icon: "url|icomoon"
        },
        microphone: {
          show: true,
          icon: "url|icomoon"
        },
        speaker: {
          show: false,
          icon: ""
        },
        attachment: {
          show: true,
          icon: "url|icomoon"
        }
      }
    },
    body: {
      background: {
        type: "color",
        color: "#FFFFFF",
        img: "https://picsum.photos/id/237/200/300"
      },
      font: {
        family: "Inter",
        size: "medium",
        style: "1|2|3"
      },
      user_message: {
        bg_color: "#a37645",
        color: "#FFFFFF"
      },
      bot_message: {
        bg_color: "#4B4EDE",
        color: "#ffffff"
      },
      agent_message: {
        bg_color: "#4B4EDE",
        color: "#0D6EFD",
        separator: "2",
        icon: {
          show: "true|false",
          icon_url: "icomoon|url"
        },
        title: {
          name: "Agent Support",
          color: "#1d2939"
        },
        sub_title: {
          name: "Agent support",
          color: "#0D6EFD"
        }
      },
      time_stamp: {
        show: true,
        show_type: "always",
        separator: "line",
        color: "#1d2939"
      },
      icon: {
        show: true,
        user_icon: false,
        bot_icon: true,
        agent_icon: true,
        avatar_position: "top"
      },
      buttons: {
        bg_color: "#a37645",
        color: "white"
      },
      bubble_style: "balloon",
      primaryColor: "#3f42d4",
      primaryHoverColor: "#de4bbc",
      secondaryColor: "#3639e6",
      secondaryHoverColor: "#b1b2f9",
      img: "6495705b0d5bbd027d2e39ad"
    }
  },
  version: "3.0.0"
};

// bot-sdk/theme/ThemeContext.tsx
var ThemeContext = createContext(void 0);
var ThemeProvider = class extends Component {
  state = {
    theme: this.props.theme || defaultTheme
  };
  componentDidMount() {
    if (this.props.theme == null) {
      this.fetchThemeFromDB();
    }
  }
  componentDidUpdate(previousProps) {
    if (this.props.theme && this.props.theme !== previousProps.theme) {
      this.setState({ theme: this.props.theme });
    } else if (this.props.theme === null && previousProps.theme !== null) {
      this.setState({ theme: defaultTheme });
    }
  }
  fetchThemeFromDB = async () => {
    try {
      const result = await AsyncStorage.getItem(BRANDING_RESPONSE_FILE);
      if (result && this.props.theme == null) {
        const savedTheme = JSON.parse(result);
        this.setState({ theme: savedTheme });
      }
    } catch (error) {
      console.log("Error fetching theme from local storage:", error);
    }
  };
  render() {
    const theme = this.props.theme === null ? defaultTheme : this.props.theme || this.state.theme;
    return /* @__PURE__ */ React2.createElement(ThemeContext.Provider, { value: theme }, this.props.children);
  }
};

// bot-sdk/templates/BaseView.tsx
var BaseView = class extends React3.Component {
  static contextType = ThemeContext;
  static propTypes;
  constructor(props) {
    super(props);
  }
  static defaultProps;
  isViewDisable = () => {
    return this.props.onBottomSheetClose ? false : !this.props.payload?.isLastMessage || false;
  };
  // protected getTemplateWidth = () => {
  //   const value = this.props?.theme?.v3?.body?.icon?.show
  //     ? normalize(50)
  //     : normalize(30);
  //   return windowWidth - value;
  // };
};
var BaseView_default = BaseView;

// bot-sdk/templates/AdvancedListTemplate.tsx
init_helpers();
import {
  Dimensions as Dimensions3,
  FlatList,
  Image as Image5,
  StyleSheet as StyleSheet6,
  Text as Text6,
  TouchableOpacity as TouchableOpacity5,
  View as View7
} from "react-native";

// bot-sdk/chat/components/UserAvatar.tsx
init_esm_shims();
init_Color();
init_helpers();
import * as React6 from "react";
import { Text, TouchableOpacity, View as View2, StyleSheet, Image as Image2 } from "react-native";
var {
  carrot,
  emerald,
  peterRiver,
  wisteria,
  alizarin,
  turquoise,
  midnightBlue
} = Color_default;
var styles2 = StyleSheet.create({
  avatarStyle: {
    justifyContent: "center",
    alignItems: "center",
    width: 40,
    height: 40,
    borderRadius: 20
  },
  avatarTransparent: {
    backgroundColor: Color_default.backgroundTransparent
  },
  textStyle: {
    color: Color_default.white,
    fontSize: normalize(16),
    backgroundColor: Color_default.backgroundTransparent,
    fontWeight: "100"
  }
});
var UserAvatar = class extends React6.Component {
  avatarName = "";
  avatarColor = "";
  static defaultProps = {
    user: {
      name: null,
      avatar: null
    },
    onPress: null,
    onLongPress: null,
    avatarStyle: {},
    textStyle: {}
  };
  setAvatarColor() {
    const userName = this.props.user && this.props.user.name || "";
    const name = userName.toUpperCase().split(" ");
    if (name.length === 1) {
      this.avatarName = `${name[0].charAt(0)}`;
    } else if (name.length > 1) {
      this.avatarName = `${name[0].charAt(0)}${name[1].charAt(0)}`;
    } else {
      this.avatarName = "";
    }
    let sumChars = 0;
    for (let i = 0; i < userName.length; i += 1) {
      sumChars += userName.charCodeAt(i);
    }
    const colors3 = [
      carrot,
      emerald,
      peterRiver,
      wisteria,
      alizarin,
      turquoise,
      midnightBlue
    ];
    this.avatarColor = colors3[sumChars % colors3.length];
  }
  renderAvatar() {
    const { user } = this.props;
    if (user) {
      if (typeof user.avatar === "function") {
        return user.avatar([styles2.avatarStyle, this.props.avatarStyle]);
      } else if (typeof user.avatar === "string") {
        return /* @__PURE__ */ React6.createElement(
          Image2,
          {
            source: {
              uri: user.avatar
            },
            style: [styles2.avatarStyle, this.props.avatarStyle]
          }
        );
      } else if (typeof user.avatar === "number") {
        return /* @__PURE__ */ React6.createElement(
          Image2,
          {
            source: {
              uri: user.avatar
            },
            style: [styles2.avatarStyle, this.props.avatarStyle]
          }
        );
      }
    }
    return null;
  }
  renderInitials() {
    return /* @__PURE__ */ React6.createElement(Text, { style: [styles2.textStyle, this.props.textStyle] }, this.avatarName);
  }
  handleOnPress = () => {
    const { onPress, ...other } = this.props;
    if (onPress) {
      onPress(other);
    }
  };
  render() {
    if (!this.props.user || !this.props.user.name && !this.props.user.avatar) {
      return /* @__PURE__ */ React6.createElement(
        View2,
        {
          style: [
            styles2.avatarStyle,
            styles2.avatarTransparent,
            this.props.avatarStyle
          ],
          accessibilityRole: "image"
        }
      );
    }
    if (this.props.user.avatar) {
      return /* @__PURE__ */ React6.createElement(
        TouchableOpacity,
        {
          disabled: !this.props.onPress,
          onPress: this.props.onPress,
          onLongPress: this.props.onLongPress,
          accessibilityRole: "image"
        },
        this.renderAvatar()
      );
    } else {
      this.setAvatarColor();
      return /* @__PURE__ */ React6.createElement(
        TouchableOpacity,
        {
          disabled: !this.props.onPress,
          onPress: this.props.onPress,
          onLongPress: this.props.onLongPress,
          style: [
            styles2.avatarStyle,
            { backgroundColor: this.avatarColor },
            this.props.avatarStyle
          ],
          accessibilityRole: "image"
        },
        this.renderInitials()
      );
    }
  }
};

// bot-sdk/templates/AdvancedListTemplate.tsx
import dayjs2 from "dayjs";
import "dayjs/locale/en";

// bot-sdk/components/CustomCheckBox.tsx
init_esm_shims();
import React7 from "react";
import {
  TouchableOpacity as TouchableOpacity2,
  View as View3,
  StyleSheet as StyleSheet2,
  Animated
} from "react-native";
var CustomCheckBox = ({
  style,
  boxType = "square",
  value,
  onValueChange,
  lineWidth = 2,
  hideBox = false,
  animationDuration = 0.5,
  onAnimationType = "stroke",
  offAnimationType = "stroke",
  tintColor = "#aaaaaa",
  onCheckColor = "#007aff",
  onFillColor = "transparent",
  onTintColor = "#007aff",
  disabled = false,
  // react-native-check-box compatibility
  isChecked,
  onClick,
  checkBoxColor,
  // Enhanced color customization
  selectedColor = "#007AFF",
  // Default blue
  unselectedColor = "#CCCCCC",
  // Default gray
  selectedBackgroundColor = "transparent",
  size = 24,
  borderWidth = 2
}) => {
  const isSelected = value !== void 0 ? value : isChecked || false;
  const animatedValue = React7.useRef(new Animated.Value(isSelected ? 1 : 0)).current;
  React7.useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isSelected ? 1 : 0,
      duration: animationDuration * 1e3,
      useNativeDriver: false
    }).start();
  }, [isSelected, animationDuration, animatedValue]);
  const handlePress = () => {
    if (disabled)
      return;
    if (onClick) {
      onClick();
    } else if (onValueChange) {
      onValueChange(!isSelected);
    }
  };
  const effectiveCheckColor = selectedColor || checkBoxColor || onCheckColor;
  const effectiveUnselectedColor = unselectedColor || tintColor;
  const effectiveSelectedColor = selectedColor || onTintColor || checkBoxColor;
  const effectiveSelectedBackground = selectedBackgroundColor || onFillColor;
  const effectiveBorderWidth = borderWidth || lineWidth;
  const effectiveSize = size;
  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [effectiveUnselectedColor, effectiveSelectedColor]
  });
  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["transparent", effectiveSelectedBackground]
  });
  if (hideBox) {
    return null;
  }
  const flatStyle = StyleSheet2.flatten(style);
  const {
    paddingLeft = 0,
    paddingRight = 0,
    paddingTop = 0,
    paddingBottom = 0,
    padding = 0,
    ...restStyle
  } = flatStyle || {};
  const outerContainerStyle = {
    paddingLeft: paddingLeft || padding,
    paddingRight: paddingRight || padding,
    paddingTop: paddingTop || padding,
    paddingBottom: paddingBottom || padding
  };
  const boxStyle = [
    styles3.container,
    {
      width: effectiveSize,
      height: effectiveSize,
      borderWidth: effectiveBorderWidth,
      borderRadius: boxType === "circle" ? effectiveSize / 2 : 4,
      opacity: disabled ? 0.5 : 1
    },
    {
      borderColor,
      backgroundColor
    },
    restStyle
    // Apply style without padding
  ];
  return /* @__PURE__ */ React7.createElement(View3, { style: outerContainerStyle }, /* @__PURE__ */ React7.createElement(TouchableOpacity2, { onPress: handlePress, disabled, activeOpacity: 0.7 }, /* @__PURE__ */ React7.createElement(Animated.View, { style: boxStyle }, isSelected && /* @__PURE__ */ React7.createElement(
    Animated.View,
    {
      pointerEvents: "none",
      style: [
        styles3.checkmark,
        {
          opacity: animatedValue,
          width: effectiveSize * 0.46,
          height: effectiveSize * 0.24,
          borderLeftColor: effectiveCheckColor,
          borderBottomColor: effectiveCheckColor,
          borderLeftWidth: Math.max(2, effectiveSize * 0.09),
          borderBottomWidth: Math.max(2, effectiveSize * 0.09)
        }
      ]
    }
  ))));
};
var styles3 = StyleSheet2.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#aaaaaa",
    backgroundColor: "transparent"
  },
  checkmark: {
    transform: [{ rotate: "-45deg" }]
  }
});
var CustomCheckBox_default = CustomCheckBox;

// bot-sdk/components/LazyPopover.tsx
init_esm_shims();
import React8, { Component as Component5 } from "react";
import { View as View4, StyleSheet as StyleSheet3, Modal, TouchableOpacity as TouchableOpacity3, Dimensions as Dimensions2 } from "react-native";
var LazyPopover = class extends Component5 {
  mounted = true;
  constructor(props) {
    super(props);
    this.state = {
      PopoverModule: null,
      isLoading: false,
      loadError: null
    };
  }
  componentDidMount() {
    this.loadPopover();
  }
  componentWillUnmount() {
    this.mounted = false;
  }
  async loadPopover() {
    if (this.state.PopoverModule || this.state.isLoading) {
      return this.state.PopoverModule;
    }
    this.setState({ isLoading: true, loadError: null });
    try {
      const PopoverModule = await LazyLoader.importModule(
        () => import("react-native-popover-view"),
        "popover"
      );
      if (this.mounted) {
        const Popover = PopoverModule?.default || PopoverModule?.Popover || PopoverModule || null;
        if (!Popover) {
          throw new Error("Popover component not found in module");
        }
        this.setState({
          PopoverModule: Popover,
          isLoading: false,
          loadError: null
        });
        if (this.props.onModuleLoaded) {
          this.props.onModuleLoaded(Popover);
        }
        return Popover;
      }
    } catch (error) {
      console.warn("Failed to load Popover:", error);
      if (this.mounted) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        this.setState({
          PopoverModule: null,
          isLoading: false,
          loadError: errorMessage
        });
        if (this.props.onModuleLoaded) {
          this.props.onModuleLoaded(null);
        }
      }
    }
    return null;
  }
  render() {
    const {
      fallbackComponent: FallbackComponent,
      loadingComponent: LoadingComponent,
      errorComponent: ErrorComponent,
      onModuleLoaded,
      ...popoverProps
    } = this.props;
    const { PopoverModule, isLoading, loadError } = this.state;
    if (isLoading) {
      if (LoadingComponent) {
        return /* @__PURE__ */ React8.createElement(LoadingComponent, null);
      }
      return /* @__PURE__ */ React8.createElement(DefaultLoader, { text: "Loading popover..." });
    }
    if (loadError) {
      if (ErrorComponent) {
        return /* @__PURE__ */ React8.createElement(ErrorComponent, { error: loadError });
      }
      if (FallbackComponent) {
        return /* @__PURE__ */ React8.createElement(FallbackComponent, { ...popoverProps });
      }
      return /* @__PURE__ */ React8.createElement(ErrorFallback, { error: `Popover unavailable: ${loadError}` });
    }
    if (PopoverModule) {
      return /* @__PURE__ */ React8.createElement(PopoverModule, { ...popoverProps });
    }
    return /* @__PURE__ */ React8.createElement(DefaultLoader, { text: "Initializing popover..." });
  }
};
var styles4 = StyleSheet3.create({
  fallbackOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)"
  },
  fallbackPopover: {
    position: "absolute",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxWidth: 200,
    minWidth: 100
  },
  fallbackArrow: {
    position: "absolute",
    top: -8,
    left: 20,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "white"
  }
});
var LazyPopover_default = LazyPopover;

// bot-sdk/utils/SvgIcon.js
init_esm_shims();
import * as React16 from "react";

// bot-sdk/assets/audio.tsx
init_esm_shims();
init_helpers();
init_Color();
import React9 from "react";
import Svg, { Path } from "react-native-svg";
var WIDTH = 17;
var HEIGHT = 17;
var Play = (props) => {
  let width8 = props.width || normalize(WIDTH);
  let height = props.height || normalize(HEIGHT);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React9.createElement(Svg, { width: width8, height, viewBox: "0 0 512 512" }, /* @__PURE__ */ React9.createElement(
    Path,
    {
      fill: strokeColor,
      d: "M405.2,232.9L126.8,67.2c-3.4,-2 -6.9,-3.2 -10.9,-3.2c-10.9,0 -19.8,9 -19.8,20H96v344h0.1c0,11 8.9,20 19.8,20c4.1,0 7.5,-1.4 11.2,-3.4l278.1,-165.5c6.6,-5.5 10.8,-13.8 10.8,-23.1C416,246.7 411.8,238.5 405.2,232.9z"
    }
  ));
};
var Pause = (props) => {
  let width8 = props.width || normalize(WIDTH);
  let height = props.height || normalize(HEIGHT);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React9.createElement(Svg, { width: width8, height, viewBox: "0 0 512 512" }, /* @__PURE__ */ React9.createElement(
    Path,
    {
      fill: strokeColor,
      d: "M224,435.8V76.1c0,-6.7 -5.4,-12.1 -12.2,-12.1h-71.6c-6.8,0 -12.2,5.4 -12.2,12.1v359.7c0,6.7 5.4,12.2 12.2,12.2h71.6C218.6,448 224,442.6 224,435.8z"
    }
  ), /* @__PURE__ */ React9.createElement(
    Path,
    {
      fill: strokeColor,
      d: "M371.8,64h-71.6c-6.7,0 -12.2,5.4 -12.2,12.1v359.7c0,6.7 5.4,12.2 12.2,12.2h71.6c6.7,0 12.2,-5.4 12.2,-12.2V76.1C384,69.4 378.6,64 371.8,64z"
    }
  ));
};

// bot-sdk/assets/boticons.tsx
init_esm_shims();
init_helpers();
init_Color();
import * as React10 from "react";
import Svg2, { Defs, G, Image as Image3, Path as Path2, Pattern, Rect, Use } from "react-native-svg";
var WIDTH2 = 17;
var HEIGHT2 = 17;
var HeaderAvatar = (props) => {
  let width8 = props.width || normalize(WIDTH2);
  let height = props.height || normalize(HEIGHT2);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React10.createElement(Svg2, { width: width8, height, viewBox: "0 0 36 36", fill: "none" }, /* @__PURE__ */ React10.createElement(
    Rect,
    {
      x: "1.25",
      y: "1.25",
      width: "33.5",
      height: "33.5",
      rx: "16.75",
      fill: "url(#pattern0)"
    }
  ), /* @__PURE__ */ React10.createElement(
    Rect,
    {
      x: "1.25",
      y: "1.25",
      width: "33.5",
      height: "33.5",
      rx: "16.75",
      stroke: "white",
      "stroke-width": "1.5"
    }
  ), /* @__PURE__ */ React10.createElement(Defs, null, /* @__PURE__ */ React10.createElement(
    Pattern,
    {
      id: "pattern0",
      patternContentUnits: "objectBoundingBox",
      width: "1",
      height: "1"
    },
    /* @__PURE__ */ React10.createElement(Use, { xlinkHref: "#image0_11743_8911", transform: "scale(0.003125)" })
  ), /* @__PURE__ */ React10.createElement(
    Image3,
    {
      id: "image0_11743_8911",
      width: "320",
      height: "320",
      xlinkHref: {
        uri: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAEBAQEBAQECAgECAgICAgMDAgIDAwQDAwMDAwQHBAUEBAUEBwYHBgYGBwYLCAgICAsMCgoKDA8ODg8TEhMZGSEBAQEBAQEBAQICAQICAgICAwMCAgMDBAMDAwMDBAcEBQQEBQQHBgcGBgYHBgsICAgICwwKCgoMDw4ODxMSExkZIf/CABEIAUABQAMBIgACEQEDEQH/xAAeAAEAAgIDAQEBAAAAAAAAAAAACQoGBwQFCAMBAv/aAAgBAQAAAAC5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGPRTxeeK9Nfxuv2nKHK13oAAAARNVyNJgN42M5ZAAAAHHrUQrAAmrsq8gAAAFaGFUABNZZcAAACJmq6AALUssYAAB0VIXRwAA3Zd7yEAABEPVvAABaPl5AAAVRYsQAASm2uwAAFHLQgAP5xnG+o4f7smwT79kR7YAAKBHXABjOAcQPrKW2rN1IyAAKBPWgH7r3EAPrKWJTZ1vqAAo46FANfYgAyeSkJTZ2wAFUSLIBjOtQDdfuUFhCRgACIereB+ac4YB7V32DaVr3uQAY9SE0mDF9bgGRyQ8wCwBJQABE1VcBrPGwD21vYBIFYmAAVo4Uw05wgHon2OAbdtlgAOPWrhTGkPwD0V7C+gBzbjYAAiarm6OaR/kMi9cb2ADl3HQAA6KKSL2IzXLIth7p3hzQAbetlAAAK7MfoAAJBLEgAACNiv8AAAAsAyTgAAOmqhatAAG1bX3agAAEdFe4AAWD5GQAAAgkiyAASmztgAAA+UFMWQAJTZ1vqAAAAjmhF1UA2lN/IuAAAAHUx3+AfLGrf62j6k9/yHdyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//xAAdAQEAAgIDAQEAAAAAAAAAAAAACAkFBwIDBgEE/9oACAECEAAAAN8AAAAAAAAAABKOce6WlYORdAAsYnQCC1dAASiteAVRRcAFwu+wGhaeQBffkQxWD/F16Ph5HQBffkR5zBD86G8DwLht9GL8mOHUVpxzBKO108d+AdHw0rViBYvOl4HidfWMdSwAlFOP3PLh1/Ax9K4AtO3UA0rViAJF2WgK0Y6gBPCZAIbQQAAkVMTbP3UsPI6AAAAAAAAAAB//xAAdAQEAAgMBAQEBAAAAAAAAAAAABwgFBgkEAQID/9oACAEDEAAAAIPAAAAAAAAAACFa1Rykays1AAVIrMCzNtwAhWjIC8s1gCgEXAJRv+AOXXkDP7VlGHs7NwDl15Buu1n84TWht+BQCLjPyCMLFJfGbwQpRoknLiNNaJV6FgVIrMl39mm6CPb1TAQrWr2fMTputh7OqgA56RUAlXoWAIQocAvlNwAVAq8C0NvwAIRrFG32R7OTgAAAAAAAAAAH/8QAQhAAAQMCAgYFCAcHBQEAAAAAAQIDBAUGBxEACAkSIWETMEBRcRQiMTJBQlKBFSAjQ3KRkhAlM1NzgqEkRGNwojX/2gAIAQEAAT8A/wC+7ru61LDoU2p1u5YFIp0cZvzpkhuNHR+JbhAGemOG2N1fcP1z4dp0Ofec9olKZCP9BTN4f8zoK1/2oyPfpibte9be93H0UifR7TjK4IRAhpff3e5TszpuPNITpdmtHrIXy66qq47XbMC/SyqqSUsfJpCggfIaT6xV6qpSpVUkyVE5lTrinCT35qJ0g1WqUte/FqUiMr4mnFNn80kaWlrS6ydiLQaTjvdsJA+4TVJKmOHe0tRQfy0wz2v2tvZT0ZFYn0e7IqSAtE6GiO+UD2Idh9Fx5qCtMD9sbq+YgLixbsok+ypqvv151Cmk/wBZlIcSTzRkO/S2Lqtq9aFT6nR7hhVSmy0b8WfEeRIjup70LbJB7drhbVXDPAp6q0Gz2Yt23S2Ch54LKqTAd7nnGyC8se1DZ8VA6Y2aw+MesPcjlUu6+ZdUdCyY0Uq6OHFB92OwjJDY5gZn2nqcE9Y7GrV3rnl9o39NpRWsKkwwQ7Ck5cMn2HM218OAJGY9h01Pdqrhjjo/TaBeDEe0rodIbjvKc/dVQcy+7cX/AAHFfA5w7lEntc2dCpkKZJkzWo8aO0t2RIdWENtNoG8pa1KyCUpAzJOmv9tPq7iVMrVnYdVt6BbSCpmpXEyVNyqr7Chg8C1H5jzl9bqAbT6uYazKDZuIlZcnW0tQZp1xvKW7LpZUfNRIUSS5HH6m/DSDOhVOFDkxpjUiNIaQ7HktLDjTraxvJWhScwUqBzBHadp9r/zMSa5WcO7MrykWzBcUzcdSZJSapLaWQqOhXtjtkeC1cuv2X+v7Lw1rdGw6vGtqXbc90M25UnlZ/RcpxXCOtR/27pPD4Fcu0bVbXBfwKwxYs+gVMtXRdsdxL0hsjpKfSfUdd5OP8W0ct4gggdh2VeuE/jrhk9Z9eqnSXTaUVAZfWc3KhSQQ228e9bJIbWfwns113PQ7Ktm4axU6giJTaXCelzpK/Vajx0Fxaz4Aaax2Nlc1iMar+u+fvoNVmkw4qjn5NCa+zYYGXDzGwASPScz2HV4xsuTV4xjsa7aY4ou0qWkyowOSZUNzzH46uTiCQO45HS0LroV92pbVapkwSKbV4EeZBf8A5keS2HEK5Zg9l2xuOC8P9XyiWnElbs69Z+5I7xTaeUvO+BU4UJ5jPsexyxvXiBq+1u05k8uT7Mn7kdKjmr6Mn5us/oWFp5DLsu19xMevXW3n0hEkqi2nR4UFCAc0B+Qjyx1Q5npQk/h7HshMTXLI1t6fSFyN2LddHmQFoPq9OwjyxpXj9kUj8XZdaS7V3zrJY71bf3kTbtqimDnnkwiSpDQ+SAB1rrrTCCpbgQkekk5DSbdkFjeS0guq7/VTpJuqqvZhCkNA/CMz+Zz0dqVQeJKprp/uOWhUpR4qJ0ClJ9CiNMJsQbsw7xIsisUu4ZUGbAqTDjElpwpWg74BI+RI0sTaV6yFqusCpzKZcUdJAWmXFQw8Uj4XIvR8eagdMJ9pvgxeSmI9x0qZastX3y85sE8P5jSQsE80ZDv0oNw0G66TDn0ytxKjBkp3mJkZ1LzLie9C0Eg9iq05dUqlTkqB3pD7jqvFxRV1lVuaPCKkNAOud/up8e/SZPlz3N514q7h7B4D60d0sPsr9qFhQ+R/bhVjhingpVvK7avGVTypYL8UHpIr+X81leaF+JGY9mmrPtDbCxbdgUe5mmbbuBwhDLql/u6avL3HFfwln4F8O5RPYaxAXSqtVIqkkKjSXWlA+kFtRT1RKUJJJyA4kn0AaVy41yCtphZS2OClj0q8OXUMNF55lA99YT+Z+rqba/VWsSXR7XvWqLl0Fag1BrbqlOSIG8eCHlHMrYH5o8NIkuLPixn2JLbzD7aXGXm1BaHELGYUkpzBBBzBHX60dpP2JrIY7UlbBbEO7KoGU97C5KltH5oIPVXHXDIWuO0v7NJycUPeI9nh1NlQDU7vthjLMOTmAr8IWCT+X1tQTXHk2LVaVZFz1UqoUxwN0Se4f/nyHFcGVk/cuE/2K5dfte8MnLI1t6hV0R92LddHhz0LHq9OwjyN1Pj9kFH8XU3NVTCjBpCsnXRxPwp6rASjKqN9tSCglEGO44T7N5Y6NI/9Z/X2eesw7i5Ybts1ef0lwW4wgNOqObkymghCHT3raJCF/I9dtjcD14gavtDuyJALlQsyfvyVJGavoyfk09+hYQrkM+odWhlDi1KASkEqPcBpUJi58x91XvK4DuHsHVav1tmlWrJnuIycqLuaf6LWaU/mSfr4K4q1zBXE60rkgLUV0+SDIYByEiMvzXWVcloJHI8dLauKk3dbtCqsCUH4VShsyojo99l9AWg/MHrbvtShX3aly0WpwxIptXgSIc5j+ZHktltaeWYOmsPgncmrxjJfNo1NtRdpUtQiySMkyobnnsSE8nEEHkcx9e7JnQQENA8Xjx/Cnj1Vo25Juy46XAazBfcAcWPcbHFSvkNIMKNTocSOy0EMsNpbaQPdSgZAdRsyMWF3lgzVrdkzCuZa8zdZCjmryCXm41+lYWnkMuu2qup69jrhozeNBpgdum04qy8ygZu1Ckglxxkd62SS4gfiH17qkF6qKSDwaSAPE8T1WB9gKtqjKqEpkpmz0gpSRxaY9IHir0nqdmtfi7U1kIVOU9kxcdMkw1JPq9MynyptXj9mUjx6/af6gcvDWt1nEWzaIpdtT3S9cVMZGf0VKcVxkNpH+3cJ4/Arl9apO9NUJqu91X5Z9TgvhY5WJMarVGKRDaIVEZVw6ZYPBRHwD/J6rAC412ljjhFUQ5upi3HT1OnvaU+lLg+aSevmwYVThTI0mE1IjSGltSI7qAtt1tY3VIWlWYUlQORB01/9mDXMNptevLDujOTrZWovVK3GEqdl0sqPnLjpAJcjj9SPD6qlbylHvPUYW4MSaw5GqFXjlqGCFMxFZhb/AHFfcj/J0aabZbbQhtKUISEpQkABIHoAHVUyYunVGnyEqIUw+hxJHpzQoK4dh1wdlThjjo9U6/Z78e0rpdKnJDKW/wB1VBzL7xtH8BxXxt8O9JOmNmrjjVq71zyC7rBm0orWUxphAdhScvaw+3m2vhxIBzHtH7VJ3FKHcfrW5adwXZMDECmuPKz89eWTaOa1HgNLAwQotsqZlVBSJ80cUpyzYaV3pB9Y8z1lPiLqE+Cwn0vPIbHis5diua1bZvWh1CmVi3oVUp0tG5Kgy2USI7qe5aHAQdMcNjlq+YgrkS7TrU+ypyvuEZ1Cmk/0XlBxJPJeXLTEzZBa29lPSVUeBR7sipJKFwZiI75QPatqZ0WR5JKtL/wmxJw9uq4KZWLHqdPmQpLjchh2OsFtYPoJGY0dYeZOS2VoPMEaNMPvkBDK1/hBOkCyrvqakhi2ZzmfoUGVhP6iMtKNgJflSKC+1Hgo9pdcClfJLe9pber9alLLTk6S7UHRxKT9kz+kcT8zpBgQaXGbYjQ2o7KR5jTaQhI+Q63V+txV2454Q00IzTKuOnpdGWf2SX0qcPySD2XaU2Iu1dZCbUkM5MXFTIsxKh6vTMp8lcHj9mFHx7Hs1LEdurWQh1IsEx7dpkqWtfpT0z6PJW0+P2hUPDsu04wnN5YM0m4o0MuTLXmbz5SMz5BLybd/SsIVyGfY9mRhMqzcGKrcUhjdl3VM32eUGEVNN+BKys8xl2W5bepF3W7XaVPih6FUob0WW0ffZfQULHzB0xrwpreCuJ1223PQorp8kiO+RkJEVfnNPJ5LQQeR4dhwPwrq2NeKdnW3E30moSgJT4GfQRW/Ped/sQCR3nhpb1BpNq0GiUyBDRGg0+I1GiMJ9VtllIQhI8AOzbQzVmdxcsNFzUen9JcFuMLLrSBm5MpwzWtod6miStHzHYdnnqzu4SWE7c1YgFuv3GwhTTKwN+FTvWbRyW766+W6O0a/mpxJsWrVS97YpZXQpjhcrcBsZ/R8hw8XkAfcrJ4/Arl1+oLqbyr5q1KvW56QU0KGsO0SC6Ckz5DagUvLHtYQR/eeXaZcSLPiyWH4zbzD7am3mXEhaHELGRSoKzBBByIOmuTqC1axpVXuiyqUuXQVEuzqG0lTkiASeK2EjMrYH5o8Ot1ONQSrX3JpVz3tS3IdCQQ5AojgLcioe0LeHAts/wDpekSJFgRYzDEZtlhhtLbLLaQhDaEDIJSE5AAAZADtesxs87Cxbdn1i2XGLcuBwlb7QR+7pq8vfbT/AAln40cO9JOmKuB+KeClW8kuWzpVPKlkMSiOkiv5fynkZoX4A5j29ThVgpidjVXEQLbtKTUHAoB+QBuRo4PvPOqyQgeJzPs01Z9npYeEbkCsXM4xcdwN5KbaKM6dCc72kLALqx7Fr+QHbq9b1BuqkzIFTokSowZKCmREktJeZcT3KQsEHTFnZkYMXkp+RbtVmWrLVxDKM5sEn+m6oLBPJeQ7tL72amsharr5pkOmXFHBO4uJKQw9uj4m5XR8eSSdLj1fsc7SUsVLCG44qRnm6qnvqa4dziUlJ0l0+fAVuvwXmFfC4goP+dIdMqNRWEx6e8+onIBtClknu80aW3q/45Xc60mnYRXHJCyMnRAfSz83FpCR8zpYmzW1kLrWyqowqZbjB4qVMlJee3eTcXpOPJRGmFGzHwZs1cOTcVVmXRMQQosr/wBJAzH/ABNkrV815Hu0t62rdtGkRYFKoUOmwmBk1EisoYZR4IQAB/35/8QANxEAAgECAggCCAUFAQAAAAAAAQIDBAUGEQAHCBIhMDFRIEETFBUiI3GBkRBgYXKCJDNSkqKh/9oACAECAQE/APyDqq2WMaY+ipqy4ObNbHAZHkTOpmU+ccZyyB7tphHZp1Q4SiiywwlxnXrUV39QWP7Dkg+g0oLPabXGqUtrp6dR0WKNYwP9QNK+z2m6xlKq101Sh6rLGsgP0YHTF2zTqgxbHLnhhLdOw4VFCfVyv8Bmh+q6a1NlfG2AoqqsoH9s22MFneJCtTCg85I+OYHdc+ds3bN1LbqagxBiC3iSqkAkt1ukXNYFPESyqernqAenz8e0js301wpbhiDD9AI6qMGS426MZLOo4tLEB0cdSPP58zZX1VxY9xs9fWUokttm3JXRhmk1Sx+HGe4GW8eTtT6qosA40S4UdMEtt5LyIijJYaleMiDsDnvDl7NOEY8JaoMMD0QWe4oa6oP+RqOKfZAo5O0thGPFuqHE49FvT25PXqc+amn4v90zHLtFBHarTa6VBktNTxxKOwjUKPFV3WGAlV99v/BpNc6ybP4u6Oy8NGd3PFydJESaKWN0DJIpV0PFWU8CCPMHTE+z7quxNHLnh5aCY9J6P4BH8B7n3GmsjZwxdgqKoqqJ/atAmZd41IniUebx8cwO68mz18d0tNrqkbNamnjlU9xIoYeG5XIsWjjbIdGYefj1+ag6eup6292OiCVKAyV9BGMlmUcTJGB0fuPPkbNOLo8W6ocMH0u9PbkNDUDzU0/BPumR8F1qjTwboPvPw+Q8LnJT4No/VtHgrFiV1LThLfdSzogGSxTji6DsDnvDx7LGtWLAONHt9ZUhLbeSkbuxyWGpXhHIewOe6fBc5vTVkvHgvuj6eFzvHwbQOGI8TarsQ/DzmoEFZAfMGDi33TMcjZu2kaa4Utvw/iCvEdVGBHbrjI2Szr0WKUno46Anr8/xdt93Pc+Bm8N2okuNtuFOy5rPBJGw/R13eTqr2p8bYBipqOvT2zbY8lRJXIqYUHlHJxzA7NphHaW1QYtjiyxOlunbrT1w9XK/zOaH6NokkUyI8cqujAFHUhlZTxBBHUH8N9e+hfe8V1rUtttuFQxyWCCSRj+iLvcvZ+xPHibVdh4+lzmoU9TnHYwcF+6ZcnaCxOmGNV2IcpAJq9RRwDuZ+D/8Anl7OOsmPBWLHoqqo3LfdSsbOTksU44I57A57p5O0frHixri5KKlqN+gtW9GjA5rLOf7jjuBlujmagtflPXU9DY73WhKlAI6CvkOSzDoI5Cej9j5+PX5r8p6KnrbJY60PUuClfXRnNYVPAxxkdX7ny52rjaOxdguOmpa1PatAmSokjZTxKPJJOOYHZtML7QOq7E6R5YhSgmPWCs+AR/M+4fodKK7Wy5IGp7hBOp6NHIrj/nPSsu1rtyM1RcYKdR1aSRUA/2I0xPtA6rsMRyZ4hSvmHSCj+OSf3j3B9TprJ2j8WY1jnpaFDare4IZI2znlXs7jLIHsv5C/8QANREAAgECAwQHBwQDAQAAAAAAAQIDBAUGBxEAITFRICIjMEFhoRIUJTJCgqIQFVJxE2CRJP/aAAgBAwEBPwD/AEHG+d2HcLSTU9IouFYu5lRtIYzyZ/EjkNr9nHj6/O/xpqSI8IqbsgPuHW9dqq4V9cxaatmmJ4l3Ln12pbhX0LhoK2aFhwZHKH02sOcWPrC6fGmq4xxiqe2B+49b12wRndhvFMkNPVL+31jaBVdtYZG5I/PyPfZv5vzVc1VarVVlYUJSrrEO+Q+KIR9PM+PTyfzempJqW1XWqLwOQlJVud8Z4BHJ+nkfDvM7sbyYXw2tLTzFay4e0isD1o4R87DzPAdzkjjh8UYdakqJi1ZbwqMx4yQn5G8yOB7vOO/PfsfXrr6xUjCmiHIRbm/LXucnL+9hx9ZevpHVt7tKOYl3L+Wnd3Cqeur62Zjq00zuT5udelb7BVVYDOf8SefzH+htTWO20wHYBz/J9+yRRxjqxqv9DTZ113g6MN6sOII4EHbD+dGYNgdPjTVkQ4xVXbA/cet67YGzyw1iuSGnql/bq1tAquwMMjclfwJ5HubhStRV9bCw0MMzoR5odOjZLIqKk0yasd6IfDzPQlcRRyMfpUn/AJ+uTmcc9LNS2m7VReBiEo6xzviPAI5P08j4dxnFYXsOPr12ekVW3vMJ5iXe35a9CwUHvdV7bLqkW/8AtvAdHEFUKW11G/rSdRfu4+nQyMx0+KsONSVM/t1tuCozHjJCfkc8yOB6ed2B3xTh1aqnhLVlv9p1UcZIT86jmRxHQsdMKa2wbt7j2z93RxJchWVgRG1ji3DzbxPQyYxA9gzBsvX0irG92mHMTbl/LTuM38oJqSerutqpS8LkvV0iDfGeJdAPp5jw/WJBHHGv8VA/50L/AH8IrwQPqx3SSD6fIdG3VTUNfRTg6GGZHB80bXucb5I4cxTJPUUrft9Y2pZkXWGRubpz8xtfsnMf2F3+CtVxjhLTdsD9o63psja7juYbmU8VI4gjZ5YowS0ir/Z02qsQWulB/wDQJD/FOttc8SVdaCkY/wAUZ8AesR5npW6laur6GBRq00yIo83YDu86LA9gzBvfZ6RVjCphPMTb2/LXucl8Pvf8wbL2esVG3vUx5CHev5ad3nlgWTFWG1q6aEtW24M6qOMkJ3ug8xpqO5yMwNJhXDLVVRD7NbcfZd1I60cIHUU8ieJ7zOTJyelnq7taaUvA5L1lGg3xtxLoB9PMeHTycycmq56S7XalKQIQ9HRuN8p4h3B+nkPHvsdZG4axVJPU0jft1a+9mRdYZG5sm7QnmNr/AJL5g2B3+CNWRDhLS9sD9o63ptVW6voXKz0M0LDiroyH12pbbX1zhYKKaZjwCIzn02sGTGYN/eP4I1HEeM1T2IH2nrem2BMjMN4Ukgqathca1CCrOukMZ5qm/U+Z/wBC/9k="
      }
    }
  )));
};
{
}
var UpSolid = (props) => {
  let width8 = props.width || normalize(WIDTH2);
  let height = props.height || normalize(HEIGHT2);
  let strokeColor = props.color || Color_default.black;
  let style = props.style;
  return /* @__PURE__ */ React10.createElement(
    Svg2,
    {
      style,
      width: width8,
      height,
      viewBox: "0 0 24 24",
      fill: "none"
    },
    /* @__PURE__ */ React10.createElement(
      Path2,
      {
        d: "M18.6806 13.9783L15.4706 10.7683L13.5106 8.79828C12.6806 7.96828 11.3306 7.96828 10.5006 8.79828L5.32056 13.9783C4.64056 14.6583 5.13056 15.8183 6.08056 15.8183H11.6906H17.9206C18.8806 15.8183 19.3606 14.6583 18.6806 13.9783Z",
        fill: strokeColor
      }
    )
  );
};
var RightSolid = (props) => {
  let width8 = props.width || normalize(WIDTH2);
  let height = props.height || normalize(HEIGHT2);
  let strokeColor = props.color || Color_default.black;
  let style = props.style;
  return /* @__PURE__ */ React10.createElement(
    Svg2,
    {
      style,
      fill: strokeColor,
      width: width8,
      height,
      viewBox: "0 0 24 24"
    },
    /* @__PURE__ */ React10.createElement(Path2, { d: "M5.536 21.886a1.004 1.004 0 0 0 1.033-.064l13-9a1 1 0 0 0 0-1.644l-13-9A1 1 0 0 0 5 3v18a1 1 0 0 0 .536.886z" })
  );
};
var Left = (props) => {
  let width8 = props.width || normalize(WIDTH2);
  let height = props.height || normalize(HEIGHT2);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React10.createElement(Svg2, { width: width8, height, id: "Capa_1", viewBox: "0 0 34.075 34.075" }, /* @__PURE__ */ React10.createElement(G, null, /* @__PURE__ */ React10.createElement(G, null, /* @__PURE__ */ React10.createElement(
    Path2,
    {
      fill: strokeColor,
      d: "M24.57,34.075c-0.505,0-1.011-0.191-1.396-0.577L8.11,18.432c-0.771-0.771-0.771-2.019,0-2.79\n                L23.174,0.578c0.771-0.771,2.02-0.771,2.791,0s0.771,2.02,0,2.79l-13.67,13.669l13.67,13.669c0.771,0.771,0.771,2.021,0,2.792\n                C25.58,33.883,25.075,34.075,24.57,34.075z"
    }
  ))));
};
var Right = (props) => {
  let width8 = props.width || normalize(WIDTH2);
  let height = props.height || normalize(HEIGHT2);
  let strokeColor = props.color || Color_default.black;
  let style = props.style;
  return /* @__PURE__ */ React10.createElement(
    Svg2,
    {
      fill: strokeColor,
      width: width8,
      height,
      id: "Layer_1",
      style,
      viewBox: "0 0 492.004 492.004"
    },
    /* @__PURE__ */ React10.createElement(G, null, /* @__PURE__ */ React10.createElement(G, null, /* @__PURE__ */ React10.createElement(
      Path2,
      {
        d: "M382.678,226.804L163.73,7.86C158.666,2.792,151.906,0,144.698,0s-13.968,2.792-19.032,7.86l-16.124,16.12\n			c-10.492,10.504-10.492,27.576,0,38.064L293.398,245.9l-184.06,184.06c-5.064,5.068-7.86,11.824-7.86,19.028\n			c0,7.212,2.796,13.968,7.86,19.04l16.124,16.116c5.068,5.068,11.824,7.86,19.032,7.86s13.968-2.792,19.032-7.86L382.678,265\n			c5.076-5.084,7.864-11.872,7.848-19.088C390.542,238.668,387.754,231.884,382.678,226.804z"
      }
    )))
  );
};
var ThreeDots = (props) => {
  let width8 = props.width || normalize(WIDTH2);
  let height = props.height || normalize(HEIGHT2);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React10.createElement(Svg2, { width: width8, height, fill: strokeColor, viewBox: "0 0 16 16" }, /* @__PURE__ */ React10.createElement(Path2, { d: "M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" }));
};

// bot-sdk/assets/headerIcons.tsx
init_esm_shims();
init_helpers();
init_Color();
import * as React11 from "react";
import Svg3, { Path as Path3 } from "react-native-svg";
var WIDTH3 = 17;
var HEIGHT3 = 17;
var HeaderHelp = (props) => {
  let width8 = props.width || normalize(WIDTH3);
  let height = props.height || normalize(HEIGHT3);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React11.createElement(Svg3, { width: width8, height, viewBox: "0 0 20 20", fill: strokeColor }, /* @__PURE__ */ React11.createElement(
    Path3,
    {
      d: "M7.11956 8.09317C7.11956 5.60254 9.59056 4.46819 11.41 5.36853C12.5593 5.93725 13.26 7.30009 13.0294 8.41579C12.8581 9.24476 12.4996 9.72966 11.7763 10.3211L11.4973 10.5424C10.791 11.0964 10.5927 11.3836 10.5927 12.0489C10.5927 12.3713 10.3313 12.6326 10.0089 12.6326C9.68653 12.6326 9.42516 12.3713 9.42516 12.0489C9.42516 11.0017 9.77624 10.4383 10.6297 9.7413L10.905 9.52313C11.5325 9.02974 11.772 8.73156 11.8861 8.17946C12.0071 7.59409 11.5743 6.75251 10.8922 6.41495C9.78568 5.8674 8.28709 6.55535 8.28709 8.09317C8.28709 8.41558 8.02573 8.67694 7.70332 8.67694C7.38092 8.67694 7.11956 8.41558 7.11956 8.09317Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React11.createElement(
    Path3,
    {
      d: "M10.7681 14.227C10.7681 14.62 10.4496 14.9385 10.0566 14.9385C9.66369 14.9385 9.34516 14.62 9.34516 14.227C9.34516 13.8341 9.66369 13.5156 10.0566 13.5156C10.4496 13.5156 10.7681 13.8341 10.7681 14.227Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React11.createElement(
    Path3,
    {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M10.0002 1.11133C5.09102 1.11133 1.11133 5.09102 1.11133 10.0002C1.11133 14.9094 5.09102 18.8891 10.0002 18.8891C14.9094 18.8891 18.8891 14.9094 18.8891 10.0002C18.8891 5.09102 14.9094 1.11133 10.0002 1.11133ZM10.0002 2.4282C14.1821 2.4282 17.5722 5.81831 17.5722 10.0002C17.5722 14.1821 14.1821 17.5722 10.0002 17.5722C5.81831 17.5722 2.4282 14.1821 2.4282 10.0002C2.4282 5.81831 5.81831 2.4282 10.0002 2.4282Z",
      fill: strokeColor
    }
  ));
};
var HeaderReconnect = (props) => {
  let width8 = props.width || normalize(WIDTH3);
  let height = props.height || normalize(HEIGHT3);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React11.createElement(Svg3, { width: width8, height, viewBox: "0 0 14 14", fill: "none" }, /* @__PURE__ */ React11.createElement(
    Path3,
    {
      d: "M12.8333 5.83333C12.8333 5.83333 11.6638 4.23979 10.7136 3.28898C9.76343 2.33816 8.4504 1.75 7 1.75C4.1005 1.75 1.75 4.1005 1.75 7C1.75 9.89949 4.1005 12.25 7 12.25C9.39347 12.25 11.4129 10.6483 12.0448 8.45833M12.8333 5.83333V2.33333M12.8333 5.83333H9.33333",
      stroke: strokeColor,
      "stroke-width": "1",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }
  ));
};
var HeaderClose = (props) => {
  let width8 = props.width || normalize(11);
  let height = props.height || normalize(14);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React11.createElement(Svg3, { width: width8, height, viewBox: "0 0 384 512", fill: strokeColor }, /* @__PURE__ */ React11.createElement(
    Path3,
    {
      d: "M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z",
      fill: strokeColor
    }
  ));
};
var HeaderLiveAgent = (props) => {
  let width8 = props.width || normalize(14);
  let height = props.height || normalize(14);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React11.createElement(Svg3, { width: width8, height, viewBox: "0 0 512 512", fill: strokeColor }, /* @__PURE__ */ React11.createElement(
    Path3,
    {
      fillRule: "evenodd",
      clipRule: "evenodd",
      d: "M 124.0 391.0 Q 144.0 377.0 168.0 385.0 Q 208.0 400.0 256.0 400.0 Q 351.0 397.0 407.0 350.0 Q 463.0 302.0 464.0 240.0 Q 463.0 178.0 407.0 130.0 Q 351.0 83.0 256.0 80.0 Q 161.0 83.0 105.0 130.0 Q 49.0 178.0 48.0 240.0 Q 48.0 289.0 84.0 329.0 Q 97.0 344.0 96.0 365.0 Q 93.0 392.0 84.0 414.0 Q 110.0 401.0 124.0 391.0 Z M 21.0 432.0 Q 24.0 428.0 26.0 424.0 Q 43.0 398.0 48.0 361.0 Q 1.0 309.0 0.0 240.0 Q 1.0 182.0 35.0 135.0 Q 69.0 88.0 127.0 60.0 Q 184.0 33.0 256.0 32.0 Q 328.0 33.0 385.0 60.0 Q 443.0 88.0 477.0 135.0 Q 511.0 182.0 512.0 240.0 Q 511.0 298.0 477.0 345.0 Q 443.0 392.0 385.0 420.0 Q 328.0 447.0 256.0 448.0 Q 200.0 448.0 152.0 430.0 Q 133.0 444.0 98.0 461.0 Q 75.0 471.0 47.0 477.0 Q 47.0 477.0 46.0 477.0 Q 46.0 477.0 45.0 477.0 Q 39.0 479.0 32.0 479.0 Q 32.0 479.0 32.0 479.0 Q 31.0 479.0 31.0 479.0 Q 24.0 480.0 16.0 480.0 Q 5.0 480.0 1.0 470.0 Q -2.0 460.0 4.0 453.0 Q 11.0 447.0 16.0 439.0 Q 18.0 436.0 21.0 432.0 L 21.0 432.0 Z M 256 140 c 13.3 0 24 10.7 24 24 v 84 h 56 c 7.1 0 10.7 8.6 5.7 13.6 l -80 80 c -3.1 3.1 -8.2 3.1 -11.3 0 l -80 -80 c -5 -5 -1.4 -13.6 5.7 -13.6 h 56 v -84 c 0 -13.3 10.7 -24 24 -24 z",
      fill: strokeColor
    }
  ));
};
var HeaderLeft = (props) => {
  let width8 = props.width || normalize(WIDTH3);
  let height = props.height || normalize(HEIGHT3);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React11.createElement(Svg3, { width: width8, height, viewBox: "0 0 24 24", fill: "none" }, /* @__PURE__ */ React11.createElement(
    Path3,
    {
      d: "M14.3999 18L8.3999 12L14.3999 6",
      stroke: strokeColor,
      "stroke-width": "1.67",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }
  ));
};
var HeaderMinimize = (props) => {
  let width8 = props.width || normalize(14);
  let height = props.height || normalize(14);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React11.createElement(Svg3, { width: width8, height, viewBox: "0 0 448 512", fill: strokeColor }, /* @__PURE__ */ React11.createElement(
    Path3,
    {
      d: "M432 256c0 17.7-14.3 32-32 32L48 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l352 0c17.7 0 32 14.3 32 32z",
      fill: strokeColor
    }
  ));
};

// bot-sdk/assets/composebarIcons.tsx
init_esm_shims();
init_helpers();
init_Color();
import * as React12 from "react";
import Svg4, { Path as Path4 } from "react-native-svg";
var WIDTH4 = 17;
var HEIGHT4 = 17;
var MicIcon = (props) => {
  let width8 = props.width || normalize(WIDTH4);
  let height = props.height || normalize(HEIGHT4);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, fill: "none", viewBox: "0 0 20 20" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M10 1.875C8.28613 1.875 6.875 3.28613 6.875 5V10C6.875 11.7139 8.28613 13.125 10 13.125C11.7139 13.125 13.125 11.7139 13.125 10V5C13.125 3.28613 11.7139 1.875 10 1.875ZM10 3.125C11.0352 3.125 11.875 3.96484 11.875 5V10C11.875 11.0352 11.0352 11.875 10 11.875C8.96484 11.875 8.125 11.0352 8.125 10V5C8.125 3.96484 8.96484 3.125 10 3.125ZM5 9.375C4.65482 9.375 4.375 9.65482 4.375 10C4.375 12.876 6.57715 15.2441 9.375 15.5615V16.875H7.5C7.15482 16.875 6.875 17.1548 6.875 17.5C6.875 17.8452 7.15482 18.125 7.5 18.125H12.5C12.8452 18.125 13.125 17.8452 13.125 17.5C13.125 17.1548 12.8452 16.875 12.5 16.875H10.625V15.5615C13.4229 15.2441 15.625 12.876 15.625 10C15.625 9.65482 15.3452 9.375 15 9.375C14.6548 9.375 14.375 9.65482 14.375 10C14.375 12.4072 12.4072 14.375 10 14.375C7.59277 14.375 5.625 12.4072 5.625 10C5.625 9.65482 5.34518 9.375 5 9.375Z",
      fill: strokeColor
    }
  ));
};
var SpeakerIcon = (props) => {
  let width8 = props.width || normalize(WIDTH4);
  let height = props.height || normalize(HEIGHT4);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 18 16", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M15.4564 2.28917C16.6375 3.93104 17.3332 5.94554 17.3332 8.12251C17.3332 10.2995 16.6375 12.314 15.4564 13.9558M12.1209 4.78917C12.78 5.73404 13.1665 6.88313 13.1665 8.12251C13.1665 9.36188 12.78 10.511 12.1209 11.4558M7.02843 1.76058L4.39036 4.39865C4.24624 4.54278 4.17417 4.61484 4.09007 4.66637C4.01551 4.71207 3.93423 4.74574 3.8492 4.76615C3.75329 4.78917 3.65138 4.78917 3.44755 4.78917H1.99984C1.53313 4.78917 1.29977 4.78917 1.12151 4.88C0.96471 4.9599 0.837226 5.08738 0.757332 5.24418C0.666504 5.42244 0.666504 5.6558 0.666504 6.12251V10.1225C0.666504 10.5892 0.666504 10.8226 0.757332 11.0008C0.837226 11.1576 0.96471 11.2851 1.12151 11.365C1.29977 11.4558 1.53313 11.4558 1.99984 11.4558H3.44755C3.65138 11.4558 3.75329 11.4558 3.8492 11.4789C3.93423 11.4993 4.01551 11.533 4.09007 11.5786C4.17417 11.6302 4.24624 11.7022 4.39036 11.8464L7.02843 14.4844C7.38541 14.8414 7.5639 15.0199 7.71715 15.032C7.85011 15.0424 7.98005 14.9886 8.06667 14.8872C8.1665 14.7703 8.1665 14.5179 8.1665 14.013V2.23198C8.1665 1.72714 8.1665 1.47471 8.06667 1.35783C7.98005 1.25641 7.85011 1.20258 7.71715 1.21305C7.5639 1.22511 7.38541 1.4036 7.02843 1.76058Z",
      stroke: strokeColor,
      "stroke-width": "1.5",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }
  ));
};
var SpeakerOffIcon = (props) => {
  let width8 = props.width || normalize(WIDTH4);
  let height = props.height || normalize(HEIGHT4);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 24 24", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M10 5.41415L7.17574 8.23841C7.16402 8.25013 7.15202 8.2622 7.13972 8.27456C7.00579 8.40921 6.83714 8.57876 6.63079 8.70521C6.45185 8.81487 6.25676 8.89568 6.05268 8.94467C5.81735 9.00117 5.57821 9.00053 5.3883 9.00002C5.37086 8.99998 5.35383 8.99993 5.33726 8.99993H3.60001C3.30348 8.99993 3.14122 9.00071 3.02464 9.01024C3.02 9.01061 3.0156 9.011 3.01145 9.01138C3.01107 9.01553 3.01069 9.01992 3.01031 9.02457C3.00078 9.14115 3.00001 9.30341 3.00001 9.59993V14.3999C3.00001 14.6965 3.00078 14.8587 3.01031 14.9753C3.01069 14.9799 3.01107 14.9843 3.01145 14.9885C3.0156 14.9889 3.02 14.9893 3.02464 14.9896C3.14122 14.9992 3.30348 14.9999 3.60001 14.9999H5.33726C5.35383 14.9999 5.37086 14.9999 5.3883 14.9998C5.57821 14.9993 5.81735 14.9987 6.05268 15.0552C6.25676 15.1042 6.45185 15.185 6.63079 15.2947C6.83715 15.4211 7.00579 15.5907 7.13972 15.7253C7.15202 15.7377 7.16403 15.7497 7.17574 15.7615L10 18.5857V5.41415ZM10.3823 2.71166C10.861 2.67399 11.3288 2.86775 11.6406 3.23287C11.9199 3.55981 11.9642 3.95307 11.9811 4.14396C12.0001 4.35793 12 4.62369 12 4.89407C12 4.90647 12 4.91888 12 4.9313L12 19.1058C12 19.3762 12.0001 19.6419 11.9811 19.8559C11.9642 20.0468 11.9199 20.4401 11.6406 20.767C11.3288 21.1321 10.861 21.3259 10.3823 21.2882C9.95368 21.2545 9.64424 21.0078 9.4973 20.8847C9.33259 20.7469 9.1447 20.5589 8.95355 20.3677L5.76153 17.1757C5.6689 17.083 5.6225 17.037 5.58738 17.0049C5.58646 17.0041 5.58557 17.0033 5.58472 17.0025C5.58358 17.0025 5.58238 17.0024 5.58114 17.0023C5.53365 17.0002 5.46826 16.9999 5.33726 16.9999L3.56812 16.9999C3.31574 17 3.06994 17 2.86178 16.983C2.63318 16.9643 2.36345 16.9202 2.09202 16.7819C1.7157 16.5902 1.40974 16.2842 1.21799 15.9079C1.07969 15.6365 1.03563 15.3668 1.01695 15.1382C0.999943 14.93 0.999973 14.6842 1 14.4318L1.00001 9.59993C1.00001 9.58929 1 9.57866 1 9.56803C0.999973 9.31565 0.999943 9.06986 1.01695 8.8617C1.03563 8.63311 1.07969 8.36338 1.21799 8.09195C1.40974 7.71563 1.7157 7.40967 2.09202 7.21792C2.36345 7.07962 2.63318 7.03555 2.86178 7.01688C3.06993 6.99987 3.31572 6.9999 3.56811 6.99993C3.57873 6.99993 3.58936 6.99993 3.60001 6.99993H5.33726C5.46826 6.99993 5.53365 6.99969 5.58114 6.99752C5.58238 6.99747 5.58358 6.99741 5.58472 6.99735C5.58557 6.99658 5.58646 6.99578 5.58738 6.99494C5.6225 6.96289 5.6689 6.91683 5.76153 6.8242L8.92721 3.65851C8.93599 3.64973 8.94477 3.64095 8.95354 3.63218C9.1447 3.44097 9.33259 3.25302 9.4973 3.11512C9.64424 2.9921 9.95368 2.7454 10.3823 2.71166ZM15.2929 8.29283C15.6834 7.9023 16.3166 7.9023 16.7071 8.29283L19 10.5857L21.2929 8.29283C21.6834 7.9023 22.3166 7.9023 22.7071 8.29283C23.0976 8.68335 23.0976 9.31651 22.7071 9.70704L20.4142 11.9999L22.7071 14.2928C23.0976 14.6834 23.0976 15.3165 22.7071 15.707C22.3166 16.0976 21.6834 16.0976 21.2929 15.707L19 13.4141L16.7071 15.707C16.3166 16.0976 15.6834 16.0976 15.2929 15.707C14.9024 15.3165 14.9024 14.6834 15.2929 14.2928L17.5858 11.9999L15.2929 9.70704C14.9024 9.31651 14.9024 8.68335 15.2929 8.29283Z",
      fill: strokeColor
    }
  ));
};
var MenuIcon = (props) => {
  let width8 = props.width || normalize(WIDTH4);
  let height = props.height || normalize(HEIGHT4);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 20 20", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M2.5 3.125C2.15482 3.125 1.875 3.40482 1.875 3.75C1.875 4.09518 2.15482 4.375 2.5 4.375H17.5C17.8452 4.375 18.125 4.09518 18.125 3.75C18.125 3.40482 17.8452 3.125 17.5 3.125H2.5ZM2.5 9.375C2.15482 9.375 1.875 9.65482 1.875 10C1.875 10.3452 2.15482 10.625 2.5 10.625H17.5C17.8452 10.625 18.125 10.3452 18.125 10C18.125 9.65482 17.8452 9.375 17.5 9.375H2.5ZM2.5 15.625C2.15482 15.625 1.875 15.9048 1.875 16.25C1.875 16.5952 2.15482 16.875 2.5 16.875H17.5C17.8452 16.875 18.125 16.5952 18.125 16.25C18.125 15.9048 17.8452 15.625 17.5 15.625H2.5Z",
      fill: strokeColor
    }
  ));
};
var AttachmentIcon = (props) => {
  let width8 = props.width || normalize(WIDTH4);
  let height = props.height || normalize(HEIGHT4);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 20 20", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M10 2.5C12.7733 2.5 15 4.79988 15 7.61355V13.341C15 13.7049 14.6924 13.9999 14.313 13.9999C13.9547 13.9999 13.6605 13.7368 13.6289 13.401L13.6261 13.341V7.61355C13.6261 5.5067 11.9908 3.81769 10 3.81769C8.00922 3.81769 6.37393 5.5067 6.37393 7.61355V13.9774C6.37393 15.1951 7.40322 16.1823 8.67291 16.1823C9.94261 16.1823 10.9719 15.1951 10.9719 13.9774V7.61355C10.9719 7.09876 10.5368 6.68143 10 6.68143C9.4856 6.68143 9.06454 7.0647 9.03035 7.54973L9.0281 7.61355V13.341C9.0281 13.7049 8.72054 13.9999 8.34114 13.9999C7.98282 13.9999 7.68857 13.7368 7.65698 13.401L7.65418 13.341V7.61355C7.65418 6.37101 8.70444 5.36374 10 5.36374C11.2956 5.36374 12.3458 6.37101 12.3458 7.61355L12.3458 13.9774C12.3453 15.9224 10.7011 17.5 8.67291 17.5C6.64442 17.5 5 15.9229 5 13.9774V7.61355C5 4.79988 7.22674 2.5 10 2.5Z",
      fill: strokeColor
    }
  ));
};
var KeyboardIcon = (props) => {
  let width8 = props.width || normalize(WIDTH4);
  let height = props.height || normalize(HEIGHT4);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 20 20", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M1.875 3.75C0.844726 3.75 0 4.59473 0 5.625V13.125C0 14.1553 0.844726 15 1.875 15H16.875C17.9053 15 18.75 14.1553 18.75 13.125V5.625C18.75 4.59473 17.9053 3.75 16.875 3.75H1.875ZM1.875 5H16.875C17.2266 5 17.5 5.27344 17.5 5.625V13.125C17.5 13.4766 17.2266 13.75 16.875 13.75H1.875C1.52344 13.75 1.25 13.4766 1.25 13.125V5.625C1.25 5.27344 1.52344 5 1.875 5ZM3.125 6.25C2.77982 6.25 2.5 6.52982 2.5 6.875C2.5 7.22018 2.77982 7.5 3.125 7.5C3.47018 7.5 3.75 7.22018 3.75 6.875C3.75 6.52982 3.47018 6.25 3.125 6.25ZM5.625 6.25C5.27982 6.25 5 6.52982 5 6.875C5 7.22018 5.27982 7.5 5.625 7.5C5.97018 7.5 6.25 7.22018 6.25 6.875C6.25 6.52982 5.97018 6.25 5.625 6.25ZM8.125 6.25C7.77982 6.25 7.5 6.52982 7.5 6.875C7.5 7.22018 7.77982 7.5 8.125 7.5C8.47018 7.5 8.75 7.22018 8.75 6.875C8.75 6.52982 8.47018 6.25 8.125 6.25ZM10.625 6.25C10.2798 6.25 10 6.52982 10 6.875C10 7.22018 10.2798 7.5 10.625 7.5C10.9702 7.5 11.25 7.22018 11.25 6.875C11.25 6.52982 10.9702 6.25 10.625 6.25ZM13.125 6.25C12.7798 6.25 12.5 6.52982 12.5 6.875C12.5 7.22018 12.7798 7.5 13.125 7.5C13.4702 7.5 13.75 7.22018 13.75 6.875C13.75 6.52982 13.4702 6.25 13.125 6.25ZM15.625 6.25C15.2798 6.25 15 6.52982 15 6.875C15 7.22018 15.2798 7.5 15.625 7.5C15.9702 7.5 16.25 7.22018 16.25 6.875C16.25 6.52982 15.9702 6.25 15.625 6.25ZM3.125 8.75C2.77982 8.75 2.5 9.02982 2.5 9.375C2.5 9.72018 2.77982 10 3.125 10C3.47018 10 3.75 9.72018 3.75 9.375C3.75 9.02982 3.47018 8.75 3.125 8.75ZM5.625 8.75C5.27982 8.75 5 9.02982 5 9.375C5 9.72018 5.27982 10 5.625 10C5.97018 10 6.25 9.72018 6.25 9.375C6.25 9.02982 5.97018 8.75 5.625 8.75ZM8.125 8.75C7.77982 8.75 7.5 9.02982 7.5 9.375C7.5 9.72018 7.77982 10 8.125 10C8.47018 10 8.75 9.72018 8.75 9.375C8.75 9.02982 8.47018 8.75 8.125 8.75ZM10.625 8.75C10.2798 8.75 10 9.02982 10 9.375C10 9.72018 10.2798 10 10.625 10C10.9702 10 11.25 9.72018 11.25 9.375C11.25 9.02982 10.9702 8.75 10.625 8.75ZM13.125 8.75C12.7798 8.75 12.5 9.02982 12.5 9.375C12.5 9.72018 12.7798 10 13.125 10C13.4702 10 13.75 9.72018 13.75 9.375C13.75 9.02982 13.4702 8.75 13.125 8.75ZM15.625 8.75C15.2798 8.75 15 9.02982 15 9.375C15 9.72018 15.2798 10 15.625 10C15.9702 10 16.25 9.72018 16.25 9.375C16.25 9.02982 15.9702 8.75 15.625 8.75ZM6.875 11.25C6.52982 11.25 6.25 11.5298 6.25 11.875C6.25 12.2202 6.52982 12.5 6.875 12.5H11.875C12.2202 12.5 12.5 12.2202 12.5 11.875C12.5 11.5298 12.2202 11.25 11.875 11.25H6.875ZM3.12744 11.2598C2.78092 11.2598 2.5 11.5407 2.5 11.8872C2.5 12.2337 2.78092 12.5146 3.12744 12.5146H4.37256C4.71909 12.5146 5 12.2337 5 11.8872C5 11.5407 4.71909 11.2598 4.37256 11.2598H3.12744ZM14.397 11.2598C14.0504 11.2598 13.7695 11.5407 13.7695 11.8872C13.7695 12.2337 14.0504 12.5146 14.397 12.5146H15.6421C15.9886 12.5146 16.2695 12.2337 16.2695 11.8872C16.2695 11.5407 15.9886 11.2598 15.6421 11.2598H14.397Z",
      fill: strokeColor
    }
  ));
};
var SendIcon = (props) => {
  let width8 = props.width || 14;
  let height = props.height || 14;
  let strokeColor = props.color || Color_default.white;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 512 512", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M498.1 5.6c10.1 7 15.4 19.1 13.5 31.2l-64 416c-1.5 9.7-7.4 18.2-16 23s-18.9 5.4-28 1.6L284 427.7l-68.5 74.1c-8.9 9.7-22.9 12.9-35.2 8.1S160 493.2 160 480V396.4c0-4 1.5-7.8 4.2-10.7L331.8 202.8c5.8-6.3 5.6-16-.4-22s-15.7-6.4-22-.7L106 360.8 17.7 316.6C7.1 311.3.3 300.7 0 288.9s5.9-22.8 16.1-28.7l448-256c10.7-6.1 23.9-5.5 34 1.4z",
      fill: strokeColor
    }
  ));
};
var HappyIcon = (props) => {
  let width8 = props.width || normalize(WIDTH4);
  let height = props.height || normalize(HEIGHT4);
  let strokeColor = props.color || Color_default.white;
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 20 20", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M5.96154 8.29627C5.96154 7.65625 6.47987 7.14243 7.11538 7.14243C7.7509 7.14243 8.26923 7.65625 8.26923 8.29627C8.26923 8.93179 7.7509 9.45012 7.11538 9.45012C6.47987 9.45012 5.96154 8.93179 5.96154 8.29627Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M11.7308 8.29627C11.7308 7.65625 12.2491 7.14243 12.8846 7.14243C13.5201 7.14243 14.0385 7.65625 14.0385 8.29627C14.0385 8.93179 13.5201 9.45012 12.8846 9.45012C12.2491 9.45012 11.7308 8.93179 11.7308 8.29627Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M6.52563 12.561C6.41013 12.4503 6.34275 12.2963 6.33794 12.1375C6.32831 11.8824 6.4775 11.6466 6.71331 11.5504C6.94912 11.4493 7.21862 11.5023 7.39669 11.6899C8.06562 12.3541 8.98481 12.7679 10.0051 12.7679C11.0253 12.7679 11.9445 12.3541 12.6134 11.6899C12.854 11.4493 13.2439 11.4493 13.4845 11.6899C13.7251 11.9306 13.7251 12.3204 13.4845 12.561C12.5942 13.4465 11.3622 13.9999 10.0051 13.9999C8.64793 13.9999 7.41594 13.4465 6.52563 12.561Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React12.createElement(
    Path4,
    {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M2.5 10C2.5 5.86689 5.86689 2.5 10 2.5C14.1331 2.5 17.5 5.86689 17.5 10C17.5 14.1331 14.1331 17.5 10 17.5C5.86689 17.5 2.5 14.1331 2.5 10ZM16.3462 10C16.3462 6.48888 13.5111 3.65385 10 3.65385C6.48888 3.65385 3.65385 6.48888 3.65385 10C3.65385 13.5111 6.48888 16.3462 10 16.3462C13.5111 16.3462 16.3462 13.5111 16.3462 10Z",
      fill: strokeColor
    }
  ));
};
var UserSilhouetteIcon = (props) => {
  const width8 = props.width || 12;
  const height = props.height || 12;
  const color = props.color || "#111827";
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 448 512", fill: color }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z",
      fill: color
    }
  ));
};
var LiveAgentHeadsetIcon = (props) => {
  const width8 = props.width || 18;
  const height = props.height || 20;
  const color = props.color || "#333333";
  return /* @__PURE__ */ React12.createElement(Svg4, { width: width8, height, viewBox: "0 0 18 20", fill: "none" }, /* @__PURE__ */ React12.createElement(
    Path4,
    {
      d: "M8.75 1.25C5.27344 1.25 2.5 4.0625 2.5 7.5V8.125C2.5 8.47656 2.1875 8.75 1.875 8.75C1.52344 8.75 1.25 8.47656 1.25 8.125V7.5C1.25 3.35938 4.60938 0 8.75 0C12.8906 0 16.25 3.35938 16.25 7.5V8.125C16.25 10.5469 14.2578 12.5 11.875 12.5H9.375H8.75H8.125C7.42188 12.5 6.875 11.9531 6.875 11.25C6.875 10.5859 7.42188 10 8.125 10H9.375C10.0391 10 10.625 10.5859 10.625 11.25H11.875C13.5938 11.25 15 9.88281 15 8.125V7.5C15 4.0625 12.1875 1.25 8.75 1.25ZM8.75 2.5C11.4844 2.5 13.75 4.76562 13.75 7.5C13.75 8.04688 13.6328 8.59375 13.4766 9.0625C13.1641 9.64844 12.5391 10 11.875 10H11.5234C11.4062 9.84375 11.2891 9.64844 11.1328 9.53125C11.6016 8.98438 11.875 8.28125 11.875 7.5C11.875 5.78125 10.4688 4.375 8.75 4.375C6.99219 4.375 5.625 5.78125 5.625 7.5C5.625 8.28125 5.85938 8.98438 6.32812 9.53125C5.89844 9.96094 5.625 10.5859 5.625 11.25C5.625 11.3281 5.625 11.3672 5.625 11.4062C4.45312 10.5078 3.75 9.10156 3.75 7.5C3.75 4.76562 5.97656 2.5 8.75 2.5ZM8.125 13.75H8.75H9.375H11.6016H11.875H12.2266C15.1172 13.75 17.5 16.1328 17.5 19.0234C17.5 19.5703 17.0312 20 16.4844 20H0.976562C0.429688 20 0 19.5703 0 19.0234C0 16.1328 2.34375 13.75 5.23438 13.75H5.85938H8.125ZM12.2266 15.625H5.23438C3.67188 15.625 2.34375 16.7188 1.95312 18.125H15.5078C15.1172 16.7188 13.7891 15.625 12.2266 15.625Z",
      fill: color
    }
  ));
};

// bot-sdk/assets/welcome.tsx
init_esm_shims();
init_helpers();
init_Color();
import * as React13 from "react";
import Svg5, { Defs as Defs2, LinearGradient, Path as Path5, Stop } from "react-native-svg";
var WIDTH5 = 17;
var HEIGHT5 = 17;
var AvatarBot = (props) => {
  let width8 = props.width || normalize(WIDTH5);
  let height = props.height || normalize(HEIGHT5);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React13.createElement(Svg5, { width: width8, height, viewBox: "0 0 16 16" }, /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M7.668,4.886C7.668,5.446 7.214,5.9 6.654,5.9C6.095,5.9 5.641,5.446 5.641,4.886C5.641,4.327 6.095,3.873 6.654,3.873C7.214,3.873 7.668,4.327 7.668,4.886Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M9.578,5.9C10.138,5.9 10.592,5.446 10.592,4.886C10.592,4.327 10.138,3.873 9.578,3.873C9.018,3.873 8.565,4.327 8.565,4.886C8.565,5.446 9.018,5.9 9.578,5.9Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      "fill-rule": "evenodd",
      "clip-rule": "evenodd",
      d: "M8.616,1C8.616,0.724 8.392,0.5 8.116,0.5C7.84,0.5 7.616,0.724 7.616,1V1.463H5.758C4.362,1.463 3.231,2.594 3.231,3.99V5.783C3.231,7.179 4.362,8.31 5.758,8.31H10.475C11.871,8.31 13.002,7.179 13.002,5.783V3.99C13.002,2.594 11.871,1.463 10.475,1.463H8.616V1ZM4.231,3.99C4.231,3.146 4.915,2.463 5.758,2.463H10.475C11.318,2.463 12.002,3.146 12.002,3.99V5.783C12.002,6.626 11.318,7.31 10.475,7.31H5.758C4.915,7.31 4.231,6.626 4.231,5.783V3.99Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M4.473,10.883C4.683,10.704 4.709,10.388 4.53,10.178C4.351,9.968 4.035,9.942 3.825,10.121L2.916,10.895L2.671,11.109C2.491,11.266 2.447,11.529 2.568,11.736L2.731,12.018L3.542,13.373L3.704,13.653C3.821,13.855 4.063,13.95 4.286,13.88L4.601,13.781L5.539,13.468C5.757,13.62 5.99,13.756 6.239,13.871L6.426,14.78L6.489,15.097C6.535,15.331 6.74,15.5 6.979,15.5H9.253C9.491,15.5 9.697,15.332 9.743,15.098L9.807,14.78L9.993,13.871C10.242,13.756 10.475,13.62 10.693,13.468L11.621,13.778L11.946,13.88C12.169,13.949 12.41,13.856 12.528,13.654L12.691,13.374L13.498,12.024L13.665,11.737C13.786,11.53 13.742,11.266 13.561,11.108L13.321,10.899L12.407,10.121C12.197,9.942 11.881,9.968 11.702,10.178C11.523,10.388 11.549,10.704 11.759,10.883L12.591,11.591L11.865,12.805L10.763,12.437C10.604,12.384 10.428,12.414 10.296,12.517C10.014,12.738 9.709,12.919 9.378,13.046C9.218,13.107 9.101,13.245 9.067,13.412L8.843,14.5H7.39L7.166,13.412C7.131,13.245 7.014,13.107 6.854,13.046C6.523,12.919 6.218,12.738 5.936,12.517C5.804,12.414 5.628,12.384 5.469,12.437L4.367,12.805L3.641,11.591L4.473,10.883Z",
      fill: strokeColor
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M9.659,10.101C9.914,10.207 10.035,10.5 9.929,10.755C9.634,11.464 8.934,11.964 8.116,11.964C7.302,11.964 6.604,11.467 6.307,10.762C6.2,10.508 6.32,10.215 6.574,10.107C6.829,10 7.122,10.12 7.229,10.374C7.375,10.721 7.718,10.964 8.116,10.964C8.516,10.964 8.86,10.72 9.005,10.371C9.111,10.116 9.404,9.995 9.659,10.101Z",
      fill: strokeColor
    }
  ));
};
var IcIcon_1 = (props) => {
  let width8 = props.width || normalize(WIDTH5);
  let height = props.height || normalize(HEIGHT5);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React13.createElement(Svg5, { width: width8, height, viewBox: "0 0 24 18" }, /* @__PURE__ */ React13.createElement(
    Path5,
    {
      fill: strokeColor,
      "fill-rule": "nonzero",
      d: "M12.6667 7.4618V10.0965C12.0584 10.8017 11.2505 11.0427 10.4419 11.0427C9.00304 11.0427 8 9.99141 8 8.78878C8 7.56693 9.00304 6.49573 10.4419 6.49573C11.2505 6.49573 12.0584 6.74061 12.6667 7.4618Z"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      fill: strokeColor,
      "fill-rule": "evenodd",
      d: "M21.1338 0H4.86687C4.49043 0 4.11765 0.073067 3.76982 0.215302C3.422 0.357538 3.10596 0.566062 2.83973 0.828966C2.57351 1.09187 2.36233 1.404 2.21824 1.74754C2.07416 2.09107 2 2.45928 2 2.83112V11.889C4.15213 11.8975 5.83353 13.5193 5.83353 15.5982C5.83702 16.2822 5.64868 16.9538 5.28938 17.5385H21.1338C21.8938 17.5379 22.6225 17.2394 23.1599 16.7086C23.6973 16.1778 23.9994 15.458 24 14.7073V2.83397C24.0005 2.46191 23.9267 2.09342 23.7828 1.74956C23.639 1.4057 23.428 1.09323 23.1617 0.830014C22.8955 0.5668 22.5794 0.35801 22.2315 0.215588C21.8835 0.0731658 21.5105 0 21.1338 0ZM15.3965 13.5328H12.7088V12.8055C11.9948 13.2655 11.1253 13.5328 10.0824 13.5328C7.52933 13.5328 5.46069 11.4326 5.46069 8.77776C5.46069 6.08457 7.52933 4.0014 10.0824 4.0014C11.1232 4.0014 11.9948 4.26873 12.7088 4.72873V4.0014H15.3965V13.5328ZM20.5415 13.5328H17.8538V4.0014H20.5451L20.5415 13.5328Z"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      fill: strokeColor,
      "fill-rule": "nonzero",
      d: "M1.98691 13.6411C0.899346 13.6411 0 14.4768 0 15.5772C0 16.7028 0.899346 17.5385 1.98691 17.5385C3.10065 17.5385 4 16.7028 4 15.5772C4 14.4761 3.10065 13.6411 1.98691 13.6411Z"
    }
  ));
};
var IcIcon_2 = (props) => {
  let width8 = props.width || normalize(WIDTH5);
  let height = props.height || normalize(HEIGHT5);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React13.createElement(Svg5, { width: width8, height, viewBox: "0 0 22 20" }, /* @__PURE__ */ React13.createElement(
    Path5,
    {
      fill: strokeColor,
      "fill-rule": "nonzero",
      d: "M2.5 0C1.26606 0 0.25 1.01606 0.25 2.25V9.75C0.25 10.9839 1.26606 12 2.5 12H4.74414V15L8.74316 12H13C14.2339 12 15.25 10.9839 15.25 9.75V2.25C15.25 1.01606 14.2339 0 13 0H2.5ZM2.5 1.5H13C13.4191 1.5 13.75 1.83094 13.75 2.25V9.75C13.75 10.1691 13.4191 10.5 13 10.5H8.24512L6.24414 12V10.5H2.5C2.08094 10.5 1.75 10.1691 1.75 9.75V2.25C1.75 1.83094 2.08094 1.5 2.5 1.5ZM3.25 3V4.5H12.25V3H3.25ZM16.75 4.5V6H19C19.42 6 19.75 6.33 19.75 6.75V14.25C19.75 14.67 19.42 15 19 15H15.25V16.5L13.2549 15H8.5C8.185 15 7.93117 14.8214 7.82617 14.5664L6.625 15.4805C7.015 16.0955 7.705 16.5 8.5 16.5H12.7598L16.75 19.5V16.5H19C20.245 16.5 21.25 15.495 21.25 14.25V6.75C21.25 5.505 20.245 4.5 19 4.5H16.75ZM3.25 6V7.5H9.25V6H3.25Z"
    }
  ));
};
var IcIcon_3 = (props) => {
  let width8 = props.width || normalize(WIDTH5);
  let height = props.height || normalize(HEIGHT5);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React13.createElement(Svg5, { width: width8, height, viewBox: "0 0 19 18" }, /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M5.766,9H5.776M9.5,9H9.509M13.233,9H13.242M17.9,9C17.9,13.124 14.139,16.467 9.5,16.467C8.063,16.467 6.711,16.146 5.528,15.581L1.1,16.467L2.402,12.995C1.577,11.84 1.1,10.469 1.1,9C1.1,4.876 4.86,1.533 9.5,1.533C14.139,1.533 17.9,4.876 17.9,9Z",
      fill: "none",
      stroke: strokeColor,
      "stroke-width": "1.67",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    }
  ));
};
var IcIcon_4 = (props) => {
  let width8 = props.width || normalize(WIDTH5);
  let height = props.height || normalize(HEIGHT5);
  let strokeColor = props.color || Color_default.black;
  return /* @__PURE__ */ React13.createElement(Svg5, { width: width8, height, viewBox: "0 0 22 22" }, /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M11.25,0.5C5.451,0.5 0.75,5.201 0.75,11C0.75,16.799 5.451,21.5 11.25,21.5C17.049,21.5 21.75,16.799 21.75,11C21.75,5.201 17.049,0.5 11.25,0.5ZM11.25,2.056C16.19,2.056 20.195,6.06 20.195,11C20.195,15.94 16.19,19.945 11.25,19.945C6.31,19.945 2.306,15.94 2.306,11C2.306,6.06 6.31,2.056 11.25,2.056ZM11.282,6.4C11.705,6.4 12.052,6.711 12.089,7.107L12.092,7.178V7.25C12.092,7.68 11.729,8.028 11.282,8.028C10.86,8.028 10.513,7.717 10.476,7.321L10.472,7.25V7.178C10.472,6.749 10.835,6.4 11.282,6.4ZM11.25,9.5C11.656,9.5 11.989,9.811 12.024,10.207L12.028,10.278V16.074C12.028,16.504 11.679,16.852 11.25,16.852C10.844,16.852 10.511,16.541 10.475,16.145L10.472,16.074V10.278C10.472,9.848 10.82,9.5 11.25,9.5Z",
      fill: strokeColor,
      "fill-rule": "evenodd"
    }
  ));
};
var Koreai_logo = (props) => {
  let width8 = props.width || normalize(WIDTH5);
  let height = props.height || normalize(HEIGHT5);
  return /* @__PURE__ */ React13.createElement(Svg5, { width: width8, height, viewBox: "0 0 41 10", fill: "none" }, /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M13.2751 5.23168C12.7964 4.75169 12.1468 4.48127 11.4689 4.47979C10.7911 4.47831 10.1403 4.74588 9.65953 5.22378C9.98131 4.90831 10.4144 4.73232 10.865 4.73392C11.3156 4.73553 11.7474 4.9146 12.0669 5.23235C12.3865 5.55011 12.568 5.98096 12.5722 6.4316C12.5763 6.88224 12.4028 7.31639 12.0893 7.64001L12.0869 7.64239L12.0754 7.65424L12.0569 7.67242C11.5772 8.15393 10.926 8.42517 10.2465 8.42647C9.56689 8.42776 8.91464 8.15901 8.4332 7.67934C7.95176 7.19966 7.68056 6.54835 7.67926 5.86869C7.67796 5.18903 7.94668 4.53669 8.42629 4.05518C7.78623 4.69453 7.42634 5.562 7.42578 6.46675C7.42523 7.3715 7.78405 8.23941 8.42332 8.87955C9.06259 9.5197 9.92994 9.87964 10.8346 9.8802C11.7392 9.88075 12.607 9.52188 13.247 8.88252C13.2514 8.87856 13.2557 8.87461 13.2597 8.87027L13.2755 8.85485L13.2806 8.84932C13.2877 8.8426 13.2944 8.83549 13.3012 8.82837L13.3103 8.81928C13.7751 8.33569 14.0318 7.68908 14.0252 7.0183C14.0186 6.34752 13.7493 5.70607 13.2751 5.23168Z",
      fill: "url(#paint0_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M12.4082 3.42157C11.7709 3.09462 11.0469 2.97655 10.3387 3.08408C9.63061 3.19161 8.97426 3.51929 8.46271 4.02069L8.45125 4.03215L8.43939 4.04401L8.41647 4.06693C7.93802 4.54964 7.67089 5.20268 7.67385 5.88238C7.67682 6.56208 7.94963 7.21276 8.43228 7.69128C8.91493 8.16981 9.56788 8.43697 10.2475 8.43401C10.9271 8.43104 11.5777 8.15819 12.0561 7.67548C11.7339 7.99493 11.2981 8.1735 10.8444 8.17202C10.3907 8.17053 9.95606 7.98911 9.63591 7.66756C9.31576 7.34601 9.13621 6.91057 9.13665 6.45679C9.13709 6.003 9.31748 5.56792 9.63826 5.24699L9.64893 5.23671C10.1305 4.77099 10.7753 4.51243 11.4452 4.51644C12.1151 4.52045 12.7568 4.7867 13.2328 5.25815C13.7087 5.7296 13.9812 6.36875 13.9917 7.03866C14.0022 7.70856 13.7499 8.35595 13.289 8.8421C13.6623 8.45999 13.9407 7.99557 14.1017 7.48622C14.2628 6.97687 14.3021 6.43682 14.2164 5.90952C14.1308 5.38221 13.9225 4.88239 13.6084 4.45027C13.2944 4.01815 12.8833 3.6658 12.4082 3.42157Z",
      fill: "#17A674"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M12.4082 3.42157C11.7709 3.09462 11.0469 2.97655 10.3387 3.08408C9.63061 3.19161 8.97426 3.51929 8.46271 4.02069L8.45125 4.03215L8.43939 4.04401L8.41647 4.06693C7.93802 4.54964 7.67089 5.20268 7.67385 5.88238C7.67682 6.56208 7.94963 7.21276 8.43228 7.69128C8.91493 8.16981 9.56788 8.43697 10.2475 8.43401C10.9271 8.43104 11.5777 8.15819 12.0561 7.67548C11.7339 7.99493 11.2981 8.1735 10.8444 8.17202C10.3907 8.17053 9.95606 7.98911 9.63591 7.66756C9.31576 7.34601 9.13621 6.91057 9.13665 6.45679C9.13709 6.003 9.31748 5.56792 9.63826 5.24699L9.64893 5.23671C10.1305 4.77099 10.7753 4.51243 11.4452 4.51644C12.1151 4.52045 12.7568 4.7867 13.2328 5.25815C13.7087 5.7296 13.9812 6.36875 13.9917 7.03866C14.0022 7.70856 13.7499 8.35595 13.289 8.8421C13.6623 8.45999 13.9407 7.99557 14.1017 7.48622C14.2628 6.97687 14.3021 6.43682 14.2164 5.90952C14.1308 5.38221 13.9225 4.88239 13.6084 4.45027C13.2944 4.01815 12.8833 3.6658 12.4082 3.42157Z",
      fill: "url(#paint1_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M12.4082 3.42157C11.7709 3.09462 11.0469 2.97655 10.3387 3.08408C9.63061 3.19161 8.97426 3.51929 8.46271 4.02069L8.45125 4.03215L8.43939 4.04401L8.41647 4.06693C7.93802 4.54964 7.67089 5.20268 7.67385 5.88238C7.67682 6.56208 7.94963 7.21276 8.43228 7.69128C8.91493 8.16981 9.56788 8.43697 10.2475 8.43401C10.9271 8.43104 11.5777 8.15819 12.0561 7.67548C11.7339 7.99493 11.2981 8.1735 10.8444 8.17202C10.3907 8.17053 9.95606 7.98911 9.63591 7.66756C9.31576 7.34601 9.13621 6.91057 9.13665 6.45679C9.13709 6.003 9.31748 5.56792 9.63826 5.24699L9.64893 5.23671C10.1305 4.77099 10.7753 4.51243 11.4452 4.51644C12.1151 4.52045 12.7568 4.7867 13.2328 5.25815C13.7087 5.7296 13.9812 6.36875 13.9917 7.03866C14.0022 7.70856 13.7499 8.35595 13.289 8.8421C13.6623 8.45999 13.9407 7.99557 14.1017 7.48622C14.2628 6.97687 14.3021 6.43682 14.2164 5.90952C14.1308 5.38221 13.9225 4.88239 13.6084 4.45027C13.2944 4.01815 12.8833 3.6658 12.4082 3.42157Z",
      fill: "url(#paint2_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M12.4082 3.42157C11.7709 3.09462 11.0469 2.97655 10.3387 3.08408C9.63061 3.19161 8.97426 3.51929 8.46271 4.02069L8.45125 4.03215L8.43939 4.04401L8.41647 4.06693C7.93802 4.54964 7.67089 5.20268 7.67385 5.88238C7.67682 6.56208 7.94963 7.21276 8.43228 7.69128C8.91493 8.16981 9.56788 8.43697 10.2475 8.43401C10.9271 8.43104 11.5777 8.15819 12.0561 7.67548C11.7339 7.99493 11.2981 8.1735 10.8444 8.17202C10.3907 8.17053 9.95606 7.98911 9.63591 7.66756C9.31576 7.34601 9.13621 6.91057 9.13665 6.45679C9.13709 6.003 9.31748 5.56792 9.63826 5.24699L9.64893 5.23671C10.1305 4.77099 10.7753 4.51243 11.4452 4.51644C12.1151 4.52045 12.7568 4.7867 13.2328 5.25815C13.7087 5.7296 13.9812 6.36875 13.9917 7.03866C14.0022 7.70856 13.7499 8.35595 13.289 8.8421C13.6623 8.45999 13.9407 7.99557 14.1017 7.48622C14.2628 6.97687 14.3021 6.43682 14.2164 5.90952C14.1308 5.38221 13.9225 4.88239 13.6084 4.45027C13.2944 4.01815 12.8833 3.6658 12.4082 3.42157Z",
      fill: "url(#paint3_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M12.4082 3.42157C11.7709 3.09462 11.0469 2.97655 10.3387 3.08408C9.63061 3.19161 8.97426 3.51929 8.46271 4.02069L8.45125 4.03215L8.43939 4.04401L8.41647 4.06693C7.93802 4.54964 7.67089 5.20268 7.67385 5.88238C7.67682 6.56208 7.94963 7.21276 8.43228 7.69128C8.91493 8.16981 9.56788 8.43697 10.2475 8.43401C10.9271 8.43104 11.5777 8.15819 12.0561 7.67548C11.7339 7.99493 11.2981 8.1735 10.8444 8.17202C10.3907 8.17053 9.95606 7.98911 9.63591 7.66756C9.31576 7.34601 9.13621 6.91057 9.13665 6.45679C9.13709 6.003 9.31748 5.56792 9.63826 5.24699L9.64893 5.23671C10.1305 4.77099 10.7753 4.51243 11.4452 4.51644C12.1151 4.52045 12.7568 4.7867 13.2328 5.25815C13.7087 5.7296 13.9812 6.36875 13.9917 7.03866C14.0022 7.70856 13.7499 8.35595 13.289 8.8421C13.6623 8.45999 13.9407 7.99557 14.1017 7.48622C14.2628 6.97687 14.3021 6.43682 14.2164 5.90952C14.1308 5.38221 13.9225 4.88239 13.6084 4.45027C13.2944 4.01815 12.8833 3.6658 12.4082 3.42157Z",
      fill: "url(#paint4_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M12.4082 3.42157C11.7709 3.09462 11.0469 2.97655 10.3387 3.08408C9.63061 3.19161 8.97426 3.51929 8.46271 4.02069L8.45125 4.03215L8.43939 4.04401L8.41647 4.06693C7.93802 4.54964 7.67089 5.20268 7.67385 5.88238C7.67682 6.56208 7.94963 7.21276 8.43228 7.69128C8.91493 8.16981 9.56788 8.43697 10.2475 8.43401C10.9271 8.43104 11.5777 8.15819 12.0561 7.67548C11.7339 7.99493 11.2981 8.1735 10.8444 8.17202C10.3907 8.17053 9.95606 7.98911 9.63591 7.66756C9.31576 7.34601 9.13621 6.91057 9.13665 6.45679C9.13709 6.003 9.31748 5.56792 9.63826 5.24699L9.64893 5.23671C10.1305 4.77099 10.7753 4.51243 11.4452 4.51644C12.1151 4.52045 12.7568 4.7867 13.2328 5.25815C13.7087 5.7296 13.9812 6.36875 13.9917 7.03866C14.0022 7.70856 13.7499 8.35595 13.289 8.8421C13.6623 8.45999 13.9407 7.99557 14.1017 7.48622C14.2628 6.97687 14.3021 6.43682 14.2164 5.90952C14.1308 5.38221 13.9225 4.88239 13.6084 4.45027C13.2944 4.01815 12.8833 3.6658 12.4082 3.42157Z",
      fill: "url(#paint5_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M12.4082 3.42157C11.7709 3.09462 11.0469 2.97655 10.3387 3.08408C9.63061 3.19161 8.97426 3.51929 8.46271 4.02069L8.45125 4.03215L8.43939 4.04401L8.41647 4.06693C7.93802 4.54964 7.67089 5.20268 7.67385 5.88238C7.67682 6.56208 7.94963 7.21276 8.43228 7.69128C8.91493 8.16981 9.56788 8.43697 10.2475 8.43401C10.9271 8.43104 11.5777 8.15819 12.0561 7.67548C11.7339 7.99493 11.2981 8.1735 10.8444 8.17202C10.3907 8.17053 9.95606 7.98911 9.63591 7.66756C9.31576 7.34601 9.13621 6.91057 9.13665 6.45679C9.13709 6.003 9.31748 5.56792 9.63826 5.24699L9.64893 5.23671C10.1305 4.77099 10.7753 4.51243 11.4452 4.51644C12.1151 4.52045 12.7568 4.7867 13.2328 5.25815C13.7087 5.7296 13.9812 6.36875 13.9917 7.03866C14.0022 7.70856 13.7499 8.35595 13.289 8.8421C13.6623 8.45999 13.9407 7.99557 14.1017 7.48622C14.2628 6.97687 14.3021 6.43682 14.2164 5.90952C14.1308 5.38221 13.9225 4.88239 13.6084 4.45027C13.2944 4.01815 12.8833 3.6658 12.4082 3.42157Z",
      fill: "url(#paint6_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M34.372 4.19049V5.8073C34.0482 6.24002 33.6181 6.38793 33.1877 6.38793C32.4217 6.38793 31.8877 5.74278 31.8877 5.00479C31.8877 4.255 32.4217 3.59766 33.1877 3.59766C33.6181 3.59766 34.0482 3.74793 34.372 4.19049Z",
      fill: "#111827"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M38.9445 0.147949H30.1164C29.9121 0.147898 29.7098 0.188377 29.521 0.267076C29.3323 0.345775 29.1608 0.461151 29.0163 0.606615C28.8718 0.752079 28.7572 0.924782 28.679 1.11486C28.6008 1.30494 28.5605 1.50866 28.5605 1.71441V6.72613C29.7285 6.73085 30.641 7.62816 30.641 8.77842C30.6429 9.15686 30.5407 9.52844 30.3457 9.85196H38.9445C39.357 9.85165 39.7524 9.68651 40.0441 9.39281C40.3357 9.09911 40.4997 8.70086 40.5 8.28551V1.71598C40.5003 1.51012 40.4602 1.30624 40.3821 1.11598C40.3041 0.925722 40.1895 0.752831 40.0451 0.607195C39.9006 0.461559 39.729 0.346036 39.5402 0.267234C39.3514 0.188432 39.1489 0.147897 38.9445 0.147949ZM35.8309 7.63563H34.3723V7.2332C33.9848 7.48772 33.5129 7.63563 32.9469 7.63563C31.5613 7.63563 30.4387 6.47358 30.4387 5.00468C30.4387 3.51454 31.5613 2.36192 32.9469 2.36192C33.5117 2.36192 33.9848 2.50983 34.3723 2.76435V2.36192H35.8309V7.63563ZM38.623 7.63563H37.1644V2.36192H38.625L38.623 7.63563Z",
      fill: "#111827"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M4.87813 5.87122L7.49766 3.06206H5.0625L2.45742 5.88539V0.145508H0.5V9.85424H2.45742V8.44947L3.54258 7.30196L5.32969 9.85424H7.79297L4.87813 5.87122Z",
      fill: "#111827"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M16.8527 3.92404V3.05859H14.9258V9.85431H16.8527V5.86421C17.4082 5.25014 18.1418 4.94291 19.1813 4.90239V3.05977C18.1977 3.05977 17.4484 3.36661 16.8527 3.92404Z",
      fill: "#111827"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M25.9139 6.29483C25.9139 4.29997 24.5498 2.99512 22.7178 2.99512C20.6963 2.99512 19.3193 4.43569 19.3193 6.42819C19.3193 8.35577 20.7096 9.85063 22.7686 9.85063C24.2815 9.85063 25.485 9.00053 25.8322 7.76019H23.8951C23.6938 8.08407 23.3321 8.24602 22.81 8.24602C21.7943 8.24602 21.2994 7.65319 21.1525 6.89867H25.8737C25.9028 6.69877 25.9163 6.49686 25.9139 6.29483ZM21.1643 5.79484C21.3389 5.06904 21.833 4.54269 22.7291 4.54269C23.4787 4.54269 23.9608 4.988 24.067 5.79484H21.1643Z",
      fill: "#111827"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M28.5539 7.71143C27.9535 7.71143 27.457 8.1709 27.457 8.77592C27.457 9.39472 27.9535 9.85419 28.5539 9.85419C29.1688 9.85419 29.6652 9.39472 29.6652 8.77592C29.6652 8.17051 29.1688 7.71143 28.5539 7.71143Z",
      fill: "#111827"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M9.63184 5.25069L9.64009 5.24268C9.63791 5.24457 9.63586 5.24663 9.63398 5.24884L9.63184 5.25069Z",
      fill: "url(#paint7_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(
    Path5,
    {
      d: "M13.2143 8.85636L13.2182 8.85205L13.2051 8.8653L13.2143 8.85636Z",
      fill: "url(#paint8_linear_12409_520)"
    }
  ), /* @__PURE__ */ React13.createElement(Defs2, null, /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint0_linear_12409_520",
      x1: "8.09462",
      y1: "8.5346",
      x2: "13.7939",
      y2: "4.76037",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#8C8EFF" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "0.549246", stopColor: "#4B4EFC" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#3D40F2" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint1_linear_12409_520",
      x1: "11.9113",
      y1: "5.50395",
      x2: "14.4807",
      y2: "3.86994",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#BFC527", stopOpacity: "0" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#BFC527" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint2_linear_12409_520",
      x1: "11.2253",
      y1: "4.58099",
      x2: "10.6141",
      y2: "6.76368",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#FEC412" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#FEC412", stopOpacity: "0" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint3_linear_12409_520",
      x1: "9.19214",
      y1: "6.27724",
      x2: "12.6347",
      y2: "6.37703",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#E05063" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#E05063", stopOpacity: "0" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint4_linear_12409_520",
      x1: "9.29193",
      y1: "7.13784",
      x2: "11.1004",
      y2: "4.76799",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#AF348D" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#AF348D", stopOpacity: "0" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint5_linear_12409_520",
      x1: "11.2627",
      y1: "8.1107",
      x2: "10.3023",
      y2: "4.84288",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#3596D5" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#3596D5", stopOpacity: "0" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint6_linear_12409_520",
      x1: "13.5827",
      y1: "8.41004",
      x2: "11.6744",
      y2: "6.87583",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#17A674" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#17A674", stopOpacity: "0" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint7_linear_12409_520",
      x1: "10.8559",
      y1: "6.96799",
      x2: "11.5368",
      y2: "6.26582",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { stopColor: "#009DAB", stopOpacity: "0" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#009DAB" })
  ), /* @__PURE__ */ React13.createElement(
    LinearGradient,
    {
      id: "paint8_linear_12409_520",
      x1: "15.0438",
      y1: "6.94979",
      x2: "11.8605",
      y2: "10.2201",
      gradientUnits: "userSpaceOnUse"
    },
    /* @__PURE__ */ React13.createElement(Stop, { offset: "0.24", stopColor: "#009DAB", stopOpacity: "0" }),
    /* @__PURE__ */ React13.createElement(Stop, { offset: "1", stopColor: "#009DAB" })
  )));
};

// bot-sdk/assets/thumbsup.tsx
init_esm_shims();
import * as React14 from "react";
import Svg6, { Path as Path6 } from "react-native-svg";
var UnLike = (props) => {
  return /* @__PURE__ */ React14.createElement(Svg6, { width: "21", height: "20", viewBox: "0 0 21 20", fill: "none" }, /* @__PURE__ */ React14.createElement(
    Path6,
    {
      d: "M17.3083 9.5625C17.3083 10.2874 16.7207 10.875 15.9958 10.875C15.2709 10.875 14.6833 10.2874 14.6833 9.5625V4.3125C14.6833 3.58763 15.2709 3 15.9958 3C16.7207 3 17.3083 3.58763 17.3083 4.3125V9.5625Z",
      fill: props.color ? props.color : "#DC2626"
    }
  ), /* @__PURE__ */ React14.createElement(
    Path6,
    {
      d: "M13.8083 9.70833V4.95656C13.8083 4.29371 13.4338 3.68775 12.8409 3.39131L12.7973 3.3695C12.3113 3.12651 11.7754 3 11.2321 3L6.49298 3C5.65879 3 4.94056 3.5888 4.77696 4.4068L3.72696 9.6568C3.51038 10.7397 4.33865 11.75 5.44298 11.75H8.55832V15.25C8.55832 16.2165 9.34182 17 10.3083 17C10.7916 17 11.1833 16.6082 11.1833 16.125V15.5417C11.1833 14.7844 11.4289 14.0475 11.8833 13.4417L13.1083 11.8083C13.5627 11.2025 13.8083 10.4656 13.8083 9.70833Z",
      fill: props.color ? props.color : "#DC2626"
    }
  ));
};
var Like = (props) => {
  return /* @__PURE__ */ React14.createElement(Svg6, { width: "21", height: "20", viewBox: "0 0 21 20", fill: "none" }, /* @__PURE__ */ React14.createElement(
    Path6,
    {
      d: "M3.69238 10.4375C3.69238 9.71263 4.28001 9.125 5.00488 9.125C5.72976 9.125 6.31738 9.71263 6.31738 10.4375V15.6875C6.31738 16.4124 5.72976 17 5.00488 17C4.28001 17 3.69238 16.4124 3.69238 15.6875V10.4375Z",
      fill: props.color ? props.color : "#16A34A"
    }
  ), /* @__PURE__ */ React14.createElement(
    Path6,
    {
      d: "M7.19238 10.2917V15.0434C7.19238 15.7063 7.56689 16.3123 8.15976 16.6087L8.20337 16.6305C8.68937 16.8735 9.22526 17 9.76862 17H14.5077C15.3419 17 16.0601 16.4112 16.2237 15.5932L17.2737 10.3432C17.4903 9.26032 16.6621 8.25 15.5577 8.25H12.4424V4.75C12.4424 3.7835 11.6589 3 10.6924 3C10.2091 3 9.81738 3.39175 9.81738 3.875V4.45833C9.81738 5.21563 9.57176 5.9525 9.11738 6.55833L7.89238 8.19167C7.43801 8.7975 7.19238 9.53437 7.19238 10.2917Z",
      fill: props.color ? props.color : "#16A34A"
    }
  ));
};

// bot-sdk/utils/SvgIcon.js
init_Color();
var PLAYER_ICON_NAMES = /* @__PURE__ */ new Set([
  "Speed",
  "Soundmixer",
  "Playlist",
  "Settings",
  "PPlay",
  "Quality",
  "PPause",
  "MuteSound",
  "Increase10Seconds",
  "FullSound",
  "FullScreen",
  "Eye",
  "Expand",
  "ExitFullScreen",
  "Error",
  "Dot",
  "Decrease10Seconds",
  "Close",
  "Back",
  "Blur"
]);
var SvgIcon = class extends React16.Component {
  // shouldComponentUpdate(nextProps) {
  //   const differentName = this.props.name !== nextProps.name;
  //   const differentWidth = this.props.width !== [];
  //   const differentHeight = this.props.height !== [];
  //   return differentName || differentWidth || differentHeight;
  // }
  render() {
    const { name, width: width8, height, color = "black", style = {} } = this.props;
    if (PLAYER_ICON_NAMES.has(name)) {
      const PlayerIcons = (init_playerIcons(), __toCommonJS(playerIcons_exports));
      const PlayerIconComponent = PlayerIcons?.[name];
      return PlayerIconComponent ? /* @__PURE__ */ React16.createElement(PlayerIconComponent, { width: width8, height, color }) : null;
    }
    const iconsMap = {
      DownSolid: /* @__PURE__ */ React16.createElement(
        RightSolid,
        {
          width: width8,
          height,
          color,
          style: { transform: [{ rotate: "90deg" }] }
        }
      ),
      Like: /* @__PURE__ */ React16.createElement(Like, { width: width8, height, color }),
      Unlike: /* @__PURE__ */ React16.createElement(UnLike, { width: width8, height, color }),
      UpSolid: /* @__PURE__ */ React16.createElement(UpSolid, { width: width8, height }),
      RightArrow: /* @__PURE__ */ React16.createElement(RightSolid, { width: width8, height, color }),
      Right: /* @__PURE__ */ React16.createElement(Right, { width: width8, height, color }),
      Left: /* @__PURE__ */ React16.createElement(Left, { width: width8, height }),
      Play: /* @__PURE__ */ React16.createElement(Play, { width: width8, height, color }),
      Pause: /* @__PURE__ */ React16.createElement(Pause, { width: width8, height, color }),
      ThreeDots: /* @__PURE__ */ React16.createElement(ThreeDots, { width: width8, height, color }),
      HeaderHelp: /* @__PURE__ */ React16.createElement(
        HeaderHelp,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      HeaderTalk: /* @__PURE__ */ React16.createElement(
        HeaderLiveAgent,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      HeaderMenu: /* @__PURE__ */ React16.createElement(
        HeaderMinimize,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      HeaderMinimize: /* @__PURE__ */ React16.createElement(
        HeaderMinimize,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      HeaderReconnect: /* @__PURE__ */ React16.createElement(
        HeaderReconnect,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      HeaderClose: /* @__PURE__ */ React16.createElement(
        HeaderClose,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      HeaderLeft: /* @__PURE__ */ React16.createElement(
        HeaderLeft,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      HeaderAvatar: /* @__PURE__ */ React16.createElement(HeaderAvatar, { width: width8, height }),
      MicIcon: /* @__PURE__ */ React16.createElement(
        MicIcon,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      AttachmentIcon: /* @__PURE__ */ React16.createElement(
        AttachmentIcon,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      MenuIcon: /* @__PURE__ */ React16.createElement(
        MenuIcon,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      KeyboardIcon: /* @__PURE__ */ React16.createElement(
        KeyboardIcon,
        {
          width: width8,
          height,
          color: color ? color : "#697586"
        }
      ),
      SendIcon: /* @__PURE__ */ React16.createElement(
        SendIcon,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      HappyIcon: /* @__PURE__ */ React16.createElement(
        HappyIcon,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      SpeakerIcon: /* @__PURE__ */ React16.createElement(
        SpeakerIcon,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      SpeakerOffIcon: /* @__PURE__ */ React16.createElement(
        SpeakerOffIcon,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      IcIcon_1: /* @__PURE__ */ React16.createElement(
        IcIcon_1,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      IcIcon_2: /* @__PURE__ */ React16.createElement(
        IcIcon_2,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      IcIcon_3: /* @__PURE__ */ React16.createElement(
        IcIcon_3,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      IcIcon_4: /* @__PURE__ */ React16.createElement(
        IcIcon_4,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      AvatarBot: /* @__PURE__ */ React16.createElement(
        AvatarBot,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      "icon-1": /* @__PURE__ */ React16.createElement(
        IcIcon_1,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      "icon-2": /* @__PURE__ */ React16.createElement(
        IcIcon_2,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      "icon-3": /* @__PURE__ */ React16.createElement(
        IcIcon_3,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      "icon-4": /* @__PURE__ */ React16.createElement(
        IcIcon_4,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      ),
      Koreai_logo: /* @__PURE__ */ React16.createElement(
        Koreai_logo,
        {
          width: width8,
          height,
          color: color ? color : Color_default.white
        }
      )
    };
    return iconsMap[name];
  }
};

// bot-sdk/components/CollapsableContainer.tsx
init_esm_shims();
import React17, { useState } from "react";
import { View as View5 } from "react-native";
import Animated2, {
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from "react-native-reanimated";
var CollapsableContainer = ({
  children,
  expanded
}) => {
  const [height, setHeight] = useState(0);
  const animatedHeight = useSharedValue(0);
  const onLayout = (event) => {
    const onLayoutHeight = event.nativeEvent.layout.height;
    if (onLayoutHeight > 0 && height !== onLayoutHeight) {
      setHeight(onLayoutHeight);
    }
  };
  const collapsableStyle = useAnimatedStyle(() => {
    animatedHeight.value = expanded ? withTiming(height) : withTiming(0);
    return {
      height: animatedHeight.value
    };
  }, [expanded, height]);
  return /* @__PURE__ */ React17.createElement(Animated2.View, { style: [collapsableStyle, { overflow: "scroll" }] }, /* @__PURE__ */ React17.createElement(View5, { style: { position: "relative" }, onLayout }, children));
};

// bot-sdk/templates/AdvancedListTemplate.tsx
init_Color();
init_Constant();

// bot-sdk/components/CustomRadioButton.tsx
init_esm_shims();
import * as React18 from "react";
import { TouchableOpacity as TouchableOpacity4, View as View6, Text as Text5, StyleSheet as StyleSheet4 } from "react-native";
var CustomRadioButton = ({
  id,
  label,
  value,
  selected = false,
  onPress,
  size = 20,
  borderSize = 2,
  color = "#007AFF",
  borderColor = "#CCCCCC",
  labelStyle,
  containerStyle: containerStyle2
}) => {
  console.log(`CustomRadioButton ${id} rendered with selected: ${selected}`);
  const handlePress = () => {
    console.log(`RadioButton ${id} pressed, current selected: ${selected}`);
    if (onPress) {
      onPress(id);
    }
  };
  const outerCircleStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderWidth: selected ? 3 : borderSize,
    borderColor: selected ? color : borderColor,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: selected ? "#E3F2FD" : "white"
  };
  const innerCircleStyle = {
    width: size * 0.6,
    height: size * 0.6,
    borderRadius: size * 0.6 / 2,
    backgroundColor: selected ? color : "transparent"
  };
  return /* @__PURE__ */ React18.createElement(
    TouchableOpacity4,
    {
      style: [styles5.container, containerStyle2],
      onPress: handlePress,
      activeOpacity: 0.7
    },
    /* @__PURE__ */ React18.createElement(View6, { style: outerCircleStyle }, /* @__PURE__ */ React18.createElement(View6, { style: innerCircleStyle })),
    label && /* @__PURE__ */ React18.createElement(Text5, { style: [styles5.label, labelStyle] }, label)
  );
};
var CustomRadioGroup = ({
  radioButtons,
  onPress,
  containerStyle: containerStyle2,
  color = "#007AFF",
  // Default blue for selected state
  borderColor = "#CCCCCC"
  // Default gray for unselected border
}) => {
  const handlePress = (selectedId) => {
    console.log(`RadioGroup received press for: ${selectedId}`);
    if (onPress) {
      onPress(selectedId);
    }
  };
  return /* @__PURE__ */ React18.createElement(View6, { style: [styles5.groupContainer, containerStyle2] }, radioButtons.map((button, index) => {
    const radioProps = {
      id: button.id,
      label: button.label,
      value: button.value,
      selected: button.selected,
      size: button.size,
      borderSize: button.borderSize,
      // Individual button colors override group colors
      color: button.color || color,
      borderColor: button.borderColor || borderColor,
      labelStyle: button.labelStyle,
      containerStyle: button.containerStyle,
      onPress: handlePress
    };
    return React18.createElement(CustomRadioButton, {
      ...radioProps,
      key: `radio-${index}-${button.id}`
    });
  }));
};
var RadioButton = CustomRadioButton;
var CustomRadioButton_default = CustomRadioGroup;
var styles5 = StyleSheet4.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
    paddingVertical: 4
  },
  label: {
    marginLeft: 8,
    fontSize: 16,
    color: "#333333",
    flex: 1
  },
  groupContainer: {
    backgroundColor: "transparent"
  }
});

// bot-sdk/theme/styles.tsx
init_esm_shims();
init_helpers();
init_Color();
import { StyleSheet as StyleSheet5 } from "react-native";
var TEMPLATE_STYLE_VALUES = {
  BORDER_WIDTH: StyleSheet5.hairlineWidth,
  BORDER_COLOR: "#728387",
  //'#E0E1E9',
  BORDER_RADIUS: 6,
  BUBBLE_RADIUS: 8,
  TEXT_COLOR: Color_default.text_color,
  //'#202124',
  TEXT_SIZE: 14,
  FONT_FAMILY: "Inter",
  SUB_TEXT_SIZE: normalize(13),
  TEMPLATE_RIGHT_MARGIN: 12,
  TEMPLATE_LEFT_MARGIN: 12,
  MIN_WIDTH: 200,
  VIEW_MORE_TEXT_COLOR: "#4B4EDE"
  // TEXT_SIZE1: [{small: normalize(12)}],
};
var botTimeStyles = {
  medium: StyleSheet5.create({
    size: {
      fontSize: normalize(11)
    }
  }),
  small: StyleSheet5.create({
    size: {
      fontSize: normalize(10)
    }
  }),
  large: StyleSheet5.create({
    size: {
      fontSize: normalize(14)
    }
  })
};
var BOT_STYLES = {
  medium: StyleSheet5.create({
    size: {
      fontSize: 14
    }
  }),
  small: StyleSheet5.create({
    size: {
      fontSize: 12
    }
  }),
  large: StyleSheet5.create({
    size: {
      fontSize: 18
    }
  })
};
var botStyles = new Proxy(BOT_STYLES, {
  get(target, prop) {
    if (typeof prop === "string" && prop in target) {
      return target[prop];
    }
    return target.medium;
  }
});
var image_size = {
  medium: StyleSheet5.create({
    size: {
      height: normalize(50),
      width: normalize(50)
    }
  }),
  small: StyleSheet5.create({
    size: {
      height: normalize(25),
      width: normalize(25)
    }
  }),
  large: StyleSheet5.create({
    size: {
      height: normalize(70),
      width: normalize(70)
    }
  })
};
var rightBubbleStyles = {
  balloon: StyleSheet5.create({
    bubble_style: {
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      borderBottomRightRadius: 2,
      borderBottomLeftRadius: 8
    }
  }),
  rounded: StyleSheet5.create({
    bubble_style: {
      borderBottomLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      borderTopRightRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      borderTopLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      borderBottomRightRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS
    }
  }),
  rectangle: StyleSheet5.create({
    bubble_style: {
      // borderBottomLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      // borderTopRightRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      // borderTopLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      // borderBottomStartRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
    }
  })
};
var leftBubbleStyles = {
  balloon: StyleSheet5.create({
    bubble_style: {
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      borderBottomRightRadius: 8,
      borderBottomLeftRadius: 2
    }
  }),
  rounded: StyleSheet5.create({
    bubble_style: {
      borderBottomLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      borderTopRightRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      borderTopLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      borderBottomRightRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS
    }
  }),
  rectangle: StyleSheet5.create({
    bubble_style: {
      // borderBottomLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      // borderTopRightRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      // borderTopLeftRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
      // borderBottomStartRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS,
    }
  })
};

// bot-sdk/templates/AdvancedListTemplate.tsx
init_RenderImage();

// bot-sdk/theme/themeHelper.tsx
init_esm_shims();
function getButtonTheme(propsTheme) {
  const bodyBtn = propsTheme?.v3?.body?.buttons || propsTheme?.v3?.body?.button;
  const btnBg = bodyBtn?.bg_color || bodyBtn?.bgColor;
  const btnColor = bodyBtn?.color || bodyBtn?.textColor;
  let theme = {
    ACTIVE_BG_COLOR: btnBg || "#1B365D",
    ACTIVE_TXT_COLOR: btnColor || "#FFFFFF",
    INACTIVE_BG_COLOR: "#101828",
    INACTIVE_TXT_COLOR: "#1d2939"
  };
  if (!propsTheme) {
    return theme;
  }
  if (propsTheme.v3?.general?.colors?.useColorPaletteOnly) {
    theme = {
      ...theme,
      ACTIVE_BG_COLOR: propsTheme.v3?.general?.colors?.primary || theme.ACTIVE_BG_COLOR,
      ACTIVE_TXT_COLOR: propsTheme.v3?.general?.colors?.primary_text || theme.ACTIVE_TXT_COLOR,
      INACTIVE_BG_COLOR: propsTheme.v3?.general?.colors?.secondary || "#101828",
      INACTIVE_TXT_COLOR: propsTheme.v3?.general?.colors?.secondary_text || "#1d2939"
    };
  }
  if (btnBg) {
    theme.ACTIVE_BG_COLOR = btnBg;
  }
  if (btnColor) {
    theme.ACTIVE_TXT_COLOR = btnColor;
  }
  return theme;
}
function getBubbleTheme(propsTheme) {
  let theme = {
    BUBBLE_LEFT_BG_COLOR: "#3F51B5",
    BUBBLE_LEFT_TEXT_COLOR: "#FFFFFF",
    BUBBLE_RIGHT_BG_COLOR: "#3F51B5",
    BUBBLE_RIGHT_TEXT_COLOR: "#ffffff"
  };
  if (!propsTheme) {
    return theme;
  }
  if (propsTheme.v3?.body?.user_message) {
    theme = {
      ...theme,
      BUBBLE_RIGHT_BG_COLOR: propsTheme.v3?.body?.user_message.bg_color || "#3F51B5",
      BUBBLE_RIGHT_TEXT_COLOR: propsTheme.v3?.body?.user_message.color || "#FFFFFF"
    };
  }
  if (propsTheme.v3?.body?.bot_message) {
    theme = {
      ...theme,
      BUBBLE_LEFT_BG_COLOR: propsTheme.v3?.body?.bot_message.bg_color || "#3F51B5",
      BUBBLE_LEFT_TEXT_COLOR: propsTheme.v3?.body?.bot_message.color || "#FFFFFF"
    };
  }
  if (propsTheme.v3?.general?.colors?.useColorPaletteOnly) {
    theme = {
      ...theme,
      BUBBLE_LEFT_BG_COLOR: propsTheme.v3?.general?.colors?.secondary || "#3F51B5",
      BUBBLE_LEFT_TEXT_COLOR: propsTheme.v3?.general?.colors?.primary_text || "#FFFFFF",
      BUBBLE_RIGHT_BG_COLOR: propsTheme.v3?.general?.colors?.primary || "#3F51B5",
      BUBBLE_RIGHT_TEXT_COLOR: propsTheme.v3?.general?.colors?.secondary_text || "#FFFFFF"
    };
  }
  return theme;
}

// bot-sdk/templates/AdvancedListTemplate.tsx
import "dayjs/locale/en";
import advancedFormat from "dayjs/plugin/advancedFormat";
import customParseFormat from "dayjs/plugin/customParseFormat";
dayjs2.extend(advancedFormat);
dayjs2.extend(customParseFormat);
var windowWidth = Dimensions3.get("window").width;
var LIST_TEMPLATE_TYPES = {
  NORMAL: "normal",
  DEFAULT: "default"
};
var koraStyles = StyleSheet6.create({
  pbutton: {
    backgroundColor: "#0D6EFD"
    //border: 0,
    // padding: 7px 20px,
    // fontweight: normal,
    // fontsize: 14px,
    // lineheight: 20px,
    // cursor: pointer,
    // background: #0D6EFD,
    // borderradius: 4px,
    // color: #FFFFFF,
    // width: 100%,
    // margin: 0 5px,
    // textalign: center,
  },
  sbutton: {
    backgroundColor: "#FFFFFF",
    // padding: 7px 20px,
    // fontweight: normal,
    // fontsize: 14px,
    // lineheight: 20px,
    // cursor: pointer,
    // width: 100%,
    // margin: 0 5px,
    // background: #FFFFFF,
    // border: 1px solid
    borderColor: "#BDC1C6",
    borderWidth: 1
    // boxsizing: borderbox,
    // borderradius: 4px,
    // color: #202124,
    // textalign: center,
  },
  pbutton_text: {
    //border: 0,
    // padding: 7px 20px,
    // fontweight: normal,
    // fontsize: 14px,
    // lineheight: 20px,
    // cursor: pointer,
    // background: #0D6EFD,
    // borderradius: 4px,
    color: "#FFFFFF"
    // width: 100%,
    // margin: 0 5px,
    // textalign: center,
  },
  sbutton_text: {
    // padding: 7px 20px,
    // fontweight: normal,
    // fontsize: 14px,
    // lineheight: 20px,
    // cursor: pointer,
    // width: 100%,
    // margin: 0 5px,
    // background: #FFFFFF,
    // border: 1px solid #BDC1C6,
    // boxsizing: borderbox,
    // borderradius: 4px,
    color: "#202124"
    // textalign: center,
  }
});
var AdvancedListTemplate = class extends BaseView_default {
  popoverRef;
  popoverBtnRef;
  constructor(props) {
    super(props);
    this.state = {
      otherOptions: [],
      payload: this.props.payload,
      listItems: [],
      radioOtherOptions: []
    };
  }
  renderImage(imageObj) {
    return /* @__PURE__ */ React19.createElement(
      RenderImage_default,
      {
        image: imageObj?.image,
        iconShape: imageObj?.iconShape,
        iconSize: imageObj?.iconSize,
        width: imageObj?.width,
        height: imageObj?.height
      }
    );
  }
  componentDidMount() {
    let listItems = [];
    let splitIndex = (this.props.payload?.listItems?.length >= this.props.payload?.listItemDisplayCount ? this.props.payload?.listItemDisplayCount : this.props.payload?.listItems?.length) || 0;
    listItems = this.props.payload?.listItems?.slice(0, splitIndex);
    listItems = listItems.map((item) => {
      return {
        ...item,
        defaultIsCollapsed: item?.isCollapsed
      };
    });
    this.setState({
      listItems
    });
  }
  listViewTemplate = (payload) => {
    let viewType = payload?.listViewType;
    switch (viewType) {
      case LIST_TEMPLATE_TYPES.NORMAL:
        return /* @__PURE__ */ React19.createElement(Text6, null, TEMPLATE_TYPES.ADVANCED_LIST_TEMPLATE, "_", viewType, "_pending");
      case LIST_TEMPLATE_TYPES.DEFAULT:
        return this.defaultListView(payload, this.state.listItems);
      default:
        return this.defaultListView(payload, this.state.listItems);
    }
  };
  defaultListView = (payload, listItems) => {
    if (!listItems || listItems?.length === 0) {
      return /* @__PURE__ */ React19.createElement(React19.Fragment, null);
    }
    let title = payload?.title || void 0;
    if (title && title?.trim() === "") {
      title = void 0;
    }
    let modalTitle = payload?.description || void 0;
    if (modalTitle && modalTitle?.trim() === "") {
      modalTitle = void 0;
    }
    return /* @__PURE__ */ React19.createElement(
      View7,
      {
        style: { backgroundColor: Color_default.white, width: windowWidth / 4 * 3.5 }
      },
      /* @__PURE__ */ React19.createElement(
        View7,
        {
          style: [
            styles6.default_main_container,
            { backgroundColor: Color_default.white }
          ]
        },
        title && /* @__PURE__ */ React19.createElement(
          Text6,
          {
            style: [
              styles6.main_title,
              {
                color: "#444444",
                fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
              },
              botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
            ]
          },
          title
        ),
        modalTitle && /* @__PURE__ */ React19.createElement(
          Text6,
          {
            style: [
              styles6.main_sub_title,
              {
                color: "#A4A4A4",
                fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
              },
              botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
            ]
          },
          modalTitle
        ),
        listItems && /* @__PURE__ */ React19.createElement(
          FlatList,
          {
            data: listItems,
            removeClippedSubviews: false,
            scrollIndicatorInsets: { top: 0, left: 20, bottom: 0, right: 0 },
            automaticallyAdjustContentInsets: false,
            renderItem: this.renderDefaultListViewItem
          }
        )
      ),
      payload?.seeMore && /* @__PURE__ */ React19.createElement(View7, { style: styles6.see_main }, /* @__PURE__ */ React19.createElement(
        TouchableOpacity5,
        {
          onPress: () => {
            if (this.props.onListItemClick) {
              this.props.onListItemClick(
                this.props.payload?.template_type.trim(),
                this.props.payload?.listItems,
                true,
                this.props?.theme
              );
            }
          },
          style: styles6.see_sub
        },
        /* @__PURE__ */ React19.createElement(Text6, { style: styles6.see_more_text }, "See More")
      ))
    );
  };
  renderDefaultListViewItem = ({ item, index }) => {
    let infoList = item?.textInformation || void 0;
    let Wrapper;
    if (item?.type) {
      switch (item?.type) {
        case "url":
        case "web_url":
        case "postback":
          Wrapper = TouchableOpacity5;
          break;
        default:
          Wrapper = View7;
      }
    } else {
      Wrapper = View7;
    }
    return /* @__PURE__ */ React19.createElement(View7, { key: index + "_id", style: styles6.main }, index !== 0 && /* @__PURE__ */ React19.createElement(View7, { style: styles6.line }), /* @__PURE__ */ React19.createElement(
      Wrapper,
      {
        style: {
          flexDirection: "column"
        },
        onPress: () => {
          if (item?.type && this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload?.template_type.trim(),
              {
                ...item
              }
            );
          }
        }
      },
      /* @__PURE__ */ React19.createElement(View7, { style: {} }, this.renderHeaderView(
        item,
        index,
        item?.isCollapsed,
        item?.defaultIsCollapsed
      ), /* @__PURE__ */ React19.createElement(CollapsableContainer, { expanded: !item?.isCollapsed }, /* @__PURE__ */ React19.createElement(View7, { style: { flex: 1 } }, infoList?.map((info, i) => {
        let isLeft = info?.iconAlignment === "left" || true;
        let icon = info?.icon || null;
        if (icon?.trim() === "") {
          icon = null;
        }
        return /* @__PURE__ */ React19.createElement(
          View7,
          {
            key: i + "",
            style: [styles6.imageStyle1, { marginStart: 5, flex: 1 }]
          },
          isLeft ? /* @__PURE__ */ React19.createElement(
            View7,
            {
              style: {
                flexDirection: "row"
              }
            },
            icon && /* @__PURE__ */ React19.createElement(View7, { style: [styles6.info_main_container] }, this.renderImage({
              image: icon,
              iconShape: info?.iconShape,
              iconSize: info?.iconSize,
              width: 15,
              height: 15
            })),
            info?.title && /* @__PURE__ */ React19.createElement(
              Text6,
              {
                numberOfLines: 1,
                style: [
                  styles6.item_title1,
                  { color: "#202124" },
                  icon ? { marginLeft: 10 } : {},
                  {
                    color: "#444444",
                    fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                  },
                  botStyles["small"]?.size
                ]
              },
              info.title
            )
          ) : /* @__PURE__ */ React19.createElement(View7, { style: { flexDirection: "row" } }, info?.title && /* @__PURE__ */ React19.createElement(
            Text6,
            {
              numberOfLines: 1,
              style: [
                styles6.item_title1,
                { color: "#202124" },
                icon ? { marginRight: 10 } : {},
                {
                  color: "#444444",
                  fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                },
                botStyles["small"]?.size
              ]
            },
            info.title
          ), icon && /* @__PURE__ */ React19.createElement(View7, { style: [styles6.info_main_container, {}] }, this.renderImage({
            image: icon,
            iconShape: info?.iconShape,
            iconSize: info?.iconSize,
            width: 10,
            height: 15
          })))
        );
      }))))
    ), this.renderTableListData(item), item?.defaultIsCollapsed ? /* @__PURE__ */ React19.createElement(CollapsableContainer, { expanded: !item?.isCollapsed }, /* @__PURE__ */ React19.createElement(View7, { style: {} }, this.renderOtherOptions(item), " ", this.renderButtons(item))) : /* @__PURE__ */ React19.createElement(React19.Fragment, null, this.renderOtherOptions(item), this.renderButtons(item)));
  };
  renderSenderView = (user) => {
    if (!user) {
      return /* @__PURE__ */ React19.createElement(React19.Fragment, null);
    }
    if (!user?.id && user?.senderInitials && user?.color) {
      return /* @__PURE__ */ React19.createElement(
        View7,
        {
          style: [
            styles6.circleStyle,
            styles6.assigne_container,
            { backgroundColor: user?.color }
          ]
        },
        /* @__PURE__ */ React19.createElement(
          Text6,
          {
            style: [
              styles6.assigne_text,
              {
                color: "#444444",
                fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
              },
              botStyles["small"]?.size
            ]
          },
          user?.senderInitials
        )
      );
    }
    return /* @__PURE__ */ React19.createElement(View7, { style: [styles6.circleStyle, { marginEnd: 6 }] }, /* @__PURE__ */ React19.createElement(
      UserAvatar,
      {
        color: user?.color,
        name: user?.fN,
        size: 32,
        borderRadius: 32,
        style: styles6.circleStyle,
        textStyle: { fontSize: normalize(18) },
        profileIcon: user?.icon,
        userId: user?.id
      }
    ));
  };
  renderHeaderView = (item, index, expanded, defaultIsCollapsed) => {
    if (!item) {
      return null;
    }
    let description = item?.description || void 0;
    if (description) {
      description = description?.replace?.(/\n/g, " ");
    }
    let icon = item?.icon;
    if (icon?.trim() === "") {
      icon = null;
    }
    let descriptionIcon = item?.descriptionIcon;
    if (descriptionIcon?.trim() === "") {
      descriptionIcon = null;
    }
    let title = item?.title;
    if (title?.trim() === "") {
      title = null;
    }
    const Wrapper = item?.defaultIsCollapsed ? TouchableOpacity5 : View7;
    let elementStyles;
    if (item?.elementStyles) {
      elementStyles = convertToRNStyle(item?.elementStyles);
    }
    let descriptionStyles;
    if (item?.descriptionStyles) {
      descriptionStyles = convertToRNStyle(item?.descriptionStyles);
    }
    let titleStyles;
    if (item?.titleStyles) {
      titleStyles = convertToRNStyle(item?.titleStyles);
    }
    return /* @__PURE__ */ React19.createElement(
      Wrapper,
      {
        key: index + " " + index,
        onPress: () => {
          const newList = this.state?.listItems?.map(
            (value, i) => {
              if (i === index) {
                return {
                  ...value,
                  isCollapsed: !item?.isCollapsed
                };
              }
              return value;
            }
          );
          this.setState({
            listItems: newList || []
          });
          item = {
            ...item,
            isCollapsed: !item?.isCollapsed
          };
        },
        style: [styles6.header_view_con, elementStyles]
      },
      icon && /* @__PURE__ */ React19.createElement(
        View7,
        {
          style: [
            styles6.header_view_container,
            styles6.header_view_container1
          ]
        },
        this.renderImage({
          image: icon,
          iconShape: item?.iconShape,
          iconSize: "medium"
        })
      ),
      item?.sender && this.renderSenderView(item.sender),
      /* @__PURE__ */ React19.createElement(
        View7,
        {
          style: [
            styles6.header_sub_con,
            item?.elementStyles && {
              backgroundColor: item?.elementStyles?.background || "transparent"
            }
          ]
        },
        /* @__PURE__ */ React19.createElement(View7, { style: { flex: 1 } }, title && /* @__PURE__ */ React19.createElement(
          Text6,
          {
            numberOfLines: 1,
            style: [
              styles6.item_title,
              {
                fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
              },
              {
                color: "#444444",
                ...botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
              },
              titleStyles
            ]
          },
          title
        ), description && /* @__PURE__ */ React19.createElement(
          Text6,
          {
            numberOfLines: 1,
            style: [
              styles6.item_desc,
              { marginBottom: 5 },
              {
                fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
              },
              {
                color: "#444444",
                ...botStyles["small"]?.size
              },
              descriptionStyles
            ]
          },
          description
        )),
        descriptionIcon && /* @__PURE__ */ React19.createElement(
          View7,
          {
            style: [
              styles6.header_view_container,
              styles6.header_view_container2
            ]
          },
          this.renderImage({
            image: descriptionIcon,
            iconShape: item?.iconShape,
            iconSize: "small"
          })
        )
      ),
      this.renderHederOptions(item, expanded, defaultIsCollapsed)
    );
  };
  dateToFromNowDaily = (dateStr) => {
    if (!dateStr) {
      return "";
    }
    const date = dayjs2(dateStr).toDate();
    const now = dayjs2();
    const diffInDays = now.diff(date, "day");
    if (diffInDays === 0) {
      return dayjs2(date).format("hh:mm a - [Today]");
    } else if (diffInDays === -1) {
      return dayjs2(date).format("hh:mm a - [Yesterday]");
    } else if (diffInDays === 1) {
      return dayjs2(date).format("hh:mm a - [Tomorrow]");
    } else if (diffInDays < -1 && diffInDays >= -7) {
      return dayjs2(date).format("hh:mm a - [Last] dddd");
    } else if (diffInDays > 1 && diffInDays <= 7) {
      return dayjs2(date).format("dddd");
    } else {
      return dayjs2(date).format("ddd, MMM D, YYYY hh:mm a");
    }
  };
  renderHederOptions = (item, expanded, defaultIsCollapsed) => {
    if (!item || !item?.headerOptions) {
      return null;
    }
    let options = item.headerOptions;
    return options?.map((item2, index) => {
      if (!(item2?.type || item2?.contenttype)) {
        return null;
      }
      const item_type = item2?.contenttype || item2?.type;
      switch (item_type) {
        case "icon":
          return /* @__PURE__ */ React19.createElement(View7, { key: index + " " + index, style: [styles6.icon_type_con] }, item2?.icon && /* @__PURE__ */ React19.createElement(View7, { style: styles6.icon_type_sub1 }, /* @__PURE__ */ React19.createElement(
            Image5,
            {
              style: [
                styles6.image,
                defaultIsCollapsed && {
                  transform: [{ rotate: expanded ? "90deg" : "180deg" }]
                }
              ],
              source: { uri: item2.icon },
              resizeMode: "contain"
            }
          )));
        case "text":
          let value = item2?.value;
          if (this.props?.payload?.localTemplateName === "email-lookup") {
            value = this.dateToFromNowDaily(value);
          }
          return /* @__PURE__ */ React19.createElement(View7, { key: index + " " + index, style: { justifyContent: "center" } }, item2?.value && /* @__PURE__ */ React19.createElement(
            Text6,
            {
              style: [
                {
                  color: item2?.styles?.color || "#444444",
                  fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                },
                botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
              ]
            },
            value + ""
          ));
        case "button":
          return /* @__PURE__ */ React19.createElement(
            View7,
            {
              key: index + " " + index,
              style: {
                justifyContent: "center",
                alignItems: "center"
              }
            },
            /* @__PURE__ */ React19.createElement(
              TouchableOpacity5,
              {
                onPress: () => {
                  this.props.onListItemClick(
                    this.props.payload?.template_type.trim(),
                    { ...item2, item_type }
                  );
                },
                style: [
                  styles6.item_button,
                  item2?.buttonStyles?.background && {
                    backgroundColor: item2?.buttonStyles?.background
                  },
                  item2?.buttonStyles?.border && {
                    borderColor: item2?.buttonStyles?.border?.split(" ")?.[2] || Color_default.white,
                    borderWidth: 1
                  }
                ]
              },
              /* @__PURE__ */ React19.createElement(
                Text6,
                {
                  style: [
                    {
                      fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                    },
                    item2?.buttonStyles ? {
                      color: item2?.buttonStyles?.color
                    } : {
                      color: "#444444"
                    },
                    botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                  ]
                },
                item2?.title
              )
            )
          );
        case "dropdown":
          return /* @__PURE__ */ React19.createElement(
            LazyPopover_default,
            {
              key: index + " " + index,
              ref: (ref) => this.popoverRef = ref,
              isVisible: this.state.showPopover,
              onRequestClose: () => {
                this.setState({
                  showPopover: false
                });
              },
              from: /* @__PURE__ */ React19.createElement(
                TouchableOpacity5,
                {
                  style: styles6.popover_main,
                  onPress: () => {
                    this.setState({
                      showPopover: true
                    });
                  }
                },
                /* @__PURE__ */ React19.createElement(
                  SvgIcon,
                  {
                    name: "ThreeDots",
                    width: normalize(18),
                    height: normalize(18)
                  }
                )
              )
            },
            /* @__PURE__ */ React19.createElement(View7, { style: { marginTop: 5 } }, item2?.dropdownOptions?.map((option, index2) => {
              return /* @__PURE__ */ React19.createElement(
                TouchableOpacity5,
                {
                  key: index2 + "",
                  onPress: () => {
                    this.setState({
                      showPopover: false
                    });
                    this.props.onListItemClick(
                      this.props.payload?.template_type.trim(),
                      { ...option, item_type }
                    );
                  },
                  style: styles6.opt_title_con
                },
                /* @__PURE__ */ React19.createElement(View7, null, /* @__PURE__ */ React19.createElement(
                  Text6,
                  {
                    style: [
                      {
                        color: "#444444",
                        fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                      },
                      botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                    ]
                  },
                  option?.title
                ))
              );
            }))
          );
      }
      return /* @__PURE__ */ React19.createElement(Text6, null, item2?.type);
    });
  };
  renderOtherOptions = (item) => {
    if (!item || !item.optionsData) {
      return /* @__PURE__ */ React19.createElement(React19.Fragment, null);
    }
    let listItems = item?.optionsData.map((item2) => {
      return {
        ...item2,
        isChecked: false,
        id: item2.id + "_" + item2.type
      };
    });
    let isRadio = listItems.filter((item2) => item2.type === "radio")?.[0];
    let radioButtons = listItems.map((item2, _index) => {
      const isSelected = this.state.radioOtherOptions.some((selectedItem) => selectedItem.id === item2.id);
      return {
        id: item2.id,
        label: item2.label,
        value: item2.label,
        selected: isSelected,
        // Use radioOtherOptions state instead of item.isChecked
        labelStyle: {
          color: "#444444",
          fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter",
          ...botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
        },
        // Allow customization of colors through item properties
        // Only set individual colors if they exist in the item data
        // This allows RadioGroup colors to take effect as fallback
        ...item2.borderColor && { borderColor: item2.borderColor },
        ...item2.color && { color: item2.color },
        ...item2.size && { size: item2.size },
        ...item2.borderSize && { borderSize: item2.borderSize }
      };
    });
    if (isRadio) {
      let filterList = this.state.radioOtherOptions.filter(
        (obj) => obj?.isChecked
      );
      const buttonTheme = getBubbleTheme(this.props.theme);
      return /* @__PURE__ */ React19.createElement(View7, { style: { backgroundColor: "transparent" } }, /* @__PURE__ */ React19.createElement(
        CustomRadioButton_default,
        {
          radioButtons,
          color: buttonTheme.BUBBLE_RIGHT_BG_COLOR,
          borderColor: buttonTheme.BUBBLE_LEFT_BG_COLOR,
          containerStyle: {
            alignItems: "flex-start",
            marginStart: 10
          },
          onPress: (setSelectedId) => {
            let selectedItem = listItems.filter(
              (btn) => btn.id === setSelectedId
            );
            let isSelect = !selectedItem[0].isChecked;
            let obj = {
              ...selectedItem[0],
              isChecked: isSelect
            };
            this.setSeletedSlot(obj, isSelect, true);
          }
        }
      ));
    }
    return listItems && /* @__PURE__ */ React19.createElement(View7, null, /* @__PURE__ */ React19.createElement(
      FlatList,
      {
        data: listItems,
        renderItem: this.renderOtherOptionItem
      }
    ));
  };
  renderTableListData = (item) => {
    if (!item || !item.tableListData || !item.tableListData?.[0]?.rowData) {
      return /* @__PURE__ */ React19.createElement(React19.Fragment, null);
    }
    let listItems = item.tableListData?.[0]?.rowData;
    return listItems && /* @__PURE__ */ React19.createElement(View7, { style: styles6.table_main_con }, listItems.map((item2, index) => {
      return this.renderTableListItem({ item: item2, index });
    }));
  };
  renderTableListItem = ({ item, index }) => {
    return /* @__PURE__ */ React19.createElement(View7, { key: index + "", style: styles6.table_item_con }, /* @__PURE__ */ React19.createElement(View7, { style: { minHeight: 20, minWidth: 20 } }, item.icon && this.renderImage({
      image: item.icon,
      iconShape: item?.iconShape,
      width: 14,
      height: 14,
      iconSize: item?.iconSize || "medium"
    })), /* @__PURE__ */ React19.createElement(View7, { style: styles6.table_sub2 }, /* @__PURE__ */ React19.createElement(
      Text6,
      {
        style: [
          {
            color: "#444444",
            fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
          },
          botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
        ]
      },
      item?.title
    ), /* @__PURE__ */ React19.createElement(
      Text6,
      {
        style: [
          {
            color: "#444444",
            fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
          },
          botStyles["small"]?.size
        ]
      },
      item?.description
    )));
  };
  setSeletedSlot = (item, isSelect, isFromRadio) => {
    let newArrayList = isFromRadio ? [...this.state.radioOtherOptions] : [...this.state.otherOptions];
    if (isSelect) {
      if (isFromRadio) {
        newArrayList = [item];
      } else {
        newArrayList.push(item);
      }
    } else {
      newArrayList = newArrayList.filter((obj) => obj.id !== item.id);
    }
    if (isFromRadio) {
      this.setState({
        radioOtherOptions: newArrayList
      }, () => {
        this.forceUpdate();
      });
    } else {
      this.setState({
        otherOptions: newArrayList
      });
    }
  };
  renderOtherOptionItem = ({ item, index }) => {
    const buttontheme = getBubbleTheme(this.props.theme);
    let filterList = this.state.otherOptions.filter(
      (obj) => obj?.id === item?.id
    );
    if (filterList?.length !== 0) {
      item = {
        ...item,
        isChecked: filterList?.[0]?.isChecked
      };
    }
    const Wrapper = item?.type === "checkbox" ? TouchableOpacity5 : View7;
    return /* @__PURE__ */ React19.createElement(View7, { key: index + "_id1" }, /* @__PURE__ */ React19.createElement(
      Wrapper,
      {
        onPress: () => {
          let isSelect = !item.isChecked;
          let obj = {
            ...item,
            isChecked: isSelect
          };
          this.setSeletedSlot(obj, isSelect);
        },
        style: styles6.other_opt_con
      },
      item.type === "checkbox" && /* @__PURE__ */ React19.createElement(View7, { style: { flexDirection: "row" } }, /* @__PURE__ */ React19.createElement(
        CustomCheckBox_default,
        {
          style: styles6.check_box,
          checkBoxColor: "#3c51f0",
          isChecked: item.isChecked,
          onClick: () => {
            let isSelect = !item.isChecked;
            let obj = {
              ...item,
              isChecked: isSelect
            };
            this.setSeletedSlot(obj, isSelect);
          },
          selectedColor: buttontheme.BUBBLE_RIGHT_BG_COLOR || "#3c51f0",
          unselectedColor: buttontheme.BUBBLE_LEFT_BG_COLOR || "#CCCCCC",
          selectedBackgroundColor: "transparent",
          size: item.size || 24,
          borderWidth: item.borderWidth || 2
        }
      ), /* @__PURE__ */ React19.createElement(
        Text6,
        {
          style: [
            styles6.check_box_text,
            {
              color: "#444444",
              fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
            },
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
          ]
        },
        item.label
      )),
      item.type === "radio" && /* @__PURE__ */ React19.createElement(
        RadioButton,
        {
          id: item?.id,
          label: item.label,
          value: item.label,
          selected: item.isChecked,
          onPress: (_id) => {
          }
        }
      )
    ));
  };
  renderButtons = (item) => {
    const buttonTheme = getBubbleTheme(this.props.theme);
    if (item && item?.buttons && item?.buttons?.length > 0) {
      let displayLimit = item?.buttonsLayout?.displayLimit?.count || 4;
      let listItems = [];
      console.log("displayLimit", displayLimit);
      let splitIndex = (item?.buttons?.length >= displayLimit ? displayLimit : item?.buttons?.length) || 0;
      listItems = item?.buttons?.slice(0, splitIndex);
      let buttonAligment = item?.buttonsLayout?.buttonAligment || item?.buttonAligment || "left";
      return /* @__PURE__ */ React19.createElement(
        View7,
        {
          style: [
            styles6.buttons_container,
            buttonAligment === "fullwidth" && styles6.full_width1,
            buttonAligment === "right" && styles6.right1
          ]
        },
        listItems?.map((button, index) => {
          return /* @__PURE__ */ React19.createElement(
            View7,
            {
              key: index + "_button_wrapper",
              style: buttonAligment === "fullwidth" ? styles6.full_width_button_spacing : void 0
            },
            /* @__PURE__ */ React19.createElement(
              TouchableOpacity5,
              {
                key: index + "",
                onPress: () => {
                  if (this.props.onListItemClick) {
                    let other = {};
                    let allSelections = [];
                    if (this.state.otherOptions?.length > 0) {
                      allSelections = [...allSelections, ...this.state.otherOptions];
                    }
                    if (this.state.radioOtherOptions?.length > 0) {
                      allSelections = [...allSelections, ...this.state.radioOtherOptions];
                    }
                    if (allSelections.length > 0) {
                      let msz = button.title + ": ";
                      allSelections.map((obj) => {
                        msz = msz + obj.value + ",";
                      });
                      other = {
                        title: msz,
                        payload: msz,
                        selectedOptions: allSelections
                        // Include structured data
                      };
                    }
                    this.props.onListItemClick(
                      this.props.payload?.template_type,
                      {
                        ...button,
                        ...other
                      }
                    );
                  }
                },
                style: [
                  styles6.button_container,
                  button?.class === "p-button" ? koraStyles.pbutton : koraStyles.sbutton,
                  styles6.button_container1,
                  buttonAligment === "fullwidth" && styles6.full_width2,
                  buttonAligment === "left" && {},
                  { backgroundColor: item?.view == "options" ? index % 2 == 0 ? buttonTheme.BUBBLE_RIGHT_BG_COLOR : Color_default.transparent : "#E5E5FD" },
                  { borderColor: item?.view == "options" ? index % 2 == 0 ? buttonTheme.BUBBLE_RIGHT_BG_COLOR : buttonTheme.BUBBLE_LEFT_BG_COLOR : "#DEDDFC" }
                ]
              },
              /* @__PURE__ */ React19.createElement(View7, { style: styles6.btn_main_con }, button?.icon && /* @__PURE__ */ React19.createElement(View7, { style: styles6.btn_icon }, this.renderImage({
                image: button.icon,
                iconShape: button?.iconShape,
                width: 14,
                //14,
                height: 14,
                //8,
                iconSize: button?.iconSize
              })), /* @__PURE__ */ React19.createElement(
                Text6,
                {
                  style: [
                    styles6.button_text,
                    button?.class === "p-button" ? koraStyles.pbutton_text : koraStyles.sbutton_text,
                    {
                      color: item?.view == "options" ? index % 2 == 0 ? buttonTheme.BUBBLE_RIGHT_TEXT_COLOR : buttonTheme.BUBBLE_LEFT_TEXT_COLOR : "#3A35F6",
                      fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                    },
                    botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                  ]
                },
                button.title
              ))
            )
          );
        }),
        item?.buttons?.length > displayLimit && /* @__PURE__ */ React19.createElement(
          LazyPopover_default,
          {
            ref: (ref) => this.popoverBtnRef = ref,
            isVisible: this.state.showBtnPopover,
            onRequestClose: () => {
              this.setState({
                showBtnPopover: false
              });
            },
            from: /* @__PURE__ */ React19.createElement(
              TouchableOpacity5,
              {
                onPress: () => {
                  this.setState({
                    showBtnPopover: true
                  });
                },
                style: [styles6.button_container, styles6.button_container2]
              },
              /* @__PURE__ */ React19.createElement(View7, { style: styles6.btn_sub2 }, /* @__PURE__ */ React19.createElement(
                Text6,
                {
                  style: [
                    styles6.button_text,
                    {
                      color: "#3A35F6",
                      fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                    },
                    botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                  ]
                },
                "... More"
              ))
            )
          },
          /* @__PURE__ */ React19.createElement(View7, { style: { marginTop: 10, marginBottom: 10 } }, item?.buttons?.map((button, index) => {
            return /* @__PURE__ */ React19.createElement(
              TouchableOpacity5,
              {
                key: index + "",
                onPress: () => {
                  if (this.props.onListItemClick) {
                    let other = {};
                    let allSelections = [];
                    if (this.state.otherOptions?.length > 0) {
                      allSelections = [...allSelections, ...this.state.otherOptions];
                    }
                    if (this.state.radioOtherOptions?.length > 0) {
                      allSelections = [...allSelections, ...this.state.radioOtherOptions];
                    }
                    if (allSelections.length > 0) {
                      let msz = button.title + ": ";
                      allSelections.map((obj) => {
                        msz = msz + obj.value + ",";
                      });
                      other = {
                        title: msz,
                        payload: msz,
                        selectedOptions: allSelections
                        // Include structured data
                      };
                    }
                    this.props.onListItemClick(
                      this.props.payload?.template_type,
                      {
                        ...button,
                        ...other
                      }
                    );
                    this.setState({
                      showBtnPopover: false
                    });
                  }
                },
                style: [
                  styles6.button_container,
                  button?.class === "p-button" ? koraStyles.pbutton : koraStyles.sbutton,
                  styles6.button_container1,
                  buttonAligment === "fullwidth" && styles6.full_width2,
                  buttonAligment === "left" && {}
                ]
              },
              /* @__PURE__ */ React19.createElement(View7, { style: styles6.btn_main_con }, button?.icon && /* @__PURE__ */ React19.createElement(View7, { style: styles6.btn_icon }, this.renderImage({
                image: button.icon,
                iconShape: button?.iconShape,
                width: 14,
                //14,
                height: 14,
                //8,
                iconSize: button?.iconSize
              })), /* @__PURE__ */ React19.createElement(
                Text6,
                {
                  style: [
                    styles6.button_text,
                    button?.class === "p-button" ? koraStyles.pbutton_text : koraStyles.sbutton_text,
                    {
                      color: "#3A35F6",
                      fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                    },
                    botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                  ]
                },
                button.title
              ))
            );
          }))
        )
      );
    }
  };
  render() {
    return /* @__PURE__ */ React19.createElement(
      View7,
      {
        style: {
          alignContent: "flex-start",
          justifyContent: "flex-start"
        },
        pointerEvents: this.isViewDisable() ? "none" : "auto"
      },
      this.state?.payload && this.state.listItems && this.listViewTemplate(this.state.payload)
    );
  }
};
var styles6 = StyleSheet6.create({
  image: {
    width: normalize(12),
    height: normalize(12)
  },
  see_more_text: {
    fontSize: normalize(14),
    flexWrap: "wrap",
    flexShrink: 1,
    color: "#0D6EFD"
  },
  see_sub: {
    justifyContent: "flex-start",
    alignContent: "flex-start",
    flexWrap: "wrap",
    paddingBottom: 10,
    paddingTop: 10,
    paddingRight: 5,
    paddingLeft: 20
  },
  see_main: {
    marginEnd: 10,
    justifyContent: "flex-end",
    alignItems: "flex-end"
  },
  popover_main: {
    paddingLeft: 15,
    paddingTop: 10,
    paddingBottom: 10,
    marginRight: -5
    //backgroundColor: 'yellow',
  },
  main: {
    flexDirection: "column",
    marginStart: 10,
    marginEnd: 5,
    paddingStart: 5,
    padding: 5
  },
  check_box_text: {
    color: "black",
    fontSize: normalize(14),
    alignSelf: "center"
  },
  opt_title_con: { padding: 10, marginBottom: 10 },
  icon_type_sub1: {
    marginEnd: 5,
    marginStart: 5
  },
  btn_sub2: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap"
  },
  btn_icon: {
    marginEnd: 5,
    marginStart: 5
  },
  btn_main_con: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap"
  },
  full_width2: {
    alignSelf: "stretch",
    flexGrow: 0,
    marginBottom: 0,
    marginTop: 0,
    width: "100%"
  },
  full_width_button_spacing: {
    paddingVertical: 5,
    width: "100%"
  },
  right1: {
    //flex: 1,
    alignItems: "flex-end",
    justifyContent: "flex-end"
    //backgroundColor: 'yellow',
  },
  full_width1: {
    flexDirection: "column",
    flexWrap: "nowrap",
    flex: 1,
    marginLeft: 10
    //alignItems: 'center',
    //justifyContent: 'center',
  },
  check_box: { paddingLeft: 8, paddingRight: 8 },
  other_opt_con: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "transparent",
    marginBottom: 3
  },
  table_sub2: {
    marginLeft: 5,
    //backgroundColor: 'green',
    minWidth: 50
  },
  table_item_con: {
    flexWrap: "wrap",
    marginBottom: 10,
    flexDirection: "row",
    padding: 5,
    margin: 10
  },
  table_main_con: {
    //flexWrap: 'wrap',
    //flexDirection: 'row',
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    // Align items to the start of the line
    width: "100%"
  },
  icon_type_con: {
    alignItems: "flex-end",
    justifyContent: "center"
  },
  header_sub_con: {
    flexDirection: "row",
    flex: 1
    //marginEnd: 10,
  },
  header_view_con: { flexDirection: "row", marginTop: 5, padding: 10 },
  item_button: {
    backgroundColor: "#E6E6FD",
    borderRadius: 5,
    padding: 6,
    borderWidth: 1,
    borderColor: "#DEDEFC"
  },
  assigne_text: {
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
    fontSize: normalize(15),
    color: "#FFFFFF"
  },
  assigne_container: {
    width: normalize(28),
    height: normalize(28),
    marginEnd: 6,
    alignItems: "center",
    alignContent: "center",
    justifyContent: "center"
  },
  circleStyle: {
    borderColor: "#ffffff",
    //borderWidth: 0.7,
    borderRadius: 50,
    //(48 * 0.62) / 2,
    overflow: "hidden"
  },
  button_container1: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    // flexWrap: 'wrap',
    backgroundColor: "#E5E5FD",
    borderColor: "#DEDDFC",
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
    marginBottom: 5,
    marginLeft: 10,
    marginTop: 5
  },
  button_container2: {
    flexDirection: "row",
    //flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    backgroundColor: "#E5E5FD",
    borderColor: "#DEDDFC",
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
    marginBottom: 5,
    marginLeft: 10,
    marginTop: 5
  },
  button_container: {
    marginRight: 10,
    marginTop: 10,
    borderRadius: 3,
    backgroundColor: "#E7F1FF"
  },
  header_view_container1: {
    alignItems: "flex-start",
    justifyContent: "flex-start"
  },
  header_view_container2: {
    justifyContent: "center",
    alignItems: "center"
  },
  header_view_container: {
    marginEnd: 10,
    marginStart: 10,
    alignItems: "center",
    justifyContent: "center"
  },
  info_main_container: {
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
    marginEnd: 3
  },
  button_text: {
    minWidth: 50,
    padding: 2,
    borderRadius: 8,
    alignSelf: "center",
    color: "#3A35F6",
    alignContent: "center",
    justifyContent: "center"
  },
  default_main_container: {
    borderRadius: 5,
    paddingTop: 10,
    borderWidth: 1,
    borderColor: "#E4E5E7",
    width: "95%",
    alignSelf: "flex-start"
  },
  buttons_container: {
    minWidth: 50,
    flexDirection: "row",
    flexWrap: "wrap"
    // backgroundColor: 'yellow',
  },
  main_title: {
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "600",
    fontSize: 18,
    lineHeight: 20,
    alignItems: "flex-end",
    color: "#202124",
    marginTop: 10,
    marginStart: 10
  },
  main_sub_title: {
    fontFamily: "Inter",
    fontStyle: "normal",
    // fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 20,
    alignItems: "flex-end",
    marginBottom: 15,
    color: "#202124",
    marginStart: 10,
    marginTop: 5
  },
  item_title: {
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "bold",
    fontSize: 16,
    color: "#202124"
  },
  item_desc: {
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    letterSpacing: 0.270833,
    marginTop: 2,
    marginLeft: 0,
    color: "#5F6368"
  },
  item_title1: {
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    letterSpacing: 0.270833,
    marginTop: 2,
    color: "#5F6368"
  },
  line: {
    backgroundColor: "#E4E5E7",
    height: 0.5,
    width: "100%",
    marginTop: 10,
    marginBottom: 15,
    marginStart: -5
  },
  imageStyle1: {
    flexDirection: "row",
    marginBottom: 5
  }
});

// bot-sdk/templates/CardTemplate.tsx
init_esm_shims();
init_helpers();
import * as React20 from "react";
import {
  View as View8,
  Text as Text7,
  StyleSheet as StyleSheet7,
  TouchableOpacity as TouchableOpacity6,
  Dimensions as Dimensions4
} from "react-native";
init_Color();
var BORDER = {
  WIDTH: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
  COLOR: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
  //'#728387', //'#E0E1E9',
  RADIUS: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
  TEXT_COLOR: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
  TEXT_SIZE: TEMPLATE_STYLE_VALUES.TEXT_SIZE
};
var windowWidth2 = Dimensions4.get("window").width;
var CardTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
  }
  defaultCardView = (item, index, width8) => {
    let headerStyles;
    if (item?.cardHeading?.headerStyles) {
      headerStyles = convertToRNStyle(item?.cardHeading?.headerStyles);
    } else {
      if (item?.cardStyles) {
        headerStyles = convertToRNStyle(item?.cardStyles);
      }
    }
    let cardStyles;
    if (item?.cardStyles) {
      cardStyles = convertToRNStyle(item?.cardStyles);
    }
    let cardContentStyles;
    if (item?.cardContentStyles) {
      cardContentStyles = convertToRNStyle(item?.cardContentStyles);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React20.createElement(
      View8,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        key: index,
        style: [
          styles7.container,
          {
            width: width8
          }
        ]
      },
      /* @__PURE__ */ React20.createElement(
        View8,
        {
          pointerEvents: this.isViewDisable() ? "none" : "auto",
          style: [styles7.sub_container, cardStyles]
        },
        /* @__PURE__ */ React20.createElement(
          View8,
          {
            pointerEvents: this.isViewDisable() ? "none" : "auto",
            style: [
              styles7.sub_container_1,
              cardContentStyles,
              (item?.cardContentStyles?.["border-left"] || item?.cardStyles?.["border-left"]) && {
                borderColor: item?.cardContentStyles?.["border-left"]?.split(" ")?.[2] || item?.cardStyles?.["border-left"]?.split(" ")?.[2] || BORDER.COLOR,
                borderLeftWidth: normalize(5),
                borderRadius: 10
              }
            ]
          },
          item?.cardHeading?.title && /* @__PURE__ */ React20.createElement(
            View8,
            {
              style: [
                styles7.header_container,
                item?.cardHeading?.headerStyles && {
                  borderWidth: StyleSheet7.hairlineWidth
                },
                headerStyles,
                !item?.cardDescription && {
                  borderBottomEndRadius: BORDER.RADIUS,
                  borderBottomStartRadius: BORDER.RADIUS,
                  borderColor: "transparent",
                  margin: 3
                },
                { flexDirection: "column" }
              ]
            },
            /* @__PURE__ */ React20.createElement(View8, { style: [styles7.header_sub_container, { flexDirection: "row", backgroundColor: "transparent" }] }, item?.cardHeading?.icon && /* @__PURE__ */ React20.createElement(
              View8,
              {
                style: {
                  justifyContent: "flex-start",
                  marginTop: 5,
                  marginLeft: 8
                }
              },
              renderImage({
                image: item?.cardHeading?.icon,
                iconShape: void 0,
                iconSize: item?.cardHeading?.iconSize || "medium"
              })
            ), /* @__PURE__ */ React20.createElement(View8, { style: { flex: 1, flexDirection: "column" } }, /* @__PURE__ */ React20.createElement(
              Text7,
              {
                numberOfLines: 1,
                style: [
                  styles7.item_title,
                  styles7.title_style,
                  headerStyles,
                  {
                    paddingEnd: 10,
                    fontWeight: "bold",
                    fontSize: normalize(12),
                    flex: 1,
                    fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
                  }
                ]
              },
              item?.cardHeading?.title
            ), item?.cardHeading?.description && /* @__PURE__ */ React20.createElement(
              Text7,
              {
                style: [
                  styles7.item_title,
                  styles7.title_style,
                  {
                    fontWeight: "normal",
                    paddingTop: 0,
                    fontSize: normalize(14),
                    fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
                  },
                  botStyles["small"]?.size,
                  { paddingBottom: 0 }
                ]
              },
              item?.cardHeading?.description
            )), item?.cardHeading?.headerExtraInfo?.title && /* @__PURE__ */ React20.createElement(
              Text7,
              {
                style: [
                  styles7.item_title,
                  styles7.title_style,
                  {
                    letterSpacing: 0,
                    fontWeight: "normal",
                    color: Color_default.gray,
                    fontSize: normalize(12),
                    fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter",
                    paddingTop: 8,
                    flex: 0
                  }
                ]
              },
              item?.cardHeading?.headerExtraInfo?.title
            ), item?.cardHeading?.headerExtraInfo?.icon && /* @__PURE__ */ React20.createElement(
              View8,
              {
                style: {
                  marginTop: 10,
                  marginEnd: 6,
                  marginStart: 6
                }
              },
              renderImage({
                image: item?.cardHeading?.headerExtraInfo?.icon,
                iconShape: "square"
              })
            )),
            /* @__PURE__ */ React20.createElement(View8, { style: [styles7.header_sub_container, { flexDirection: "column", backgroundColor: "transparent" }] }, item?.cardType === "list" && item?.cardDescription && //Horizontal list
            /* @__PURE__ */ React20.createElement(View8, { style: [styles7.sub_view_container, { paddingBottom: 5, paddingStart: 5, paddingTop: 0, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || "#ff0000", flexDirection: "row", flex: 1, borderWidth: 0 }] }, item?.cardDescription?.map((desc, index2) => {
              return /* @__PURE__ */ React20.createElement(View8, { key: index2 + "", style: [styles7.desc_container, { flexDirection: "column", paddingBottom: 0 }] }, /* @__PURE__ */ React20.createElement(
                View8,
                {
                  style: {
                    alignItems: "center",
                    justifyContent: "center"
                  }
                },
                renderImage({
                  image: desc?.icon,
                  iconShape: void 0,
                  iconSize: desc?.iconSize
                })
              ), /* @__PURE__ */ React20.createElement(
                Text7,
                {
                  style: [
                    styles7.desc_text,
                    {
                      fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
                    },
                    botStyles["small"]?.size
                  ]
                },
                desc.description
              ), /* @__PURE__ */ React20.createElement(
                Text7,
                {
                  style: [
                    styles7.desc_text,
                    {
                      fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter",
                      fontWeight: "bold"
                    },
                    botStyles["small"]?.size,
                    { marginTop: 5, marginBottom: 5 }
                  ]
                },
                desc.title
              ));
            })))
          ),
          item?.cardType !== "list" && item?.cardDescription && //vertical list
          /* @__PURE__ */ React20.createElement(View8, { style: [styles7.sub_view_container, { borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || "#ff0000" }] }, item?.cardDescription?.map((desc, index2) => {
            return /* @__PURE__ */ React20.createElement(View8, { key: index2 + "", style: styles7.desc_container }, /* @__PURE__ */ React20.createElement(
              View8,
              {
                style: {
                  alignItems: "center",
                  justifyContent: "center"
                }
              },
              renderImage({
                image: desc?.icon,
                iconShape: void 0,
                iconSize: desc?.iconSize
              })
            ), /* @__PURE__ */ React20.createElement(
              Text7,
              {
                style: [
                  styles7.desc_text,
                  {
                    fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
                  },
                  botStyles["small"]?.size
                ]
              },
              desc.title
            ));
          })),
          item?.buttons && /* @__PURE__ */ React20.createElement(View8, { style: { flexDirection: "row" } }, item?.buttons?.map((btn, index2) => {
            let buttonStyles;
            if (btn?.buttonStyles) {
              buttonStyles = convertToRNStyle(btn?.buttonStyles);
            }
            return /* @__PURE__ */ React20.createElement(
              View8,
              {
                key: index2 + "",
                style: [
                  styles7.buttons_container,
                  buttonStyles,
                  index2 === 0 && {
                    borderBottomLeftRadius: BORDER.RADIUS - 1
                  },
                  index2 === item?.buttons.length - 1 && {
                    borderBottomRightRadius: BORDER.RADIUS - 1,
                    marginEnd: 0
                  }
                ]
              },
              /* @__PURE__ */ React20.createElement(
                TouchableOpacity6,
                {
                  onPress: () => {
                    if (this.props.onListItemClick) {
                      this.props.onListItemClick(
                        this.props.payload.template_type,
                        btn
                      );
                    }
                  },
                  style: styles7.button
                },
                /* @__PURE__ */ React20.createElement(
                  Text7,
                  {
                    style: [
                      styles7.button_text,
                      btn?.buttonStyles && {
                        color: btn?.buttonStyles?.color || Color_default.black
                      },
                      botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size,
                      {
                        fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
                      }
                    ]
                  },
                  btn?.title
                )
              )
            );
          }))
        )
      )
    );
  };
  getCardViews = (cards = []) => {
    if (!cards.length) {
      return /* @__PURE__ */ React20.createElement(React20.Fragment, null);
    }
    const width8 = windowWidth2 * 0.8;
    return /* @__PURE__ */ React20.createElement(View8, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, cards.map((item, index) => {
      return this.defaultCardView(item, index, width8);
    }));
  };
  render() {
    return this.props?.payload?.cards ? this.getCardViews(this.props.payload.cards) : /* @__PURE__ */ React20.createElement(React20.Fragment, null);
  }
};
var styles7 = StyleSheet7.create({
  card_heading_desc: {
    fontWeight: "normal",
    paddingTop: 0,
    fontSize: normalize(14)
  },
  button_text: {
    alignContent: "center",
    alignSelf: "center",
    fontSize: normalize(15)
  },
  button: {
    //backgroundColor: 'green',
    height: normalize(40),
    justifyContent: "center"
  },
  buttons_container: {
    flex: 1,
    //margin: StyleSheet.hairlineWidth,
    borderWidth: BORDER.WIDTH,
    borderColor: BORDER.COLOR,
    marginEnd: 2,
    backgroundColor: Color_default.white
  },
  extra_icon: {
    marginStart: 5,
    marginTop: 3
  },
  header_extra_info: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginTop: 5,
    marginEnd: 5,
    marginStart: 5
  },
  list_card_header_icon: {
    justifyContent: "flex-start",
    marginTop: 5,
    marginLeft: 8
  },
  list_title_container: {
    paddingTop: 5,
    paddingBottom: 5,
    flexDirection: "row"
  },
  desc_text: {
    fontFamily: "Inter",
    fontStyle: "normal",
    fontSize: normalize(14),
    paddingStart: 8,
    color: Color_default.black
    //flex: 1,
  },
  desc_container: {
    flexDirection: "row",
    marginTop: 10,
    paddingBottom: 8,
    //flexGrow: 1,
    //flexWrap: 'wrap',
    //flex: 1,
    paddingEnd: 10
  },
  title_style: {
    fontFamily: "inter",
    fontSize: normalize(15),
    flexDirection: "row",
    paddingStart: 8,
    paddingBottom: 5,
    paddingTop: 5
  },
  header_container: {
    paddingTop: 5,
    paddingBottom: 5,
    //paddingEnd: 5,
    // marginTop: 5,
    //marginEnd: 0.2,
    flexDirection: "row",
    //flex: 1,
    borderTopEndRadius: BORDER.RADIUS,
    borderTopStartRadius: BORDER.RADIUS,
    backgroundColor: Color_default.white,
    borderColor: BORDER.COLOR,
    borderWidth: 1
  },
  header_sub_container: {
    backgroundColor: Color_default.white
  },
  sub_container_1: {
    //flex: 1,
    // marginEnd: 10,
    //marginStart: 10,
    borderWidth: BORDER.WIDTH,
    flex: 1,
    borderRadius: BORDER.RADIUS,
    borderBottomEndRadius: BORDER.RADIUS,
    borderBottomStartRadius: BORDER.RADIUS,
    borderColor: BORDER.COLOR
  },
  sub_container: {
    flexDirection: "column",
    backgroundColor: Color_default.white,
    marginBottom: 0,
    width: "100%",
    borderRadius: BORDER.RADIUS
  },
  container: {
    backgroundColor: "transparent",
    paddingBottom: 10
  },
  sub_view_container: {
    paddingTop: 5,
    marginEnd: BORDER.WIDTH,
    paddingStart: 10,
    borderBottomEndRadius: BORDER.RADIUS,
    borderBottomStartRadius: BORDER.RADIUS,
    paddingBottom: 10,
    borderWidth: 1
  },
  image_container: {},
  unfurlUrl4: {
    borderColor: "gray",
    resizeMode: "cover",
    alignSelf: "center",
    alignContent: "center",
    overflow: "hidden",
    marginTop: 3
  },
  item_title: {
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.270833,
    color: "#202124",
    flex: 1
  },
  item_desc: {
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: normalize(14),
    letterSpacing: 0.270833,
    alignItems: "flex-start",
    textAlign: "justify",
    color: "#616368"
    //'#5F6368',
  }
});

// bot-sdk/templates/CarouselTemplate.tsx
init_esm_shims();
import * as React21 from "react";
import {
  Dimensions as Dimensions5,
  Image as Image6,
  Platform as Platform4,
  StyleSheet as StyleSheet8,
  Text as Text8,
  TouchableOpacity as TouchableOpacity7,
  View as View9
} from "react-native";
init_helpers();
init_Color();
init_PlatformCheck();
var windowWidth3 = Dimensions5.get("window").width;
var CarouselTemplate = class extends BaseView_default {
  max_btn_count = 0;
  constructor(props) {
    super(props);
    this.state = {
      elements: null,
      CarouselComponent: null,
      isCarouselLoading: false
    };
  }
  // Lazy loading method for carousel
  loadCarouselComponent = async () => {
    if (this.state.CarouselComponent || this.state.isCarouselLoading) {
      return this.state.CarouselComponent;
    }
    this.setState({ isCarouselLoading: true });
    try {
      const CarouselModule = await import("react-native-reanimated-carousel");
      const CarouselComponent = CarouselModule.default || CarouselModule;
      this.setState({
        CarouselComponent,
        isCarouselLoading: false
      });
      return CarouselComponent;
    } catch (error) {
      console.warn("Failed to load Carousel component:", error);
      this.setState({
        CarouselComponent: null,
        isCarouselLoading: false
      });
      return null;
    }
  };
  componentDidMount() {
    const payload = this.props.payload;
    const elements = Array.isArray(payload?.elements) ? payload.elements : [];
    elements.forEach((item) => {
      const buttonCount = Array.isArray(item?.buttons) ? item.buttons.length : 0;
      if (this.max_btn_count < buttonCount) {
        this.max_btn_count = buttonCount;
      }
    });
    this.setState({
      elements
    });
    this.loadCarouselComponent();
  }
  getSingleCarouselView = (item, index, isStacked) => {
    const buttons = Array.isArray(item?.buttons) ? item.buttons : [];
    let btnViews = buttons.map((btn, _index) => {
      return this.getSingleButtonView(
        btn,
        _index,
        buttons.length,
        isStacked
      );
    });
    let Image_Http_URL = {
      uri: item.image_url
    };
    const MainWrapper = item?.default_action ? TouchableOpacity7 : View9;
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React21.createElement(View9, { key: index, style: [styles8.container, { borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || "transparent", borderWidth: 1 }] }, /* @__PURE__ */ React21.createElement(
      MainWrapper,
      {
        style: { flex: 1 },
        onPress: () => {
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload.template_type,
              item?.default_action
            );
          }
        }
      },
      /* @__PURE__ */ React21.createElement(View9, { style: {} }, item?.image_url && /* @__PURE__ */ React21.createElement(View9, { style: styles8.image_con }, /* @__PURE__ */ React21.createElement(Image6, { source: Image_Http_URL, style: styles8.image })), /* @__PURE__ */ React21.createElement(View9, null, item?.title && /* @__PURE__ */ React21.createElement(
        Text8,
        {
          style: [
            styles8.title,
            {
              color: Color_default.black,
              fontFamily: this.props.theme?.v3?.body?.font?.family
            },
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size,
            {}
          ],
          numberOfLines: 1
        },
        item?.title
      ), item?.subtitle ? /* @__PURE__ */ React21.createElement(
        Text8,
        {
          style: [
            styles8.subtitle,
            {
              color: Color_default.black,
              fontFamily: this.props.theme?.v3?.body?.font?.family
            },
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
          ],
          numberOfLines: 2
        },
        item?.subtitle
      ) : /* @__PURE__ */ React21.createElement(React21.Fragment, null))),
      /* @__PURE__ */ React21.createElement(View9, { style: styles8.stack_main }, item?.topSection && /* @__PURE__ */ React21.createElement(View9, { style: styles8.top_sec_main }, /* @__PURE__ */ React21.createElement(Text8, { numberOfLines: 2, style: styles8.top_sec_text }, item?.topSection?.title)), item?.middleSection && /* @__PURE__ */ React21.createElement(View9, { style: styles8.mid_sec_main }, /* @__PURE__ */ React21.createElement(Text8, { numberOfLines: 2, style: styles8.mid_sec_text }, item?.middleSection?.description)), item?.bottomSection && /* @__PURE__ */ React21.createElement(View9, { style: styles8.bot_sec_main }, /* @__PURE__ */ React21.createElement(Text8, { numberOfLines: 2, style: styles8.bot_sec_text }, item?.bottomSection?.title), /* @__PURE__ */ React21.createElement(Text8, { style: styles8.bot_sec_desc }, item?.bottomSection?.description)), item?.default_action?.type === "web_url" && /* @__PURE__ */ React21.createElement(
        TouchableOpacity7,
        {
          onPress: () => {
            if (this.props.onListItemClick) {
              this.props.onListItemClick(
                this.props.payload.template_type,
                item?.default_action
              );
            }
          },
          style: [
            styles8.top_sec_main,
            isIOS ? { marginTop: 5 } : { marginTop: 15 }
          ]
        },
        /* @__PURE__ */ React21.createElement(Text8, { numberOfLines: 2, style: [{ color: Color_default.blue }] }, item?.default_action?.url)
      ))
    ), /* @__PURE__ */ React21.createElement(View9, { key: index }, /* @__PURE__ */ React21.createElement(View9, { style: styles8.btnStyles }, btnViews)));
  };
  getSingleButtonView = (item, index, count, isStacked) => {
    const bTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React21.createElement(
      TouchableOpacity7,
      {
        disabled: this.isViewDisable(),
        key: index,
        onPress: () => {
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload.template_type,
              item
            );
          }
        },
        style: [
          styles8.btn_view,
          {
            borderRadius: 5
          },
          isStacked && {
            borderColor: bTheme.BUBBLE_RIGHT_BG_COLOR,
            borderWidth: 1
          },
          {
            backgroundColor: isStacked ? Color_default.white : bTheme.BUBBLE_RIGHT_BG_COLOR
          }
        ]
      },
      /* @__PURE__ */ React21.createElement(View9, { style: [styles8.main_view_1] }, /* @__PURE__ */ React21.createElement(
        Text8,
        {
          style: [
            styles8.item_text,
            {
              color: isStacked ? bTheme.BUBBLE_RIGHT_BG_COLOR : bTheme.BUBBLE_RIGHT_TEXT_COLOR,
              fontFamily: this.props?.theme?.v3?.body?.font?.family
            }
          ]
        },
        item.title
      ))
    );
  };
  getTemplateWidth = () => {
    const value = this.props?.theme?.v3?.body?.icon?.show ? normalize(50) : normalize(30);
    return windowWidth3 - value;
  };
  renderCarouselView = (list) => {
    if (!list || list?.length <= 0) {
      return /* @__PURE__ */ React21.createElement(React21.Fragment, null);
    }
    const { CarouselComponent, isCarouselLoading } = this.state;
    if (isCarouselLoading || !CarouselComponent) {
      return /* @__PURE__ */ React21.createElement(View9, { style: { padding: 20, alignItems: "center" } }, /* @__PURE__ */ React21.createElement(Text8, { style: { color: Color_default.text_color } }, "Loading carousel..."));
    }
    const isStacked = this.props.payload?.carousel_type === "stacked" || false;
    const width8 = this.getTemplateWidth();
    if (isStacked) {
      const height1 = normalize(150) + normalize(42) * this.max_btn_count;
      return /* @__PURE__ */ React21.createElement(View9, { style: { marginTop: 20 } }, /* @__PURE__ */ React21.createElement(
        CarouselComponent,
        {
          loop: false,
          width: windowWidth3 * 0.85,
          height: height1,
          data: list,
          pagingEnabled: true,
          mode: "parallax",
          modeConfig: {
            parallaxScrollingScale: 0.9,
            parallaxScrollingOffset: 140,
            // Fine-tune offset for visibility
            parallaxAdjacentItemScale: 0.6
          },
          style: { overflow: "visible" },
          snapEnabled: true,
          renderItem: ({ item, index }) => /* @__PURE__ */ React21.createElement(View9, { style: [{}, styles8.shadowContainer1] }, this.getSingleCarouselView(item, index, true))
        }
      ));
    }
    const height = normalize(320) + normalize(42) * this.max_btn_count;
    return /* @__PURE__ */ React21.createElement(
      CarouselComponent,
      {
        loop: false,
        width: width8 * 0.85,
        height,
        data: list,
        mode: "undefined",
        style: { alignSelf: "flex-start", overflow: "visible", justifyContent: "flex-start" },
        onSnapToItem: (index) => console.log("parallax current index:", index),
        renderItem: ({ item, index }) => /* @__PURE__ */ React21.createElement(View9, { style: [{ width: width8 * 0.8 }, styles8.shadowContainer] }, this.getSingleCarouselView(item, index))
      }
    );
  };
  render() {
    return /* @__PURE__ */ React21.createElement(
      View9,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles8.sub_container, isAndroid ? {} : {}]
      },
      this.renderCarouselView(this.state.elements)
    );
  }
};
var styles8 = StyleSheet8.create({
  bot_sec_desc: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "normal"
  },
  bot_sec_text: {
    flex: 1,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "normal"
  },
  bot_sec_main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start"
  },
  mid_sec_text: {
    flex: 1,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "normal"
  },
  mid_sec_main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center"
  },
  top_sec_text: {
    flex: 1,
    marginTop: 10,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "700"
  },
  top_sec_main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start"
  },
  stack_main: {
    flex: 1,
    marginHorizontal: 15
  },
  sub_container: {
    backgroundColor: Color_default.white
    // flex: 1, //Comment for BotSDK, uncomment for Templates NPM lib
    /*
    for Template npm lib
     "react-native-reanimated-carousel": "^3.4.0”,
     For  BotSDK NPM lib
    "react-native-reanimated-carousel": “^3.1.5”,
    */
  },
  image: {
    height: normalize(150),
    width: "95%",
    resizeMode: "stretch",
    //margin: 0,
    marginTop: 10,
    borderRadius: 5,
    borderColor: Color_default.black,
    borderWidth: StyleSheet8.hairlineWidth
  },
  image_con: {
    justifyContent: "center",
    alignItems: "center",
    padding: 5
  },
  shadowContainer: {
    flex: 1,
    justifyContent: "flex-start",
    // marginRight: '18.5%',
    // margin: 5,
    borderRadius: 10,
    backgroundColor: "white",
    // Set the background color of the view
    // borderRadius: 10, // Optional: Set borderRadius for rounded corners
    padding: 1,
    // Optional: Set padding for inner content
    ...Platform4.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84
      },
      android: {
        elevation: 5
      }
    })
  },
  shadowContainer1: {
    flex: 1,
    justifyContent: "center",
    //marginRight: '20.5%',
    margin: 5,
    borderRadius: 5,
    // borderRadius: 10, // Optional: Set borderRadius for rounded corners
    padding: 1,
    // Optional: Set padding for inner content
    ...Platform4.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84
      },
      android: {
        elevation: 3
      }
    })
  },
  container: {
    flex: 1,
    // padding: 5,
    backgroundColor: Color_default.white,
    borderRadius: 10,
    margin: -1
    // width: width * 0.6,
  },
  btnStyles: {
    //flex: 1,
    justifyContent: "flex-end",
    marginBottom: 5,
    marginEnd: 5
  },
  title: {
    fontStyle: "normal",
    fontFamily: "Inter",
    marginHorizontal: 15,
    marginBottom: 5,
    alignSelf: "flex-start",
    marginTop: 10,
    fontWeight: "500"
  },
  subtitle: {
    fontWeight: "400",
    fontStyle: "normal",
    fontFamily: "Inter",
    marginHorizontal: 15,
    marginBottom: 5,
    alignSelf: "flex-start",
    marginTop: 0,
    opacity: 0.8
  },
  btn_view: {
    paddingBottom: 0,
    flexDirection: "column",
    alignItems: "center",
    backgroundColor: "blue",
    marginLeft: 10,
    marginRight: 5,
    marginBottom: 5
  },
  line: { backgroundColor: Color_default.white, width: "100%", height: normalize(1.3) },
  item_text: {
    fontFamily: "Inter",
    alignSelf: "center",
    color: "white",
    padding: 5,
    textTransform: "uppercase",
    fontSize: TEMPLATE_STYLE_VALUES.SUB_TEXT_SIZE
  },
  main_view_1: { margin: 5, padding: 3 },
  itemContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  imageContainer: {
    width: windowWidth3 * 0.8,
    height: 200,
    overflow: "hidden",
    borderRadius: 15
  },
  image1: {
    width: "100%",
    height: "100%",
    resizeMode: "cover"
  },
  title1: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "bold",
    color: "#333"
  }
});

// bot-sdk/templates/DateTemplate.tsx
init_esm_shims();
import * as React37 from "react";
import { StyleSheet as StyleSheet20, View as View25 } from "react-native";

// bot-sdk/components/datePicker/ComposePicker.tsx
init_esm_shims();
import React34, { Component as Component19 } from "react";
import {
  View as View22,
  Modal as Modal4,
  Text as Text18,
  TouchableOpacity as TouchableOpacity12,
  StyleSheet as StyleSheet17,
  Alert as Alert4
} from "react-native";

// bot-sdk/components/datePicker/DateRange.js
init_esm_shims();
import React33, { Component as Component18 } from "react";
import { Text as Text17, View as View21, TouchableOpacity as TouchableOpacity11, Platform as Platform8 } from "react-native";
import dayjs5 from "dayjs";

// bot-sdk/components/datePicker/normalizeText.js
init_esm_shims();
import { PixelRatio as PixelRatio2, Dimensions as Dimensions6 } from "react-native";
var pixelRatio = PixelRatio2.get();
var deviceHeight = Dimensions6.get("window").height;
var deviceWidth = Dimensions6.get("window").width;
var normalize2 = (size) => {
  if (pixelRatio === 2) {
    if (deviceWidth < 360) {
      return size * 0.95;
    }
    if (deviceHeight < 667) {
      return size;
    } else if (deviceHeight >= 667 && deviceHeight <= 735) {
      return size * 1.15;
    }
    return size * 1.25;
  }
  if (pixelRatio === 3) {
    if (deviceWidth <= 360) {
      return size;
    }
    if (deviceHeight < 667) {
      return size * 1.15;
    }
    if (deviceHeight >= 667 && deviceHeight <= 735) {
      return size * 1.2;
    }
    return size * 1.27;
  }
  if (pixelRatio === 3.5) {
    if (deviceWidth <= 360) {
      return size;
    }
    if (deviceHeight < 667) {
      return size * 1.2;
    }
    if (deviceHeight >= 667 && deviceHeight <= 735) {
      return size * 1.25;
    }
    return size * 1.4;
  }
  return size;
};
var normalizeText_default = normalize2;

// bot-sdk/components/datePicker/Month.js
init_esm_shims();
import React23, { Component as Component8 } from "react";
import { View as View11, Text as Text10 } from "react-native";
import dayjs4 from "dayjs";

// bot-sdk/components/datePicker/Week.js
init_esm_shims();
import React22, { Component as Component7 } from "react";
import { Text as Text9, TouchableOpacity as TouchableOpacity8, View as View10 } from "react-native";
import dayjs3 from "dayjs";

// bot-sdk/components/datePicker/dates.js
init_esm_shims();
var dates = (startDate, endDate, focusedInput) => {
  if (focusedInput === "startDate") {
    if (startDate && endDate) {
      return { startDate, endDate: null, focusedInput: "endDate" };
    }
    return { startDate, endDate, focusedInput: "endDate" };
  }
  if (focusedInput === "endDate") {
    if (endDate && startDate && endDate.isBefore(startDate)) {
      return { startDate: endDate, endDate: null, focusedInput: "endDate" };
    }
    return { startDate, endDate, focusedInput: "startDate" };
  }
  return { startDate, endDate, focusedInput };
};

// bot-sdk/components/datePicker/Week.js
init_helpers();
import "dayjs/locale/en";
import isBetween from "dayjs/plugin/isBetween";
dayjs3.extend(isBetween);
var styles9 = {
  week: {
    flexDirection: "row",
    marginVertical: 5
  },
  day: {
    flexGrow: 1,
    flexBasis: 1,
    alignItems: "center"
  },
  dayText: {
    color: "#555555",
    fontWeight: "500",
    fontSize: normalizeText_default(12)
  },
  dayBlocked: {
    backgroundColor: "rgb(255, 255, 255)"
  },
  daySelected: {
    backgroundColor: "rgb(71, 81, 177)"
  },
  dayDisabledText: {
    color: "gray",
    opacity: 0.5,
    fontWeight: "400"
  },
  daySelectedText: {
    color: "rgb(252, 252, 252)"
  },
  dayStarted: {
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20
  },
  dayEnded: {
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20
  },
  borderContainer: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center"
  }
};
var Week = class extends Component7 {
  render() {
    const {
      customStyles: customStyles2 = {},
      mode,
      date,
      startDate,
      endDate,
      focusedInput,
      startOfWeek,
      onDatesChange,
      isDateBlocked,
      onDisableClicked,
      selectedBgColor,
      selectedTextColor,
      currentDate,
      endOfMonth,
      startOfMonth
    } = this.props;
    const days = [];
    const endOfWeek = dayjs3(startOfWeek).endOf("week");
    const areDatesInSameMonth = (date1, date2) => {
      return dayjs3(date1).isSame(date2, "month");
    };
    const weekRange = [];
    let currentDay = dayjs3(startOfWeek).startOf("day");
    while (currentDay.isBefore(endOfWeek) || currentDay.isSame(endOfWeek, "day")) {
      weekRange.push(currentDay);
      currentDay = currentDay.add(1, "day");
    }
    weekRange.forEach((day) => {
      const onPress = () => {
        if (isDateBlocked(day)) {
          onDisableClicked(day);
        } else if (mode === "range") {
          let isPeriodBlocked = false;
          const start = focusedInput === "startDate" ? day : startDate;
          const end = focusedInput === "endDate" ? day : endDate;
          if (start && end) {
            createDateRange(start, end).forEach((dayPeriod) => {
              if (isDateBlocked(dayPeriod))
                isPeriodBlocked = true;
            });
          }
          onDatesChange(
            isPeriodBlocked ? dates(end, null, "startDate") : dates(start, end, focusedInput)
          );
        } else if (mode === "single") {
          onDatesChange({ currentDate: day });
        } else {
          onDatesChange({ date: day });
        }
      };
      const isDateRangeSelected = () => {
        if (mode === "range") {
          if (startDate && endDate) {
            return (day.isSame(startDate, "day") || day.isAfter(startDate, "day")) && (day.isSame(endDate, "day") || day.isBefore(endDate, "day"));
          }
          return startDate && day.isSame(startDate, "day") || endDate && day.isSame(endDate, "day");
        }
        return date && day.isSame(date, "day");
      };
      const isDateSelected = () => {
        if (mode === "single") {
          return currentDate && day.isSame(currentDate, "day");
        }
        return date && day.isSame(date, "day");
      };
      const isDateStart = () => {
        return startDate && day.isSame(startDate, "day");
      };
      const isDateEnd = () => {
        return endDate && day.isSame(endDate, "day");
      };
      let isBlocked = !areDatesInSameMonth(endOfMonth, day);
      if (isDateBlocked(day)) {
        isBlocked = true;
      }
      const isRangeSelected = isDateRangeSelected();
      const isStart = isDateStart();
      const isEnd = isDateEnd();
      const isSelected = isDateSelected();
      const dayRangeSelectedStyle = selectedBgColor ? [styles9.daySelected, { backgroundColor: selectedBgColor }] : styles9.daySelected;
      const daySelectedText = selectedTextColor ? [styles9.daySelectedText, { color: selectedTextColor }] : styles9.daySelectedText;
      const style = [
        styles9.day,
        isBlocked && styles9.dayBlocked,
        isRangeSelected && dayRangeSelectedStyle,
        isStart && styles9.dayStarted,
        isEnd && styles9.dayEnded
      ];
      const styleText = [
        styles9.dayText,
        customStyles2.datePickerText,
        isBlocked && styles9.dayDisabledText,
        isRangeSelected && daySelectedText,
        isSelected && daySelectedText
      ];
      const borderContainer = mode === "single" && isSelected ? [
        styles9.borderContainer,
        {
          borderRadius: 20,
          backgroundColor: selectedBgColor ? selectedBgColor : styles9.daySelected.backgroundColor
        }
      ] : styles9.borderContainer;
      days.push(
        /* @__PURE__ */ React22.createElement(
          TouchableOpacity8,
          {
            key: day.format("YYYY-MM-DD"),
            style,
            onPress,
            disabled: isBlocked && !onDisableClicked
          },
          /* @__PURE__ */ React22.createElement(View10, { style: borderContainer }, /* @__PURE__ */ React22.createElement(Text9, { style: styleText }, day.format("DD")))
        )
      );
    });
    return /* @__PURE__ */ React22.createElement(View10, { style: styles9.week }, days);
  }
};

// bot-sdk/components/datePicker/Month.js
dayjs4.extend(__require("dayjs/plugin/advancedFormat"));
var styles10 = {
  month: {},
  week: {
    flexDirection: "row",
    marginVertical: 5
    // justifyContent: 'space-between',
  },
  dayName: {
    flexGrow: 1,
    flexBasis: 1,
    textAlign: "center",
    color: "#555555",
    opacity: 0.9,
    fontWeight: "500",
    fontSize: normalizeText_default(12)
  }
};
var Month = class extends Component8 {
  render() {
    const {
      customStyles: customStyles2 = {},
      mode,
      date,
      startDate,
      endDate,
      focusedInput,
      currentDate,
      focusedMonth,
      onDatesChange,
      isDateBlocked,
      onDisableClicked,
      selectedBgColor,
      selectedTextColor
    } = this.props;
    const dayNames = [];
    const weeks = [];
    const startOfMonth = focusedMonth?.clone()?.startOf("month");
    const endOfMonth = focusedMonth?.clone?.()?.endOf("month");
    const currentDate1 = startOfMonth ? dayjs4(startOfMonth) : dayjs4();
    const weekStart = currentDate1.clone().startOf("week");
    const weekEnd = currentDate1.clone().endOf("week");
    let currentDay = weekStart;
    while (currentDay.isBefore(weekEnd) || currentDay.isSame(weekEnd)) {
      dayNames.push(
        /* @__PURE__ */ React23.createElement(
          Text10,
          {
            key: currentDay.format("YYYY-MM-DD"),
            style: [styles10.dayName, customStyles2.dayNameText]
          },
          currentDay.format("dd")[0]
        )
      );
      currentDay = currentDay.add(1, "day");
    }
    const weekRange = [];
    currentDay = weekStart;
    while (currentDay.isBefore(endOfMonth) || currentDay.isSame(weekEnd)) {
      weekRange.push(currentDay);
      currentDay = currentDay.add(7, "day");
    }
    weekRange.forEach((week) => {
      weeks.push(
        /* @__PURE__ */ React23.createElement(
          Week,
          {
            customStyles: customStyles2,
            key: week.format("YYYY-MM-DD"),
            mode,
            date,
            startDate,
            endDate,
            focusedInput,
            currentDate,
            focusedMonth,
            startOfWeek: week,
            onDatesChange,
            isDateBlocked,
            onDisableClicked,
            selectedBgColor,
            selectedTextColor,
            startOfMonth,
            endOfMonth
          }
        )
      );
    });
    return /* @__PURE__ */ React23.createElement(View11, { style: styles10.month }, /* @__PURE__ */ React23.createElement(View11, { style: styles10.week }, dayNames), weeks);
  }
};

// bot-sdk/components/lazy-loading/index.ts
init_esm_shims();

// bot-sdk/components/LazyDateTimePicker.tsx
init_esm_shims();
import React24, { Component as Component9 } from "react";
import { View as View12, Text as Text11, StyleSheet as StyleSheet9, Platform as Platform5 } from "react-native";
var LazyDateTimePicker = class extends Component9 {
  mounted = true;
  constructor(props) {
    super(props);
    this.state = {
      DateTimePickerComponent: null,
      isLoading: false,
      loadError: null
    };
  }
  componentDidMount() {
    this.loadDateTimePicker();
  }
  componentWillUnmount() {
    this.mounted = false;
  }
  async loadDateTimePicker() {
    if (this.state.DateTimePickerComponent || this.state.isLoading) {
      return;
    }
    this.setState({ isLoading: true, loadError: null });
    try {
      const DateTimePickerModule = await LazyLoader.importModule(
        () => import("@react-native-community/datetimepicker"),
        "datetimepicker"
      );
      if (this.mounted) {
        const DateTimePickerComponent = DateTimePickerModule?.default || DateTimePickerModule || null;
        if (!DateTimePickerComponent) {
          throw new Error("DateTimePicker component not found in module");
        }
        this.setState({
          DateTimePickerComponent,
          isLoading: false,
          loadError: null
        });
      }
    } catch (error) {
      console.warn("Failed to load DateTimePicker:", error);
      if (this.mounted) {
        this.setState({
          isLoading: false,
          loadError: error instanceof Error ? error.message : "Unknown error"
        });
      }
    }
  }
  render() {
    const {
      fallbackComponent: FallbackComponent,
      loadingComponent: LoadingComponent,
      errorComponent: ErrorComponent,
      ...dateTimePickerProps
    } = this.props;
    const { DateTimePickerComponent, isLoading, loadError } = this.state;
    if (isLoading) {
      if (LoadingComponent) {
        return /* @__PURE__ */ React24.createElement(LoadingComponent, null);
      }
      return /* @__PURE__ */ React24.createElement(DefaultLoader, { text: "Loading date picker..." });
    }
    if (loadError) {
      if (ErrorComponent) {
        return /* @__PURE__ */ React24.createElement(ErrorComponent, { error: loadError });
      }
      if (FallbackComponent) {
        return /* @__PURE__ */ React24.createElement(FallbackComponent, { ...dateTimePickerProps });
      }
      return /* @__PURE__ */ React24.createElement(ErrorFallback, { error: `Date picker unavailable: ${loadError}` });
    }
    if (DateTimePickerComponent) {
      return /* @__PURE__ */ React24.createElement(DateTimePickerComponent, { ...dateTimePickerProps });
    }
    if (FallbackComponent) {
      return /* @__PURE__ */ React24.createElement(FallbackComponent, { ...dateTimePickerProps });
    }
    return /* @__PURE__ */ React24.createElement(DefaultLoader, { text: "Initializing date picker..." });
  }
};
var FallbackDateTimePicker = ({
  value,
  mode = "date",
  onChange,
  style
}) => {
  const handlePress = () => {
    if (Platform5.OS === "web") {
      console.log("Fallback: Use native browser date picker");
    } else {
      console.log("Fallback: DateTimePicker not available");
    }
  };
  return /* @__PURE__ */ React24.createElement(View12, { style: [styles11.fallbackContainer, style] }, /* @__PURE__ */ React24.createElement(Text11, { style: styles11.fallbackText }, mode === "time" ? "Time" : "Date", " Picker Unavailable"), /* @__PURE__ */ React24.createElement(Text11, { style: styles11.fallbackValue }, mode === "time" ? value.toLocaleTimeString() : value.toLocaleDateString()));
};
var styles11 = StyleSheet9.create({
  fallbackContainer: {
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 100
  },
  fallbackText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8
  },
  fallbackValue: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333"
  }
});

// bot-sdk/components/LazyPicker.tsx
init_esm_shims();
import React25, { Component as Component10 } from "react";
import { View as View13, Text as Text12, StyleSheet as StyleSheet10, TouchableOpacity as TouchableOpacity9, Modal as Modal2, FlatList as FlatList2 } from "react-native";
var LazyPicker = class _LazyPicker extends Component10 {
  mounted = true;
  constructor(props) {
    super(props);
    this.state = {
      PickerComponent: null,
      PickerItem: null,
      isLoading: false,
      loadError: null
    };
  }
  componentDidMount() {
    this.loadPicker();
  }
  componentWillUnmount() {
    this.mounted = false;
  }
  async loadPicker() {
    if (this.state.PickerComponent || this.state.isLoading) {
      return;
    }
    this.setState({ isLoading: true, loadError: null });
    try {
      const PickerModule = await import("@react-native-picker/picker");
      if (this.mounted) {
        const PickerComponent = PickerModule?.Picker || PickerModule?.default || null;
        const PickerItem = PickerModule?.Picker?.Item || PickerModule?.default?.Item || null;
        if (!PickerComponent) {
          throw new Error("Picker component not found in module");
        }
        this.setState({
          PickerComponent,
          PickerItem,
          isLoading: false,
          loadError: null
        });
      }
    } catch (error) {
      console.warn("Failed to load Picker:", error);
      if (this.mounted) {
        this.setState({
          isLoading: false,
          loadError: error instanceof Error ? error.message : "Unknown error"
        });
      }
    }
  }
  render() {
    const {
      fallbackComponent: FallbackComponent,
      loadingComponent: LoadingComponent,
      errorComponent: ErrorComponent,
      children,
      ...pickerProps
    } = this.props;
    const { PickerComponent, isLoading, loadError } = this.state;
    if (isLoading) {
      if (LoadingComponent) {
        return /* @__PURE__ */ React25.createElement(LoadingComponent, null);
      }
      return /* @__PURE__ */ React25.createElement(DefaultLoader, { text: "Loading picker..." });
    }
    if (loadError) {
      if (ErrorComponent) {
        return /* @__PURE__ */ React25.createElement(ErrorComponent, { error: loadError });
      }
      if (FallbackComponent) {
        return /* @__PURE__ */ React25.createElement(FallbackComponent, { ...pickerProps }, children);
      }
      return /* @__PURE__ */ React25.createElement(ErrorFallback, { error: `Picker unavailable: ${loadError}` });
    }
    if (PickerComponent) {
      if (this.state.PickerItem) {
        _LazyPicker.Item = this.state.PickerItem;
      }
      return /* @__PURE__ */ React25.createElement(PickerComponent, { ...pickerProps }, children);
    }
    if (FallbackComponent) {
      return /* @__PURE__ */ React25.createElement(FallbackComponent, { ...pickerProps }, children);
    }
    return /* @__PURE__ */ React25.createElement(DefaultLoader, { text: "Initializing picker..." });
  }
};
var LazyPickerItem = class _LazyPickerItem extends Component10 {
  static contextType = React25.createContext(null);
  render() {
    const { label, value, ...itemProps } = this.props;
    const ActualPickerItem = LazyPicker.Item || this.context?.PickerItem || null;
    if (ActualPickerItem && ActualPickerItem !== _LazyPickerItem) {
      return /* @__PURE__ */ React25.createElement(ActualPickerItem, { label, value, ...itemProps });
    }
    return null;
  }
};
var FallbackPicker = ({
  selectedValue,
  onValueChange,
  mode = "dropdown",
  children,
  style,
  prompt = "Select an option"
}) => {
  const [isVisible, setIsVisible] = React25.useState(false);
  const [items, setItems] = React25.useState([]);
  React25.useEffect(() => {
    const extractedItems = [];
    React25.Children.forEach(children, (child) => {
      if (child && child.props) {
        extractedItems.push({
          label: child.props.label || String(child.props.value),
          value: child.props.value
        });
      }
    });
    setItems(extractedItems);
  }, [children]);
  const selectedItem = items.find((item) => item.value === selectedValue);
  const handleItemSelect = (item, index) => {
    onValueChange(item.value, index);
    setIsVisible(false);
  };
  return /* @__PURE__ */ React25.createElement(View13, { style: [styles12.fallbackContainer, style] }, /* @__PURE__ */ React25.createElement(
    TouchableOpacity9,
    {
      style: styles12.fallbackButton,
      onPress: () => setIsVisible(true)
    },
    /* @__PURE__ */ React25.createElement(Text12, { style: styles12.fallbackButtonText }, selectedItem ? selectedItem.label : prompt),
    /* @__PURE__ */ React25.createElement(Text12, { style: styles12.fallbackArrow }, "\u25BC")
  ), /* @__PURE__ */ React25.createElement(
    Modal2,
    {
      visible: isVisible,
      transparent: true,
      animationType: "fade",
      onRequestClose: () => setIsVisible(false)
    },
    /* @__PURE__ */ React25.createElement(
      TouchableOpacity9,
      {
        style: styles12.fallbackModalOverlay,
        activeOpacity: 1,
        onPress: () => setIsVisible(false)
      },
      /* @__PURE__ */ React25.createElement(View13, { style: styles12.fallbackModalContent }, /* @__PURE__ */ React25.createElement(Text12, { style: styles12.fallbackModalTitle }, prompt), /* @__PURE__ */ React25.createElement(
        FlatList2,
        {
          data: items,
          keyExtractor: (item, index) => `${item.value}_${index}`,
          renderItem: ({ item, index }) => /* @__PURE__ */ React25.createElement(
            TouchableOpacity9,
            {
              style: [
                styles12.fallbackModalItem,
                item.value === selectedValue && styles12.fallbackModalItemSelected
              ],
              onPress: () => handleItemSelect(item, index)
            },
            /* @__PURE__ */ React25.createElement(Text12, { style: [
              styles12.fallbackModalItemText,
              item.value === selectedValue && styles12.fallbackModalItemTextSelected
            ] }, item.label)
          )
        }
      ))
    )
  ));
};
var FallbackPickerItem = ({ label, value }) => {
  return null;
};
LazyPicker.Item = LazyPickerItem;
FallbackPicker.Item = FallbackPickerItem;
var styles12 = StyleSheet10.create({
  fallbackContainer: {
    minHeight: 40
  },
  fallbackButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd"
  },
  fallbackButtonText: {
    fontSize: 16,
    color: "#333",
    flex: 1
  },
  fallbackArrow: {
    fontSize: 12,
    color: "#666",
    marginLeft: 8
  },
  fallbackModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center"
  },
  fallbackModalContent: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    maxWidth: "90%",
    maxHeight: "70%",
    minWidth: 250
  },
  fallbackModalTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    textAlign: "center",
    color: "#333"
  },
  fallbackModalItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee"
  },
  fallbackModalItemSelected: {
    backgroundColor: "#4ECDC4"
  },
  fallbackModalItemText: {
    fontSize: 16,
    color: "#333"
  },
  fallbackModalItemTextSelected: {
    color: "white",
    fontWeight: "500"
  }
});

// bot-sdk/components/LazyVoice.tsx
init_esm_shims();
import React26, { Component as Component11 } from "react";
import { View as View14, Text as Text13, StyleSheet as StyleSheet11, Alert } from "react-native";
var styles13 = StyleSheet11.create({
  availableContainer: {
    padding: 16,
    backgroundColor: "#e8f5e8",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  availableText: {
    fontSize: 14,
    color: "#2e7d2e",
    fontWeight: "500"
  },
  unavailableContainer: {
    padding: 16,
    backgroundColor: "#ffeaea",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  unavailableText: {
    fontSize: 14,
    color: "#d32f2f",
    textAlign: "center"
  },
  fallbackContainer: {
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 100
  },
  fallbackText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 8
  },
  fallbackSubText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center"
  }
});

// bot-sdk/components/LazyVideo.tsx
init_esm_shims();
import React27, { Component as Component12 } from "react";
import { View as View15, Text as Text14, StyleSheet as StyleSheet12, TouchableOpacity as TouchableOpacity10 } from "react-native";
var styles14 = StyleSheet12.create({
  fallbackContainer: {
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    minHeight: 200,
    borderRadius: 8
  },
  fallbackContent: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
  fallbackPosterContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    borderRadius: 8
  },
  fallbackIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16
  },
  fallbackIconText: {
    fontSize: 24,
    color: "white",
    marginLeft: 4
    // Adjust for play button visual balance
  },
  fallbackText: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 8
  },
  fallbackSubText: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
    textAlign: "center",
    lineHeight: 16
  }
});

// bot-sdk/components/LazyTTS.tsx
init_esm_shims();
import React28, { Component as Component13 } from "react";
import { View as View16, Text as Text15, StyleSheet as StyleSheet13, Alert as Alert2 } from "react-native";
var styles15 = StyleSheet13.create({
  availableContainer: {
    padding: 16,
    backgroundColor: "#e8f5e8",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  availableText: {
    fontSize: 14,
    color: "#2e7d2e",
    fontWeight: "500"
  },
  unavailableContainer: {
    padding: 16,
    backgroundColor: "#ffeaea",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  unavailableText: {
    fontSize: 14,
    color: "#d32f2f",
    textAlign: "center"
  },
  fallbackContainer: {
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 100
  },
  fallbackText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 8
  },
  fallbackSubText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center"
  }
});

// bot-sdk/components/LazySound.tsx
init_esm_shims();
import React29, { Component as Component14 } from "react";
import { View as View17, Text as Text16, StyleSheet as StyleSheet14 } from "react-native";
var LazySound = class extends Component14 {
  mounted = true;
  constructor(props) {
    super(props);
    this.state = {
      SoundModule: null,
      isLoading: false,
      loadError: null
    };
  }
  componentDidMount() {
    if (this.props.autoLoad !== false) {
      this.loadSound();
    }
  }
  componentWillUnmount() {
    this.mounted = false;
  }
  async loadSound() {
    if (this.state.SoundModule || this.state.isLoading) {
      return this.state.SoundModule;
    }
    this.setState({ isLoading: true, loadError: null });
    try {
      const SoundModule = await LazyLoader.importModule(
        () => import("react-native-sound"),
        "sound"
      );
      if (this.mounted) {
        const Sound2 = SoundModule || null;
        if (!Sound2 || typeof Sound2 !== "function") {
          throw new Error("Sound module or constructor not found");
        }
        try {
          if (Sound2.setCategory) {
            Sound2.setCategory("Playback", true);
          }
        } catch (error) {
          console.warn("Failed to set sound category:", error);
        }
        this.setState({
          SoundModule: Sound2,
          isLoading: false,
          loadError: null
        });
        if (this.props.onModuleLoaded) {
          this.props.onModuleLoaded(Sound2);
        }
        return Sound2;
      }
    } catch (error) {
      console.warn("Failed to load Sound:", error);
      if (this.mounted) {
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        this.setState({
          SoundModule: null,
          isLoading: false,
          loadError: errorMessage
        });
        if (this.props.onModuleLoaded) {
          this.props.onModuleLoaded(null);
        }
      }
    }
    return null;
  }
  async createSound(filename, basePath, onError, options) {
    const Sound2 = await this.loadSound();
    if (!Sound2) {
      throw new Error("Sound not available");
    }
    return new Sound2(filename, basePath || "", onError, options);
  }
  async setCategory(category, mixWithOthers) {
    const Sound2 = await this.loadSound();
    if (!Sound2 || !Sound2.setCategory) {
      throw new Error("Sound setCategory not available");
    }
    return Sound2.setCategory(category, mixWithOthers);
  }
  async setMode(mode) {
    const Sound2 = await this.loadSound();
    if (!Sound2 || !Sound2.setMode) {
      throw new Error("Sound setMode not available");
    }
    return Sound2.setMode(mode);
  }
  async setActive(active) {
    const Sound2 = await this.loadSound();
    if (!Sound2 || !Sound2.setActive) {
      throw new Error("Sound setActive not available");
    }
    return Sound2.setActive(active);
  }
  render() {
    const {
      fallbackComponent: FallbackComponent,
      loadingComponent: LoadingComponent,
      errorComponent: ErrorComponent
    } = this.props;
    const { SoundModule, isLoading, loadError } = this.state;
    if (isLoading) {
      if (LoadingComponent) {
        return /* @__PURE__ */ React29.createElement(LoadingComponent, null);
      }
      return /* @__PURE__ */ React29.createElement(DefaultLoader, { text: "Loading sound..." });
    }
    if (loadError) {
      if (ErrorComponent) {
        return /* @__PURE__ */ React29.createElement(ErrorComponent, { error: loadError });
      }
      if (FallbackComponent) {
        return /* @__PURE__ */ React29.createElement(FallbackComponent, null);
      }
      return /* @__PURE__ */ React29.createElement(ErrorFallback, { error: `Sound unavailable: ${loadError}` });
    }
    if (SoundModule) {
      return /* @__PURE__ */ React29.createElement(View17, { style: styles16.readyContainer }, /* @__PURE__ */ React29.createElement(Text16, { style: styles16.readyText }, "Sound ready"));
    }
    return /* @__PURE__ */ React29.createElement(DefaultLoader, { text: "Initializing sound..." });
  }
};
var useLazySound = () => {
  const [state, setState] = React29.useState({
    SoundModule: null,
    isLoading: false,
    loadError: null
  });
  const loadSound = React29.useCallback(async () => {
    if (state.SoundModule || state.isLoading) {
      return state.SoundModule;
    }
    setState((prev) => ({ ...prev, isLoading: true, loadError: null }));
    try {
      const SoundModule = await LazyLoader.importModule(
        () => import("react-native-sound"),
        "sound"
      );
      const Sound2 = SoundModule || null;
      if (!Sound2 || typeof Sound2 !== "function") {
        throw new Error("Sound module or constructor not found");
      }
      try {
        if (Sound2.setCategory) {
          Sound2.setCategory("Playback", true);
        }
      } catch (error) {
        console.warn("Failed to set sound category:", error);
      }
      setState({
        SoundModule: Sound2,
        isLoading: false,
        loadError: null
      });
      return Sound2;
    } catch (error) {
      console.warn("Failed to load Sound:", error);
      setState({
        SoundModule: null,
        isLoading: false,
        loadError: error instanceof Error ? error.message : "Unknown error"
      });
      return null;
    }
  }, [state.SoundModule, state.isLoading]);
  const createSound = React29.useCallback(async (filename, basePath, onError, options) => {
    const Sound2 = await loadSound();
    if (!Sound2) {
      throw new Error("Sound not available");
    }
    return new Sound2(filename, basePath || "", onError, options);
  }, [loadSound]);
  const setCategory = React29.useCallback(async (category, mixWithOthers) => {
    const Sound2 = await loadSound();
    if (!Sound2 || !Sound2.setCategory) {
      throw new Error("Sound setCategory not available");
    }
    return Sound2.setCategory(category, mixWithOthers);
  }, [loadSound]);
  const setMode = React29.useCallback(async (mode) => {
    const Sound2 = await loadSound();
    if (!Sound2 || !Sound2.setMode) {
      throw new Error("Sound setMode not available");
    }
    return Sound2.setMode(mode);
  }, [loadSound]);
  const setActive = React29.useCallback(async (active) => {
    const Sound2 = await loadSound();
    if (!Sound2 || !Sound2.setActive) {
      throw new Error("Sound setActive not available");
    }
    return Sound2.setActive(active);
  }, [loadSound]);
  React29.useEffect(() => {
    loadSound();
  }, [loadSound]);
  return {
    SoundModule: state.SoundModule,
    isLoading: state.isLoading,
    loadError: state.loadError,
    loadSound,
    createSound,
    setCategory,
    setMode,
    setActive
  };
};
var FallbackSound = ({
  onError
}) => {
  React29.useEffect(() => {
    if (onError) {
      onError("Sound not available, audio playback disabled");
    }
  }, [onError]);
  return /* @__PURE__ */ React29.createElement(View17, { style: styles16.fallbackContainer }, /* @__PURE__ */ React29.createElement(Text16, { style: styles16.fallbackText }, "Audio playback not available"), /* @__PURE__ */ React29.createElement(Text16, { style: styles16.fallbackSubText }, "Sound module could not be loaded"));
};
var FallbackSoundAPI = {
  createSound: async (filename, basePath, onError) => {
    console.warn("Sound not available - cannot create sound instance");
    if (onError) {
      onError(new Error("Sound module not available"));
    }
    return null;
  },
  setCategory: async (category, mixWithOthers) => {
    console.warn("Sound not available - cannot set category");
  },
  setMode: async (mode) => {
    console.warn("Sound not available - cannot set mode");
  },
  setActive: async (active) => {
    console.warn("Sound not available - cannot set active");
  }
};
var styles16 = StyleSheet14.create({
  readyContainer: {
    padding: 16,
    backgroundColor: "#e8f5e8",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  readyText: {
    fontSize: 14,
    color: "#2e7d2e",
    fontWeight: "500"
  },
  fallbackContainer: {
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 100
  },
  fallbackText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 8
  },
  fallbackSubText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center"
  }
});
var LazySound_default = LazySound;

// bot-sdk/components/LazySlider.tsx
init_esm_shims();
import React30, { Component as Component15 } from "react";
import { View as View18 } from "react-native";
var LazySlider = class extends Component15 {
  mounted = true;
  constructor(props) {
    super(props);
    this.state = {
      SliderComponent: null,
      isLoading: false,
      loadError: null,
      hasAttemptedLoad: false
    };
  }
  componentDidMount() {
    if (this.props.autoLoad !== false) {
      setTimeout(() => {
        this.loadSlider();
      }, 10);
    }
  }
  componentWillUnmount() {
    this.mounted = false;
  }
  async loadSlider() {
    if (this.state.SliderComponent || this.state.isLoading || this.state.hasAttemptedLoad) {
      return this.state.SliderComponent;
    }
    this.setState({ isLoading: true, loadError: null, hasAttemptedLoad: true });
    try {
      const SliderModule = await LazyLoader.importModule(
        () => import("@react-native-community/slider"),
        "slider"
      );
      if (this.mounted) {
        const SliderComponent = SliderModule;
        if (!SliderComponent) {
          throw new Error("Slider module not found");
        }
        this.setState({
          SliderComponent,
          isLoading: false,
          loadError: null
        });
        if (this.props.onModuleLoaded) {
          this.props.onModuleLoaded(SliderComponent);
        }
        return SliderComponent;
      }
    } catch (error) {
      console.warn("Failed to load Slider:", error);
      if (this.mounted) {
        let errorMessage = error instanceof Error ? error.message : "Unknown error";
        this.setState({
          SliderComponent: null,
          isLoading: false,
          loadError: errorMessage
        });
        if (this.props.onModuleLoaded) {
          this.props.onModuleLoaded(null);
        }
      }
    }
    return null;
  }
  render() {
    const {
      fallbackComponent: FallbackComponent,
      loadingComponent: LoadingComponent,
      errorComponent: ErrorComponent,
      hideUI = false,
      autoLoad,
      onModuleLoaded,
      ...sliderProps
    } = this.props;
    const { SliderComponent, isLoading, loadError } = this.state;
    if (hideUI) {
      return null;
    }
    if (isLoading) {
      if (LoadingComponent) {
        return /* @__PURE__ */ React30.createElement(LoadingComponent, null);
      }
      return /* @__PURE__ */ React30.createElement(
        View18,
        {
          style: [
            {
              height: 40,
              justifyContent: "center",
              alignItems: "center",
              opacity: 0.5
            },
            sliderProps.style
          ]
        }
      );
    }
    if (loadError || !SliderComponent && this.state.hasAttemptedLoad) {
      if (ErrorComponent) {
        return /* @__PURE__ */ React30.createElement(ErrorComponent, { error: loadError || "Slider not available" });
      }
      if (FallbackComponent) {
        return /* @__PURE__ */ React30.createElement(FallbackComponent, null);
      }
      return /* @__PURE__ */ React30.createElement(
        View18,
        {
          style: [
            {
              height: 40,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#f0f0f0",
              borderRadius: 4
            },
            sliderProps.style
          ]
        }
      );
    }
    if (SliderComponent) {
      return /* @__PURE__ */ React30.createElement(
        SliderComponent,
        {
          ...sliderProps
        }
      );
    }
    if (!this.state.hasAttemptedLoad) {
      this.loadSlider();
    }
    return /* @__PURE__ */ React30.createElement(
      View18,
      {
        style: [
          {
            height: 40,
            justifyContent: "center",
            alignItems: "center",
            opacity: 0.5
          },
          sliderProps.style
        ]
      }
    );
  }
};

// bot-sdk/components/CustomDateTimePickerModal.tsx
init_esm_shims();
import React32, { Component as Component17 } from "react";
import { View as View20, StyleSheet as StyleSheet16, Platform as Platform7, Button } from "react-native";

// bot-sdk/components/CustomModal.tsx
init_esm_shims();
import React31, { Component as Component16 } from "react";
import {
  Modal as Modal3,
  View as View19,
  Animated as Animated3,
  TouchableWithoutFeedback,
  BackHandler,
  StyleSheet as StyleSheet15,
  Dimensions as Dimensions7
} from "react-native";
var { width: screenWidth, height: screenHeight } = Dimensions7.get("window");
var CustomModal = class extends Component16 {
  backHandler;
  constructor(props) {
    super(props);
    this.state = {
      modalVisible: false,
      animatedValue: new Animated3.Value(0)
    };
  }
  componentDidMount() {
    if (this.props.isVisible) {
      this.showModal();
    }
  }
  componentDidUpdate(prevProps) {
    if (this.props.isVisible !== prevProps.isVisible) {
      if (this.props.isVisible) {
        this.showModal();
      } else {
        this.hideModal();
      }
    }
  }
  componentWillUnmount() {
    if (this.backHandler) {
      this.backHandler.remove();
    }
  }
  showModal = () => {
    this.setState({ modalVisible: true }, () => {
      this.backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        this.handleBackButton
      );
      Animated3.timing(this.state.animatedValue, {
        toValue: 1,
        duration: 300,
        useNativeDriver: this.props.useNativeDriver !== false
      }).start();
    });
  };
  hideModal = () => {
    if (this.backHandler) {
      this.backHandler.remove();
      this.backHandler = null;
    }
    Animated3.timing(this.state.animatedValue, {
      toValue: 0,
      duration: 250,
      useNativeDriver: this.props.useNativeDriver !== false
    }).start(() => {
      this.setState({ modalVisible: false });
    });
  };
  handleBackButton = () => {
    if (this.props.onBackButtonPress) {
      this.props.onBackButtonPress();
      return true;
    }
    return false;
  };
  handleBackdropPress = () => {
    if (this.props.onBackdropPress) {
      this.props.onBackdropPress();
    }
  };
  render() {
    const { modalVisible, animatedValue } = this.state;
    const { animationType = "fade", hideModalContentWhileAnimating } = this.props;
    if (!modalVisible) {
      return null;
    }
    let animatedStyle = {};
    switch (animationType) {
      case "slide":
        animatedStyle = {
          transform: [
            {
              translateY: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [screenHeight, 0]
              })
            }
          ]
        };
        break;
      case "fade":
      default:
        animatedStyle = {
          opacity: animatedValue
        };
        break;
    }
    const backdropStyle = {
      opacity: animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 0.5]
      })
    };
    return /* @__PURE__ */ React31.createElement(
      Modal3,
      {
        transparent: true,
        visible: modalVisible,
        animationType: "none",
        onRequestClose: this.handleBackButton
      },
      /* @__PURE__ */ React31.createElement(View19, { style: styles17.container }, /* @__PURE__ */ React31.createElement(Animated3.View, { style: [styles17.backdrop, backdropStyle] }), /* @__PURE__ */ React31.createElement(TouchableWithoutFeedback, { onPress: this.handleBackdropPress }, /* @__PURE__ */ React31.createElement(View19, { style: styles17.backdropTouchable })), /* @__PURE__ */ React31.createElement(
        Animated3.View,
        {
          style: [
            styles17.contentContainer,
            animatedStyle,
            this.props.style,
            hideModalContentWhileAnimating && {
              opacity: animatedValue
            }
          ]
        },
        this.props.children
      ))
    );
  }
};
var styles17 = StyleSheet15.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "black"
  },
  backdropTouchable: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  contentContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  }
});
var CustomModal_default = CustomModal;

// bot-sdk/components/CustomDateTimePickerModal.tsx
var CustomDateTimePickerModal = class extends Component17 {
  constructor(props) {
    super(props);
    this.state = {
      selectedDate: props.date || /* @__PURE__ */ new Date()
    };
  }
  componentDidUpdate(prevProps) {
    if (prevProps.date !== this.props.date && this.props.date) {
      this.setState({ selectedDate: this.props.date });
    }
  }
  handleDateChange = (event, selectedDate) => {
    if (Platform7.OS === "android") {
      if (event.type === "set" && selectedDate) {
        this.setState({ selectedDate });
        this.props.onConfirm(selectedDate);
      } else if (event.type === "dismissed") {
        this.props.onCancel();
      }
    } else {
      if (selectedDate) {
        this.setState({ selectedDate });
      }
    }
  };
  handleConfirm = () => {
    this.props.onConfirm(this.state.selectedDate);
  };
  handleCancel = () => {
    this.setState({ selectedDate: this.props.date || /* @__PURE__ */ new Date() });
    this.props.onCancel();
  };
  render() {
    const {
      isVisible,
      mode = "date",
      is24Hour = false,
      minimumDate,
      maximumDate,
      display = "default"
    } = this.props;
    if (Platform7.OS === "android") {
      return isVisible ? /* @__PURE__ */ React32.createElement(
        LazyDateTimePicker,
        {
          value: this.state.selectedDate,
          mode,
          is24Hour: Boolean(is24Hour),
          display,
          minimumDate,
          maximumDate,
          onChange: this.handleDateChange,
          fallbackComponent: FallbackDateTimePicker
        }
      ) : null;
    }
    return /* @__PURE__ */ React32.createElement(
      CustomModal_default,
      {
        isVisible,
        onBackdropPress: this.handleCancel,
        onBackButtonPress: this.handleCancel,
        animationType: "slide"
      },
      /* @__PURE__ */ React32.createElement(View20, { style: styles18.modalContent }, /* @__PURE__ */ React32.createElement(View20, { style: styles18.pickerContainer }, /* @__PURE__ */ React32.createElement(
        LazyDateTimePicker,
        {
          value: this.state.selectedDate,
          mode,
          is24Hour: Boolean(is24Hour),
          display,
          minimumDate,
          maximumDate,
          onChange: this.handleDateChange,
          style: styles18.picker,
          fallbackComponent: FallbackDateTimePicker
        }
      )), /* @__PURE__ */ React32.createElement(View20, { style: styles18.buttonContainer }, /* @__PURE__ */ React32.createElement(View20, { style: styles18.button }, /* @__PURE__ */ React32.createElement(Button, { title: "Cancel", onPress: this.handleCancel, color: "#ff6b6b" })), /* @__PURE__ */ React32.createElement(View20, { style: styles18.button }, /* @__PURE__ */ React32.createElement(Button, { title: "Confirm", onPress: this.handleConfirm, color: "#4ECDC4" }))))
    );
  }
};
var styles18 = StyleSheet16.create({
  modalContent: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    maxWidth: "90%",
    width: Platform7.OS === "ios" ? 300 : "100%"
  },
  pickerContainer: {
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center"
  },
  picker: {
    height: Platform7.OS === "ios" ? 200 : 40,
    width: Platform7.OS === "ios" ? 280 : "100%"
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    width: "100%"
  },
  button: {
    flex: 1,
    marginHorizontal: 10
  }
});
var CustomDateTimePickerModal_default = CustomDateTimePickerModal;

// bot-sdk/components/datePicker/DateRange.js
init_Color();
init_PlatformCheck();
import "dayjs/locale/en";
import advancedFormat2 from "dayjs/plugin/advancedFormat";
import customParseFormat2 from "dayjs/plugin/customParseFormat";
dayjs5.extend(advancedFormat2);
dayjs5.extend(customParseFormat2);
var styles19 = {
  calendar: {
    backgroundColor: "rgb(255, 255, 255)"
    //marginHorizontal: normalize(10),
  },
  headActionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    paddingBottom: 10
    //paddingLeft: 10,
    // paddingRight: 10,
  },
  headCoverContainer: {
    paddingTop: 20,
    paddingBottom: 20,
    //height: normalize(120),
    width: "100%",
    justifyContent: "center",
    backgroundColor: "#ff3431",
    paddingHorizontal: 20
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  headTitleText: {
    fontSize: normalizeText_default(18),
    color: "white",
    fontWeight: "bold"
  },
  headerDateSingle: {
    fontSize: normalizeText_default(20),
    color: "white",
    fontWeight: "bold"
  }
};
var min = 1900;
var max = 2100;
var interval = max - min + 1;
var rangeArray = Array.from(new Array(interval), (val, index) => index + min);
var DateRange = class extends Component18 {
  constructor(props) {
    super(props);
    const defalutFormat = "MMM DD YYYY";
    this.state = {
      focusedMonth: props.currentDate || dayjs5().startOf("month"),
      currentDate: props.currentDate,
      startDate: props.startDate || "",
      endDate: props.endDate || "",
      focus: props.focusedInput || "startDate",
      clearStart: "",
      clearEnd: "",
      clearSingle: props.currentDate?.format(defalutFormat) || "Select Date",
      selectState: "monthAndDate",
      // or year
      selectedYear: null,
      textStartDate: props.textStartDate || "Start Date",
      textEndDate: props.textEndDate || "End Date"
    };
  }
  previousMonth = () => {
    this.setState({
      focusedMonth: this.state.focusedMonth.add(-1, "M")
    });
  };
  nextMonth = () => {
    this.setState({
      focusedMonth: this.state.focusedMonth.add(1, "M")
    });
  };
  onDatesChange = (event) => {
    this.props.onDatesChange(event);
    const defalutFormat = "MMM DD YYYY";
    const headFormat = this.props.headFormat || defalutFormat;
    const { startDate, endDate, focusedInput, currentDate } = event;
    if (currentDate && !this.props.isDateBlocked(currentDate)) {
      this.setState({ currentDate });
      this.setState({ clearSingle: currentDate.format(headFormat) });
      return;
    }
    this.setState({ ...this.state, focus: focusedInput }, () => {
      this.setState({ ...this.state, startDate, endDate });
      if (endDate) {
        this.setState({
          clearStart: startDate.format(headFormat),
          clearEnd: endDate.format(headFormat)
        });
      } else {
        this.setState({
          clearStart: startDate.format(headFormat),
          clearEnd: ""
        });
      }
    });
  };
  selectYear = () => {
    this.setState({
      selectState: "year",
      selectedYear: parseInt(this.state.focusedMonth.format("YYYY"))
    });
  };
  selectMonthAndDate = () => {
    this.setState({
      selectState: "monthAndDate"
    });
  };
  changeYear = (itemValue) => {
    if (this.state.currentDate) {
      let newDate = dayjs5(this.state.currentDate).year(itemValue);
      if (this.props.isDateBlocked(newDate)) {
        return;
      }
    }
    this.setState({ selectedYear: itemValue });
    this.setState({
      focusedMonth: this.state.focusedMonth.year(itemValue),
      currentDate: this.state.currentDate?.year(itemValue)
    });
    const defalutFormat = "MMM DD YYYY";
    const headFormat = this.props.headFormat || defalutFormat;
    this.setState({ clearSingle: this.state.currentDate?.format(headFormat) });
    this.selectMonthAndDate();
  };
  componentDidUpdate(preProps, preState) {
    if (preState.selectState !== this.state.selectState) {
      if (this.props.getSelectState) {
        this.props.getSelectState?.(this.state.selectState);
      }
    }
  }
  renderButton = () => {
    return /* @__PURE__ */ React33.createElement(View21, { style: {} }, /* @__PURE__ */ React33.createElement(
      View21,
      {
        style: {
          flexWrap: "wrap",
          alignSelf: "flex-end",
          marginEnd: 10
        }
      },
      /* @__PURE__ */ React33.createElement(
        TouchableOpacity11,
        {
          underlayColor: "transparent",
          onPress: () => {
            this.changeYear(this.state.selectedYear);
          },
          style: [
            {
              padding: 5,
              paddingStart: 20
            },
            this.props.ButtonStyle
          ]
        },
        /* @__PURE__ */ React33.createElement(
          Text17,
          {
            style: [{ fontSize: 20, textAlign: "center", color: "#555555" }]
          },
          "Select"
        )
      )
    ));
  };
  render() {
    const markText = this.props.markText || "";
    const { customStyles: customStyles2 = {} } = this.props;
    const headerContainer = {
      ...styles19.headCoverContainer,
      ...customStyles2.headerStyle
    };
    const markTitleText = {
      opacity: 1,
      marginBottom: 10,
      fontSize: normalizeText_default(14),
      color: "white",
      fontWeight: "500"
    };
    const markTitle = {
      // ...styles.headTitleText,
      color: "white",
      //opacity: 0.8,
      marginBottom: 15,
      //fontSize: normalize(18),
      ...customStyles2.headerMarkTitle
    };
    const headerDate = {
      ...styles19.headTitleText,
      ...customStyles2.headerDateTitle
    };
    const headerDateSingle = {
      ...styles19.headerDateSingle,
      ...customStyles2.headerDateSingle
    };
    return /* @__PURE__ */ React33.createElement(View21, null, /* @__PURE__ */ React33.createElement(View21, { style: headerContainer }, /* @__PURE__ */ React33.createElement(View21, { style: {} }, /* @__PURE__ */ React33.createElement(
      Text17,
      {
        style: [
          markTitleText,
          isAndroid && {
            marginBottom: -10,
            fontSize: normalizeText_default(17),
            fontWeight: "400"
          }
        ]
      },
      this.props.headerText
    ), /* @__PURE__ */ React33.createElement(View21, { style: {} }, /* @__PURE__ */ React33.createElement(View21, null, Platform8.OS == "ios" ? /* @__PURE__ */ React33.createElement(TouchableOpacity11, { onPress: this.selectYear }, /* @__PURE__ */ React33.createElement(Text17, { style: markTitle }, this.state.focusedMonth.format("YYYY"))) : /* @__PURE__ */ React33.createElement(View21, { style: {} }, /* @__PURE__ */ React33.createElement(
      View21,
      {
        style: {
          width: 150,
          marginStart: -10
        }
      },
      /* @__PURE__ */ React33.createElement(
        LazyPicker,
        {
          mode: "dropdown",
          prompt: this.state.selectedYear + "",
          selectedValue: parseInt(
            this.state.focusedMonth.format("YYYY")
          ),
          style: {
            color: Color_default.white,
            fontSize: normalizeText_default(20),
            height: normalizeText_default(60),
            marginBottom: this.props.mode != "single" ? -50 : -10,
            backgroundColor: "transparent",
            ...customStyles2.headerMarkTitle
          },
          itemStyle: {
            fontWeight: "900",
            height: normalizeText_default(50)
          },
          fallbackComponent: FallbackPicker,
          onValueChange: this.changeYear
        },
        rangeArray.map((value, index) => {
          return /* @__PURE__ */ React33.createElement(
            LazyPickerItem,
            {
              key: index,
              label: String(value),
              value,
              style: {
                fontSize: normalizeText_default(20),
                fontWeight: "900"
              }
            }
          );
        })
      )
    ))), this.props.mode === "single" && /* @__PURE__ */ React33.createElement(View21, { style: {}, onPress: this.selectMonthAndDate }, /* @__PURE__ */ React33.createElement(Text17, { style: headerDateSingle }, this.state.clearSingle)))), this.props.mode === "range" && /* @__PURE__ */ React33.createElement(View21, null, /* @__PURE__ */ React33.createElement(Text17, { style: markTitle }, markText), /* @__PURE__ */ React33.createElement(View21, { style: styles19.dateContainer }, /* @__PURE__ */ React33.createElement(Text17, { style: headerDate }, this.state.clearStart ? this.state.clearStart : this.state.textStartDate), /* @__PURE__ */ React33.createElement(Text17, { style: styles19.headTitleText }), /* @__PURE__ */ React33.createElement(Text17, { style: headerDate }, this.state.clearEnd ? this.state.clearEnd : this.state.textEndDate)))), this.state.selectState === "monthAndDate" && /* @__PURE__ */ React33.createElement(
      View21,
      {
        style: [
          styles19.calendar,
          { backgroundColor: this.props.calendarBgColor }
        ]
      },
      /* @__PURE__ */ React33.createElement(View21, { style: styles19.headActionContainer }, /* @__PURE__ */ React33.createElement(
        TouchableOpacity11,
        {
          style: {
            paddingHorizontal: 20,
            paddingBottom: 10,
            paddingTop: 5
          },
          onPress: this.previousMonth
        },
        /* @__PURE__ */ React33.createElement(
          SvgIcon,
          {
            name: "Left",
            width: normalizeText_default(13),
            height: normalizeText_default(13),
            color: "#555555"
          }
        )
      ), /* @__PURE__ */ React33.createElement(
        Text17,
        {
          style: {
            fontSize: 20,
            color: "#555555",
            fontWeight: "400",
            ...customStyles2.monthPickerText
          }
        },
        this.state.focusedMonth.format("MMMM YYYY")
      ), /* @__PURE__ */ React33.createElement(
        TouchableOpacity11,
        {
          style: {
            paddingHorizontal: 20,
            paddingBottom: 10,
            paddingTop: 5
          },
          onPress: this.nextMonth
        },
        /* @__PURE__ */ React33.createElement(
          SvgIcon,
          {
            name: "Right",
            width: normalizeText_default(13),
            height: normalizeText_default(13),
            color: "#555555"
          }
        )
      )),
      /* @__PURE__ */ React33.createElement(
        Month,
        {
          customStyles: customStyles2,
          mode: this.props.mode,
          date: this.props.date,
          startDate: this.props.startDate,
          endDate: this.props.endDate,
          focusedInput: this.props.focusedInput,
          currentDate: this.state.currentDate,
          focusedMonth: this.state.focusedMonth,
          onDatesChange: this.onDatesChange,
          isDateBlocked: this.props.isDateBlocked,
          onDisableClicked: this.props.onDisableClicked,
          selectedBgColor: this.props.selectedBgColor,
          selectedTextColor: this.props.selectedTextColor
        }
      )
    ), this.state.selectState === "year" && /* @__PURE__ */ React33.createElement(
      View21,
      {
        style: [
          styles19.calendar,
          {
            justifyContent: "center",
            backgroundColor: this.props.calendarBgColor
          }
        ]
      },
      /* @__PURE__ */ React33.createElement(
        LazyPicker,
        {
          selectedValue: this.state.selectedYear,
          mode: "dropdown",
          fallbackComponent: FallbackPicker,
          onValueChange: (itemValue) => {
            this.setState({ selectedYear: itemValue });
          }
        },
        rangeArray.map((value, index) => {
          return /* @__PURE__ */ React33.createElement(
            LazyPickerItem,
            {
              key: index,
              label: String(value),
              value
            }
          );
        })
      ),
      this.renderButton()
    ));
  }
};

// bot-sdk/components/datePicker/ComposePicker.tsx
import dayjs6 from "dayjs";
var ComposePicker = class extends Component19 {
  constructor(props) {
    super(props);
    this.state = {
      modalVisible: false,
      allowPointerEvents: true,
      showContent: false,
      selected: "",
      startDate: null,
      endDate: null,
      date: /* @__PURE__ */ new Date(),
      focus: "startDate",
      currentDate: this.props.currentDate,
      textStartDate: props.textStartDate || "Start Date",
      textEndDate: props.textEndDate || "End Date",
      alertMessageText: props.alertMessageText || "Please select a date range",
      selectState: void 0
    };
  }
  componentDidMount() {
    setTimeout(() => {
      if (this.props.modalVisible) {
        this.setState({
          modalVisible: this.props.modalVisible
        });
      }
    }, 1e3);
  }
  isDateBlocked = (date) => {
    if (this.props.blockBefore) {
      if (dayjs6(date).isBefore(this.props.blockBefore)) {
        return true;
      }
    }
    if (this.props.blockAfter) {
      if (dayjs6(date).isAfter(this.props.blockAfter)) {
        return true;
      }
    }
    return false;
  };
  onDatesChange = (event) => {
    const { startDate, endDate, focusedInput, currentDate } = event;
    if (currentDate && !this.isDateBlocked(currentDate)) {
      this.setState({ currentDate });
      return;
    }
    this.setState({ ...this.state, focus: focusedInput }, () => {
      this.setState({ ...this.state, startDate, endDate });
    });
  };
  setModalVisible = (visible) => {
    this.setState({ modalVisible: visible });
  };
  onCancel = () => {
    this.setModalVisible(false);
  };
  onConfirm = () => {
    if (!this.state.currentDate) {
      return 0;
    }
    let returnFormat = this.props.returnFormat || "DD-MM-YYYY";
    const outFormat = this.props.outFormat || "LL";
    if (!this.props.mode || this.props.mode === "single") {
      this.setState({
        showContent: true,
        selected: this.state.currentDate?.format(returnFormat)
      });
      this.setModalVisible(false);
      if (typeof this.props.onConfirm === "function") {
        this.props.onConfirm({
          currentDate: this.state.currentDate?.format(returnFormat.toUpperCase().replaceAll("EEE", "ddd"))
        });
      }
      return;
    }
    if (this.state.startDate && this.state.endDate) {
      const start = this.state.startDate.format(outFormat);
      const end = this.state.endDate.format(outFormat);
      this.setState({
        showContent: true,
        selected: `${start} ${this.props.dateSplitter} ${end}`
      });
      this.setModalVisible(false);
      if (typeof this.props.onConfirm === "function") {
        this.props.onConfirm({
          startDate: this.state.startDate.format(returnFormat),
          endDate: this.state.endDate.format(returnFormat)
        });
      }
    } else {
      Alert4.alert(this.state.alertMessageText);
    }
  };
  getTitleElement() {
    const { customStyles: customStyles2 = {}, allowFontScaling } = this.props;
    return /* @__PURE__ */ React34.createElement(
      Text18,
      {
        allowFontScaling,
        style: [styles20.contentText, customStyles2.contentText]
      },
      "Select date"
    );
  }
  renderButton = () => {
    const { customButton } = this.props;
    if (customButton) {
      return customButton(this.onConfirm);
    }
    return /* @__PURE__ */ React34.createElement(View22, { style: styles20.main }, /* @__PURE__ */ React34.createElement(View22, { style: styles20.btn_con }, /* @__PURE__ */ React34.createElement(
      TouchableOpacity12,
      {
        onPress: this.onConfirm,
        style: [styles20.btn_style, this.props.ButtonStyle]
      },
      /* @__PURE__ */ React34.createElement(
        Text18,
        {
          style: [styles20.btn_default_style]
        },
        this.props.ButtonText ? this.props.ButtonText : "CONFIRM"
      )
    )));
  };
  renderCancelButton = () => {
    return /* @__PURE__ */ React34.createElement(View22, { style: styles20.can_main }, /* @__PURE__ */ React34.createElement(View22, { style: styles20.can_main1 }, /* @__PURE__ */ React34.createElement(
      TouchableOpacity12,
      {
        onPress: this.onCancel,
        style: [styles20.can_btn_default, this.props.ButtonStyle]
      },
      /* @__PURE__ */ React34.createElement(Text18, { style: [styles20.can_btn_text] }, "CANCEL")
    )));
  };
  render() {
    const { customStyles: customStyles2 = {} } = this.props;
    return /* @__PURE__ */ React34.createElement(
      Modal4,
      {
        animationType: "slide",
        onRequestClose: () => this.setModalVisible(false),
        transparent: true,
        hardwareAccelerated: true,
        visible: this.state.modalVisible
      },
      /* @__PURE__ */ React34.createElement(View22, { style: styles20.main_con1 }, /* @__PURE__ */ React34.createElement(View22, { style: styles20.date_ran_con }, /* @__PURE__ */ React34.createElement(
        DateRange,
        {
          headFormat: this.props.headFormat,
          customStyles: customStyles2,
          markText: this.props.markText,
          onDatesChange: this.onDatesChange,
          isDateBlocked: this.isDateBlocked,
          startDate: this.state.startDate,
          endDate: this.state.endDate,
          focusedInput: this.state.focus,
          calendarBgColor: this.props.calendarBgColor || void 0,
          selectedBgColor: this.props.selectedBgColor || void 0,
          selectedTextColor: this.props.selectedTextColor || void 0,
          mode: this.props.mode || "single",
          currentDate: this.state.currentDate,
          textStartDate: this.state.textStartDate,
          textEndDate: this.state.textEndDate,
          headerText: this.props.headerText,
          getSelectState: (selectState) => {
            if (this.state?.selectState !== selectState) {
              this.setState({
                selectState
              });
            }
          }
        }
      ), this.state?.selectState !== "year" && /* @__PURE__ */ React34.createElement(View22, { style: styles20.main_con }, this.renderCancelButton(), this.renderButton())))
    );
  }
};
var styles20 = StyleSheet17.create({
  can_btn_text: { fontSize: normalizeText_default(16), textAlign: "left" },
  can_btn_default: {
    padding: 5,
    paddingEnd: 20,
    marginBottom: 10
  },
  can_main1: { flexWrap: "wrap", marginStart: 10 },
  can_main: { flex: 1 },
  btn_default_style: { fontSize: normalizeText_default(16), textAlign: "right" },
  btn_style: {
    padding: 5,
    paddingStart: 20,
    marginBottom: 10
  },
  main: { flex: 1 },
  btn_con: {
    flexWrap: "wrap",
    alignSelf: "flex-end",
    marginEnd: 10
  },
  date_ran_con: { width: "90%", borderColor: "transparent" },
  main_con1: {
    flexDirection: "column",
    // justifyContent: 'center',
    // alignSelf: 'center',
    // alignItems: 'center',
    //backgroundColor: this.props.calendarBgColor,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.3)"
  },
  main_con: {
    paddingTop: 5,
    paddingBottom: 5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderBottomEndRadius: 2,
    borderBottomStartRadius: 2
  },
  placeholderText: {
    color: "#c9c9c9",
    fontSize: normalizeText_default(18)
  },
  contentInput: {
    alignItems: "center",
    justifyContent: "center"
  },
  contentText: {
    fontSize: normalizeText_default(18)
  },
  stylish: {
    borderColor: "transparent",
    borderWidth: 1
  }
});

// bot-sdk/templates/BotText.tsx
init_esm_shims();
import * as React36 from "react";
import { StyleSheet as StyleSheet19, View as View24 } from "react-native";
import ParsedText from "react-native-parsed-text";

// bot-sdk/utils/ParseList.tsx
init_esm_shims();
import React35 from "react";
import { Alert as Alert5, Linking as Linking2, StyleSheet as StyleSheet18, Text as Text19, View as View23 } from "react-native";

// bot-sdk/utils/ExternalLinkHelper.ts
init_esm_shims();
import { Linking } from "react-native";
var WWW_URL_PATTERN = /^www\./i;
var activeExternalLinkHandler = null;
function registerExternalLinkHandler(handler) {
  activeExternalLinkHandler = handler;
}
function unregisterExternalLinkHandler(handler) {
  if (!handler || activeExternalLinkHandler === handler) {
    activeExternalLinkHandler = null;
  }
}
function normalizeExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") {
    return "";
  }
  let targetUrl = rawUrl.trim();
  const markdownMatch = targetUrl.match(/\[([^\]]+)\]\(([^)]+)\)/);
  if (markdownMatch && markdownMatch[2]) {
    targetUrl = markdownMatch[2].trim();
  }
  if (!targetUrl) {
    return "";
  }
  if (WWW_URL_PATTERN.test(targetUrl)) {
    targetUrl = `https://${targetUrl}`;
  } else if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://") && !targetUrl.includes("://") && !targetUrl.startsWith("mailto:") && !targetUrl.startsWith("tel:")) {
    targetUrl = `https://${targetUrl}`;
  }
  return targetUrl;
}
function handleExternalLinkPress(rawUrl, item) {
  const targetUrl = normalizeExternalUrl(rawUrl);
  if (!targetUrl) {
    return false;
  }
  console.log(
    "\u{1F517} [Link Clicked]:",
    targetUrl,
    rawUrl !== targetUrl ? `(original: "${rawUrl}")` : ""
  );
  if (activeExternalLinkHandler) {
    try {
      activeExternalLinkHandler(targetUrl, {
        ...item && typeof item === "object" ? item : {},
        url: targetUrl
      });
    } catch (err) {
      console.warn("onExternalLinkClick callback error:", err);
    }
    return true;
  }
  Linking.canOpenURL(targetUrl).then((supported) => {
    if (supported) {
      Linking.openURL(targetUrl).catch((err) => {
        console.warn("Cannot open URL:", targetUrl, err);
      });
    } else {
      Linking.openURL(targetUrl).catch((err) => {
        console.warn("Cannot open URL via fallback:", targetUrl, err);
      });
    }
  }).catch(() => {
    Linking.openURL(targetUrl).catch((openErr) => {
      console.warn("Cannot open URL:", targetUrl, openErr);
    });
  });
  return true;
}

// bot-sdk/utils/ParseList.tsx
var emojiMap = {
  ":)": "\u{1F600}",
  ":(": "\u{1F61E}",
  ":D": "\u{1F601}",
  ":P": "\u{1F61B}",
  ";)": "\u{1F609}",
  ":O": "\u{1F62E}",
  ":|": "\u{1F610}",
  ":\u2019(": "\u{1F622}",
  ":\u2019D": "\u{1F602}",
  ":3": "\u{1F63A}",
  ":*)": "\u{1F60D}",
  ":S": "\u{1F616}",
  ">:( ": "\u{1F620}",
  ":/": "\u{1F615}",
  ":o": "\u{1F632}",
  ":c": "\u{1F614}",
  ":X": "\u{1F636}",
  xD: "\u{1F606}",
  "B-)": "\u{1F60E}",
  ":^)": "\u{1F604}",
  ">.<": "\u{1F623}",
  "-_-": "\u{1F611}"
};
var htmlEntities = {
  "&quot;": '"',
  "&apos;": "'",
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&nbsp;": " ",
  "&copy;": "\xA9",
  "&reg;": "\xAE",
  "&euro;": "\u20AC",
  "&yen;": "\xA5",
  "&cent;": "\xA2",
  "&pound;": "\xA3",
  "&deg;": "\xB0",
  "&para;": "\xB6",
  "&sect;": "\xA7",
  "&trade;": "\u2122",
  "&times;": "\xD7",
  "&divide;": "\xF7",
  "&laquo;": "\xAB",
  "&raquo;": "\xBB"
};
function getParseList(theme, customLinkColor) {
  let linkColor = customLinkColor;
  if (!linkColor && theme) {
    const bodyBtn = theme?.v3?.body?.buttons || theme?.v3?.body?.button;
    const buttonTheme = getButtonTheme(theme);
    const brandingBtnBg = buttonTheme?.ACTIVE_BG_COLOR || "#002259";
    linkColor = bodyBtn?.border_color || bodyBtn?.borderColor || brandingBtnBg;
  }
  if (!linkColor) {
    linkColor = "#002259";
  }
  const renderHeaderNew = (level, matchingString, matches) => {
    const Header = `h${level}`;
    return /* @__PURE__ */ React35.createElement(Text19, { style: styles1[Header] }, matches[1]);
  };
  const renderBold = (_matchingString, matches) => matches[1];
  const renderAsteriskBold = (_matchingString, matches) => {
    const stars = matches[1];
    const content = matches[2];
    const remainingStars = stars.slice(1);
    return remainingStars + content + remainingStars;
  };
  const renderItalic = (_matchingString, matches) => matches[1];
  const renderBoldItalic = (_matchingString, matches) => matches[1];
  const renderLink = (matchingString, matches) => /* @__PURE__ */ React35.createElement(
    Text19,
    {
      style: [styles1.link, { color: linkColor, textDecorationLine: "underline" }],
      onPress: () => onUrlPress(matches[2] || matchingString, matches[1])
    },
    matches[1]
  );
  const renderHeader = (level) => (matchingString, matches) => {
    const Header = `h${level}`;
    return /* @__PURE__ */ React35.createElement(Text19, { style: styles1[Header] }, matches[3], "\n");
  };
  const renderStrikethrough = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.strikethrough }, matches[1]);
  const renderBlockquote = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.blockquote }, matches[1]);
  const renderCode = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.code }, matches[1]);
  const renderUnorderedList = (matchingString, matches) => {
    return `
\u2022 ${matches[1]}`;
  };
  const renderCheckboxList = (matchingString, matches) => {
    const isChecked = matches[1] === "x";
    return /* @__PURE__ */ React35.createElement(View23, { key: matchingString, style: styles1.taskItem }, /* @__PURE__ */ React35.createElement(Text19, { style: styles1.taskCheckbox }, isChecked ? "\u2714\uFE0F" : "\u2B1C"), /* @__PURE__ */ React35.createElement(Text19, { style: styles1.taskText }, matches[2]));
  };
  const renderOrderedList = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.orderedList }, matches[1]);
  const renderHorizontalRule = () => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.horizontalRule }, "\n", "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", "\n");
  const renderBlockCode = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.codeBlock }, matches[1]);
  const renderTable_2 = (matchingString, _matches) => {
    const rows = matchingString.trim().split("\n").map(
      (row) => row.split("|").map((cell) => cell.trim()).filter((cell) => cell)
    );
    const headers = rows[0];
    const body = rows.slice(2);
    return /* @__PURE__ */ React35.createElement(View23, { key: matchingString, style: styles1.table }, /* @__PURE__ */ React35.createElement(View23, { style: styles1.tableRow }, headers.map((cell, i) => /* @__PURE__ */ React35.createElement(Text19, { key: i, style: styles1.tableHeader }, cell))), body.map((row, i) => /* @__PURE__ */ React35.createElement(View23, { key: i, style: styles1.tableRow }, row.map((cell, j) => /* @__PURE__ */ React35.createElement(Text19, { key: j, style: styles1.tableCell }, cell)))));
  };
  const renderTable = (matchingString, matches) => {
    const rows = matches[0].trim().split("\n");
    const header = rows[0].split("|").map((cell) => cell.trim()).filter((cell) => cell);
    const body = rows.slice(2).map(
      (row) => row.split("|").map((cell) => cell.trim()).filter((cell) => cell)
    );
    return /* @__PURE__ */ React35.createElement(View23, { style: styles1.table }, /* @__PURE__ */ React35.createElement(View23, { style: styles1.tableRow }, header.map((cell, i) => /* @__PURE__ */ React35.createElement(Text19, { key: i, style: styles1.tableHeader }, cell))), body.map((row, i) => /* @__PURE__ */ React35.createElement(View23, { key: i, style: styles1.tableRow }, row.map((cell, j) => /* @__PURE__ */ React35.createElement(Text19, { key: j, style: styles1.tableCell }, cell)))));
  };
  const renderTaskList = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.taskListItem }, matches[1] === "x" ? "\u2611\uFE0F" : "\u2B1C\uFE0F", " ", matches[2]);
  const renderFootnote = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.footnote }, matches[1], ": ", matches[2]);
  const renderFootnoteReference = (matchingString, matches) => /* @__PURE__ */ React35.createElement(
    Text19,
    {
      key: matchingString,
      style: [styles1.footnoteReference, { color: linkColor, textDecorationLine: "underline" }]
    },
    `[${matches[1]}]`
  );
  const renderHTML = (matchingString, matches) => /* @__PURE__ */ React35.createElement(Text19, { style: styles1.html }, matches[1]);
  const renderParagraph = (matchingString, matches) => /* @__PURE__ */ React35.createElement(View23, { style: styles1.paragraph }, /* @__PURE__ */ React35.createElement(Text19, { style: styles1.paragraph }, matches[1]));
  const renderPhone = (matchingString, matches) => /* @__PURE__ */ React35.createElement(
    Text19,
    {
      style: [styles1.phone, { color: linkColor, textDecorationLine: "underline" }],
      onPress: () => onPhonePress(matches[0])
    },
    matches[0]
  );
  const renderUrl = (matchingString, matches) => /* @__PURE__ */ React35.createElement(
    Text19,
    {
      style: [styles1.url, { color: linkColor, textDecorationLine: "underline" }],
      onPress: () => onUrlPress(matches[0])
    },
    matches[0]
  );
  const renderUrl_2 = (matchingString, matches) => /* @__PURE__ */ React35.createElement(
    Text19,
    {
      key: matchingString,
      style: [styles1.link, { color: linkColor, textDecorationLine: "underline" }],
      onPress: () => onUrlPress(matches[2] || matchingString, matches[1])
    },
    matches[1]
  );
  const renderEmail = (matchingString, matches) => /* @__PURE__ */ React35.createElement(
    Text19,
    {
      style: [styles1.email, { color: linkColor, textDecorationLine: "underline" }],
      onPress: () => onEmailPress(matches[0])
    },
    matches[0]
  );
  const renderEmoticon = (match) => {
    return emojiMap[match] || match;
  };
  const onUrlPress = (url, title) => {
    if (!url || typeof url !== "string") {
      return;
    }
    handleExternalLinkPress(url, {
      ...title ? { title } : {},
      source: "message_text"
    });
  };
  const onPhonePress = async (phone) => {
    try {
      const communications = await loadCommunications();
      if (communications) {
        communications.phonecall(phone, true);
      } else {
        FallbackCommunicationsAPI.phonecall(phone, true);
      }
    } catch (error) {
      console.warn("Failed to load communications, using fallback:", error);
      FallbackCommunicationsAPI.phonecall(phone, true);
    }
  };
  const sendEmail = (email, subject, body) => {
    let url = `mailto:${email}`;
    let params = [];
    if (subject) {
      params.push(`subject=${encodeURIComponent(subject)}`);
    }
    if (body) {
      params.push(`body=${encodeURIComponent(body)}`);
    }
    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }
    Linking2.openURL(url).then(() => console.log("Email client opened successfully")).catch((err) => {
      console.error("Error opening email client:", err);
      Alert5.alert("Error", `An error occurred: ${err.message}`);
    });
  };
  const loadCommunications = async () => {
    try {
      const CommunicationsModule = await import("react-native-communications");
      return CommunicationsModule.default || CommunicationsModule;
    } catch (error) {
      console.warn("react-native-communications not available:", error);
      return null;
    }
  };
  const onEmailPress = (email) => {
    console.log("email ------------>:", email);
    sendEmail(email);
  };
  let parseList = [
    // Smileys & Emotion
    {
      pattern: /(^|[^\w]):\)(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):\((?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):D(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):P(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]);\)(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):O(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):\|(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):’\((?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):’D(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):3(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):\*\)(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):S(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w])>:\((?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):\/(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):o(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):c(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):X(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w])xD(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w])B-\)(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w]):\^\)(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w])>.<(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /(^|[^\w])-_-(?=[^\w]|$)/g,
      renderText: (match) => renderEmoticon(match.trim())
    },
    {
      pattern: /#h1(\w+)/,
      renderText: (matchingString, matches) => renderHeaderNew(1, matchingString, matches)
    },
    {
      pattern: /#h2(\w+)/,
      renderText: (matchingString, matches) => renderHeaderNew(2, matchingString, matches)
    },
    {
      pattern: /#h3(\w+)/,
      renderText: (matchingString, matches) => renderHeaderNew(3, matchingString, matches)
    },
    {
      pattern: /#h4(\w+)/,
      renderText: (matchingString, matches) => renderHeaderNew(4, matchingString, matches)
    },
    {
      pattern: /#h5(\w+)/,
      renderText: (matchingString, matches) => renderHeaderNew(5, matchingString, matches)
    },
    {
      pattern: /#h6(\w+)/,
      renderText: (matchingString, matches) => renderHeaderNew(6, matchingString, matches)
    },
    {
      pattern: /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/,
      style: [styles1.phone, { color: linkColor, textDecorationLine: "underline" }],
      renderText: renderPhone,
      onPress: onPhonePress
    },
    {
      pattern: /\[([^\]]+)\]\(([^)]+)\)/,
      style: [styles1.link, { color: linkColor, textDecorationLine: "underline" }],
      renderText: (_matchingString, matches) => matches[1],
      onPress: onUrlPress
    },
    {
      type: "url",
      style: [styles1.url, { color: linkColor, textDecorationLine: "underline" }],
      onPress: onUrlPress
    },
    {
      pattern: /(\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b)/,
      style: [styles1.email, { color: linkColor, textDecorationLine: "underline" }],
      renderText: renderEmail,
      onPress: onEmailPress
    },
    { pattern: /~(.*?)~/, style: styles1.italic, renderText: renderItalic },
    { pattern: /<p>(.*?)<\/p>/, renderText: renderParagraph },
    { pattern: /<div>(.*?)<\/div>/g, renderText: renderHTML },
    { pattern: /(^|\s)(#)\s(.*)/, renderText: renderHeader(1) },
    { pattern: /(^|\s)(##)\s(.*)/, renderText: renderHeader(2) },
    { pattern: /(^|\s)(###)\s(.*)/, renderText: renderHeader(3) },
    { pattern: /(^|\s)(####)\s(.*)/, renderText: renderHeader(4) },
    { pattern: /(^|\s)(#####)\s(.*)/, renderText: renderHeader(5) },
    { pattern: /(^|\s)(######)\s(.*)/, renderText: renderHeader(6) },
    { pattern: /\~\~(.*?)\~\~/, renderText: renderStrikethrough },
    // {pattern: /~(.*?)~/, renderText: renderItalic},
    { pattern: /<br\s*\/?>/gi, renderText: () => "\n" },
    { pattern: /^\s*>\s*(.*)$/gm, renderText: renderBlockquote },
    { pattern: /`([^`]*)`/, renderText: renderCode },
    { pattern: /^\d+\.\s(.*?)$/, renderText: renderOrderedList },
    { pattern: /^---$/, renderText: renderHorizontalRule },
    { pattern: /```([\s\S]*?)```/, renderText: renderBlockCode },
    { pattern: /\[(.*?)\]\((.*?)\)/, renderText: renderLink },
    { pattern: /\|([^|]+)\|([^|]+)\|$/, renderText: renderTable },
    {
      pattern: /(?:\|([\s\S]*?)\|\r?\n)(?:\|[-:| ]+\|\r?\n)(?:\|([\s\S]*?)\|\r?\n)+/g,
      renderText: renderTable_2
    },
    {
      pattern: /^\s*\|.*\|\r?\n(?:^\s*\|.*\|\r?\n)*/gm,
      renderText: renderTable_2
    },
    {
      pattern: /^\s*\|.*\|\s*\r?\n(?:^\s*\|.*\|\s*\r?\n)*/gm,
      renderText: renderTable_2
    },
    //{pattern: /~(.*?)~/, renderText: renderItalic},
    { pattern: /-\s\[(\s|x)\]\s(.*?)$/, renderText: renderTaskList },
    { pattern: /\[\^(\d+)\]:\s(.*?)$/, renderText: renderFootnote },
    { pattern: /^\[\^(\d+)\]:\s*(.*)$/gm, renderText: renderFootnote },
    { pattern: /\[\^(\d+)\]/g, renderText: renderFootnoteReference },
    // Bold tags & markdown emphasis
    {
      pattern: /\$boldLetterStart\$([\s\S]*?)\$boldLetterEnd\$/i,
      style: styles1.bold,
      renderText: renderBold
    },
    {
      pattern: /(\*+)([^*\s\r\n](?:[^*\r\n]*?[^*\s\r\n])?)\1/,
      style: styles1.bold,
      renderText: renderAsteriskBold
    },
    { pattern: /(?:^\s*\*\s)(.*)/gm, renderText: renderUnorderedList },
    { pattern: /^\s*-\s+(.*)$/, renderText: renderUnorderedList },
    { pattern: /^\s*\*\s+(.*)$/, renderText: renderUnorderedList },
    { pattern: /^\s*[-*]\s+(.*)$/, renderText: renderUnorderedList },
    { pattern: /- \[([ x])\] (.+)/g, renderText: renderCheckboxList },
    { pattern: /^-{3,}$/gm, renderText: renderHorizontalRule },
    {
      pattern: /&quot;|&apos;|&amp;|&lt;|&gt;|&nbsp;|&copy;|&reg;|&euro;|&yen;|&cent;|&pound;|&deg;|&para;|&sect;|&trade;|&times;|&divide;|&laquo;|&raquo;/g,
      renderText: (match) => {
        return htmlEntities[match];
      }
    }
  ];
  return parseList;
}
var styles1 = StyleSheet18.create({
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4
  },
  taskCheckbox: {
    // fontSize: 16,
    marginRight: 8,
    color: "#000"
    // Change the color as needed
  },
  taskText: {
    //fontSize: 14,
    //color: '#333', // Change the color as needed
  },
  footnoteReference: {
    color: "#002259",
    textDecorationLine: "underline"
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 10
  },
  text: {
    fontSize: 16
  },
  bold: {
    fontWeight: "700"
  },
  italic: {
    fontStyle: "italic"
  },
  boldItalic: {
    fontWeight: "700",
    fontStyle: "italic"
  },
  link: {
    color: "#002259",
    textDecorationLine: "underline"
  },
  h1: {
    fontSize: 24,
    fontWeight: "bold"
  },
  h2: {
    fontSize: 22,
    fontWeight: "bold"
  },
  h3: {
    fontSize: 20,
    fontWeight: "bold"
  },
  h4: {
    fontSize: 18,
    fontWeight: "bold"
  },
  h5: {
    fontSize: 16,
    fontWeight: "bold"
  },
  h6: {
    fontSize: 14,
    fontWeight: "bold"
  },
  strikethrough: {
    textDecorationLine: "line-through"
  },
  blockquote: {
    // borderLeftWidth: 4,
    // borderLeftColor: '#cccccc',
    // paddingLeft: 10,
    // color: '#666666',
    // fontStyle: 'italic',
    borderLeftWidth: 4,
    //borderLeftColor: 'gray',
    paddingLeft: 10,
    marginVertical: 10,
    backgroundColor: "#f9f9f9",
    fontStyle: "italic",
    // Add italic if needed
    color: "#666666"
    // Add color if needed
  },
  code: {
    fontFamily: "monospace",
    // backgroundColor: '#f5f5f5',
    padding: 2,
    borderRadius: 4
  },
  unorderedList: {
    //fontSize: 16,
    marginBottom: 5,
    marginLeft: 20
    // Indent list items
  },
  orderedList: {
    marginLeft: 20
  },
  horizontalRule: {
    textAlign: "center"
  },
  codeBlock: {
    fontFamily: "monospace",
    // backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 4
  },
  table: {
    borderWidth: 1,
    borderColor: "#cccccc",
    marginTop: 10,
    marginBottom: 10
  },
  tableRow: {
    flexDirection: "row"
  },
  tableHeader: {
    flex: 1,
    fontWeight: "bold",
    padding: 5,
    borderWidth: 1,
    borderColor: "#cccccc",
    backgroundColor: "#f0f0f0"
  },
  tableCell: {
    flex: 1,
    padding: 5,
    borderWidth: 1,
    borderColor: "#cccccc"
  },
  taskListItem: {
    marginLeft: 20
  },
  footnote: {
    fontSize: 12,
    color: "#666666"
  },
  html: {
    paddingTop: 5,
    fontFamily: "serif",
    //color: '#333333',
    paddingBottom: 5
  },
  paragraph: {
    paddingBottom: 5,
    paddingTop: 5
  },
  phone: {
    color: "#002259",
    textDecorationLine: "underline"
  },
  url: {
    color: "#002259",
    textDecorationLine: "underline"
  },
  email: {
    color: "#002259",
    textDecorationLine: "underline"
  }
});

// bot-sdk/templates/BotText.tsx
init_helpers();
var BotText = class extends BaseView_default {
  static contextType = ThemeContext;
  // static contextTypes: {
  //   actionSheet: PropTypes.Requireable<(...args: any[]) => any>;
  // };
  //static BotText: {};
  static defaultProps;
  // shouldComponentUpdate(nextProps: any) {
  //   return (
  //     !!this.props.text &&
  //     !!nextProps.text &&
  //     this.props.text !== nextProps.text
  //   );
  // }
  onLinkCallback = (url) => {
    let isErrorResult = false;
    return new Promise((resolve, reject) => {
      isErrorResult = this.onUrlPress(url);
      isErrorResult ? reject() : resolve();
    });
  };
  onUrlPress = (url) => {
    if (!url || typeof url !== "string") {
      return false;
    }
    return handleExternalLinkPress(url, { source: "bot_text" });
  };
  // private onPhonePress = (phone: string | null | undefined) => {
  //   const {optionTitles} = this.props;
  //   const options =
  //     optionTitles && optionTitles.length > 0
  //       ? optionTitles.slice(0, 3)
  //       : DEFAULT_OPTION_TITLES;
  //   const cancelButtonIndex = options.length - 1;
  //   // this.context.actionSheet().showActionSheetWithOptions(
  //   //   {
  //   //     options,
  //   //     cancelButtonIndex,
  //   //   },
  //   //   buttonIndex => {
  //   //     switch (buttonIndex) {
  //   //       case 0:
  //   //         Communications.phonecall(phone, true);
  //   //         break;
  //   //       case 1:
  //   //         Communications.text(phone);
  //   //         break;
  //   //       default:
  //   //         break;
  //   //     }
  //   //   },
  //   // );
  // };
  isViewDisable = () => {
    if (this.props.isFromViewMore) {
      return false;
    }
    return !this.props?.isLastMsz;
  };
  onEmailPress = async (email) => {
    try {
      const { useLazyCommunications: useLazyCommunications2 } = await import("./LazyCommunications-E6CAFGQT.mjs");
      const communications = await this.loadCommunications();
      if (communications) {
        communications.email([email], null, null, null, null);
      } else {
        FallbackCommunicationsAPI.email([email], null, null, null, null);
      }
    } catch (error) {
      console.warn("Failed to load communications, using fallback:", error);
      FallbackCommunicationsAPI.email([email], null, null, null, null);
    }
  };
  async loadCommunications() {
    try {
      const CommunicationsModule = await import("react-native-communications");
      return CommunicationsModule.default || CommunicationsModule;
    } catch (error) {
      console.warn("react-native-communications not available:", error);
      return null;
    }
  }
  render() {
    let text = this.props?.text;
    const theme = this.props?.theme || this.context;
    const bodyBtn = theme?.v3?.body?.buttons || theme?.v3?.body?.button;
    const buttonTheme = getButtonTheme(theme);
    const brandingBtnBg = buttonTheme?.ACTIVE_BG_COLOR || "#002259";
    const brandingBtnText = buttonTheme?.ACTIVE_TXT_COLOR || "#FFFFFF";
    const brandingBtnBorder = bodyBtn?.border_color || bodyBtn?.borderColor || brandingBtnBg;
    const bubbleTheme = getBubbleTheme(theme);
    const sanitizedText = text ? sanitizeHtmlToPlainText(text) : "";
    const formattedText = this.props.isFilterApply && sanitizedText ? sanitizedText.replace(/\s\s+/g, "\n").trim() : sanitizedText;
    return formattedText ? /* @__PURE__ */ React36.createElement(View24, { style: { flexWrap: "wrap", marginBottom: 5, marginEnd: 30 } }, /* @__PURE__ */ React36.createElement(
      View24,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [
          styles21.container,
          {
            backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR
          },
          leftBubbleStyles[theme?.v3?.body?.bubble_style || "balloon"].bubble_style
        ]
      },
      /* @__PURE__ */ React36.createElement(
        ParsedText,
        {
          style: [
            styles21.text,
            botStyles[theme?.v3?.body?.font?.size || "medium"]?.size,
            {
              color: bubbleTheme.BUBBLE_LEFT_TEXT_COLOR,
              fontFamily: theme?.v3?.body?.font?.family || "Inter",
              fontSize: 14,
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: 20
            },
            this.props.text_color && {
              color: this.props.text_color
            }
          ],
          parse: getParseList(theme, brandingBtnBorder)
        },
        formattedText
      )
    )) : /* @__PURE__ */ React36.createElement(React36.Fragment, null);
  }
};
var styles21 = StyleSheet19.create({
  text: {
    color: "#202124",
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0
  },
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    //backgroundColor: 'red', //'#EFF0F0',
    // marginRight: 30,
    //flexWrap: 'wrap',
    marginLeft: 0,
    minHeight: 10,
    justifyContent: "center"
  }
});

// bot-sdk/templates/DateTemplate.tsx
init_helpers();
init_Constant();
init_Color();
import dayjs7 from "dayjs";
import "dayjs/locale/en";
import advancedFormat3 from "dayjs/plugin/advancedFormat";
import customParseFormat3 from "dayjs/plugin/customParseFormat";
dayjs7.extend(advancedFormat3);
dayjs7.extend(customParseFormat3);
var DateTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      startDate: null,
      endDate: null,
      isPickerVisible: false
    };
  }
  getPickerMode() {
    return this.props.payload?.template_type === TEMPLATE_TYPES.DATE_RANGE_TEMPLATE ? "range" : "single";
  }
  handleConfirm = (dateObj) => {
    if (!dateObj) {
      return;
    }
    if (this.props.onListItemClick) {
      this.props.onListItemClick(
        this.props.payload.template_type,
        dateObj
      );
    }
  };
  getStartDate = () => {
    let sDate = this.props.payload?.startDate ? dayjs7(this.props.payload?.startDate, this.props.payload?.format, true) : void 0;
    if (!sDate?.isValid()) {
      return dayjs7();
    }
    return sDate;
  };
  getBlockBeforeDate = () => {
    let sDate = this.getStartDate();
    if (!this.props.payload?.endDate && sDate) {
      sDate = sDate.subtract(1, "day");
    }
    return sDate;
  };
  getEndDate = () => {
    let eDate = this.props.payload?.endDate ? dayjs7(this.props.payload?.endDate, this.props.payload?.format, true) : void 0;
    return eDate;
  };
  getCurrentDate() {
    let startDate = this.getStartDate();
    if (startDate) {
      return startDate;
    }
    return dayjs7();
  }
  render() {
    return /* @__PURE__ */ React37.createElement(View25, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.props.payload?.text && /* @__PURE__ */ React37.createElement(
      BotText,
      {
        text: this.props.payload?.text_message?.trim() || this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), /* @__PURE__ */ React37.createElement(
      ComposePicker,
      {
        modalVisible: !this.isViewDisable(),
        customStyles,
        selectedBgColor: customStyles.styles.selectedBgColor,
        selectedTextColor: customStyles.styles.selectedTextColor,
        currentDate: this.getCurrentDate(),
        ButtonTextStyle: styles22.btn_text,
        headerText: this.props.payload?.title,
        mode: this.getPickerMode(),
        calendarBgColor: Color_default.white,
        blockBefore: this.getBlockBeforeDate(),
        blockAfter: this.getEndDate(),
        returnFormat: this.props.payload?.format,
        onConfirm: this.handleConfirm
      }
    ));
  }
};
var customStyles = {
  styles: {
    selectedBgColor: "#4751B1",
    selectedTextColor: Color_default.white,
    textColor: "#555555"
  },
  placeholderText: { fontSize: normalize(20) },
  // placeHolder style
  headerStyle: {
    backgroundColor: "rgba(71, 81, 177, 1)",
    borderTopRightRadius: 3,
    borderTopLeftRadius: 2
  },
  headerMarkTitle: {
    color: Color_default.white,
    fontSize: normalize(18),
    fontWeight: "500"
  },
  // title mark style
  headerDateTitle: {
    //color: Color.carrot,
  },
  // title Date style
  headerDateSingle: {
    color: Color_default.white,
    fontSize: normalize(18),
    fontWeight: "500"
  },
  contentInput: {},
  //content text container style
  contentText: {},
  //after selected text style
  monthPickerText: {},
  //focused month picker text style
  datePickerText: {},
  //calendar dates text style
  dayNameText: {}
  //day of week title text style (M, T, W, T, F, S, S)
};
var styles22 = StyleSheet20.create({
  btn_text: { color: customStyles.styles.textColor, fontSize: normalize(17) }
});

// bot-sdk/templates/ErrorTemplate.tsx
init_esm_shims();
import * as React38 from "react";
import { View as View26 } from "react-native";
var ErrorTemplate = class extends BaseView_default {
  static contextType = ThemeContext;
  static propTypes;
  constructor(props) {
    super(props);
  }
  // shouldComponentUpdate(nextProps: ErrorProps) {
  //   return (
  //     !!this.props.payload &&
  //     !!nextProps.payload &&
  //     this.props.payload !== nextProps.payload
  //   );
  // }
  render() {
    return /* @__PURE__ */ React38.createElement(View26, null, this.props.payload && /* @__PURE__ */ React38.createElement(View26, null, this.props.payload?.text && /* @__PURE__ */ React38.createElement(
      BotText,
      {
        text: this.props.payload?.text,
        isFilterApply: true,
        text_color: this.props.payload?.color,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    )));
  }
};

// bot-sdk/templates/ImageTemplate.tsx
init_esm_shims();
init_helpers();
init_Color();
import * as React39 from "react";
import { Text as Text20, View as View27, StyleSheet as StyleSheet21, ImageBackground, Image as Image7 } from "react-native";
init_Constant();
init_assets();
import { TouchableOpacity as TouchableOpacity13 } from "react-native-gesture-handler";
var ImageTemplate = class extends BaseView_default {
  static propTypes;
  placeholderImage;
  constructor(props) {
    super(props);
    this.state = {
      imageUri: this.props.payload?.url
    };
    this.placeholderImage = placeholder.image;
  }
  componentDidMount() {
  }
  handleImageError = () => {
  };
  shouldComponentUpdate(nextProps) {
    return !!this.props.payload && !!nextProps.payload && this.props.payload !== nextProps.payload;
  }
  getFileNameFromUrl = (url) => {
    const matches = url?.match?.(/\/([^\/?#]+)[^\/]*$/);
    if (matches && matches.length > 1) {
      return matches[1];
    }
    return null;
  };
  renderImageView(item) {
    const bbtheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React39.createElement(View27, { style: [styles23.main_container_1] }, /* @__PURE__ */ React39.createElement(
      View27,
      {
        style: [
          styles23.main_container,
          {
            borderColor: bbtheme?.BUBBLE_LEFT_BG_COLOR || "#4B4EDE",
            borderWidth: 1
          }
        ]
      },
      this.state.imageUri && /* @__PURE__ */ React39.createElement(
        ImageBackground,
        {
          style: styles23.image_view,
          source: this.placeholderImage
        },
        /* @__PURE__ */ React39.createElement(
          Image7,
          {
            source: { uri: this.state.imageUri },
            style: styles23.image,
            onError: this.handleImageError
          }
        )
      ),
      /* @__PURE__ */ React39.createElement(View27, { style: styles23.image_name_con }),
      /* @__PURE__ */ React39.createElement(
        TouchableOpacity13,
        {
          onPress: () => {
            console.log("url " + this.state.imageUri);
            if (this.props.onListItemClick) {
              this.props.onListItemClick(
                TEMPLATE_TYPES.IMAGE_MESSAGE,
                this.state.imageUri
              );
            }
          }
        },
        /* @__PURE__ */ React39.createElement(
          Text20,
          {
            style: [
              styles23.button_text,
              {
                color: bbtheme.BUBBLE_RIGHT_BG_COLOR || Color_default.blue,
                fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
              },
              botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"].size
            ]
          },
          "Download"
        )
      )
    ));
  }
  render() {
    return this.props.payload ? /* @__PURE__ */ React39.createElement(View27, { style: styles23.main_container_3 }, this.renderImageView(this.props.payload)) : /* @__PURE__ */ React39.createElement(React39.Fragment, null);
  }
};
var styles23 = StyleSheet21.create({
  main_container_3: {
    backgroundColor: Color_default.white,
    minWidth: "90%"
  },
  main_container_1: {
    //backgroundColor: 'yellow',
    minHeight: 50
    // width: '100%',
    // width: windowWidth - normalize(30),
  },
  main_container: {
    // backgroundColor: 'yellow',
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    //borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    padding: 10,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  image_view: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    alignSelf: "center",
    height: normalize(140),
    width: normalize(200)
  },
  image_name_con: {
    width: "100%",
    height: 0.5,
    backgroundColor: Color_default.white,
    marginTop: 20,
    marginBottom: 10
  },
  image_name: {
    alignSelf: "center",
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: normalize(13),
    letterSpacing: 0.270833,
    alignItems: "flex-start",
    textAlign: "justify",
    color: "#616368"
    //'#5F6368',
  },
  image: {
    height: normalize(140),
    width: normalize(200),
    resizeMode: "stretch",
    margin: 0
  },
  button_text: {
    minWidth: 50,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#eaf1fc",
    alignSelf: "flex-end",
    color: "#3A35F6",
    alignContent: "center",
    justifyContent: "center"
  }
});

// bot-sdk/templates/ListTemplate.tsx
init_esm_shims();
import * as React40 from "react";
import {
  Dimensions as Dimensions8,
  StyleSheet as StyleSheet22,
  Text as Text21,
  TouchableOpacity as TouchableOpacity14,
  View as View28,
  Image as Image8
} from "react-native";
init_helpers();
init_Color();
var windowWidth4 = Dimensions8.get("window").width;
var width = windowWidth4 * 0.8;
var ListTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
  }
  getSingleElementView = (item, index, _size = 0) => {
    let Image_Http_URL = { uri: item?.image_url };
    let buttons = item?.buttons ? [...item?.buttons] : [];
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React40.createElement(View28, { key: index + "_" + index, style: [styles24.main_view_1, { borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR }] }, /* @__PURE__ */ React40.createElement(
      TouchableOpacity14,
      {
        style: styles24.sub_container,
        onPress: !item?.default_action ? void 0 : () => {
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload.template_type,
              item?.default_action
            );
          }
        }
      },
      /* @__PURE__ */ React40.createElement(View28, null, /* @__PURE__ */ React40.createElement(View28, { style: styles24.image_container }, /* @__PURE__ */ React40.createElement(Image8, { source: Image_Http_URL, style: styles24.image }))),
      /* @__PURE__ */ React40.createElement(View28, { style: styles24.sub_container_1 }, /* @__PURE__ */ React40.createElement(
        Text21,
        {
          style: [
            styles24.displayTextStyle,
            {
              color: Color_default.black,
              ////this.props.theme?.v3?.general?.colors?.primary_text,
              fontFamily: this.props.theme?.v3?.body?.font?.family
            },
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
          ]
        },
        item.title
      ), /* @__PURE__ */ React40.createElement(
        Text21,
        {
          style: [
            styles24.descTextStyle,
            {
              //color: this.props.theme?.v3?.general?.colors?.primary_text,
              color: Color_default.black,
              fontFamily: this.props.theme?.v3?.body?.font?.family
            },
            botStyles["small"]?.size
          ]
        },
        item.subtitle
      ))
    ), buttons && /* @__PURE__ */ React40.createElement(
      View28,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [
          styles24.buttons_container,
          buttons?.length > 0 && { marginBottom: 10 }
        ]
      },
      buttons.map((btn, i) => {
        return /* @__PURE__ */ React40.createElement(
          TouchableOpacity14,
          {
            key: i + "_",
            onPress: () => {
              if (this.props.onListItemClick) {
                this.props.onListItemClick(
                  this.props.payload.template_type,
                  btn
                );
              }
            },
            style: [
              styles24.buttons_container_1,
              {
                backgroundColor: this.props?.theme?.v3?.body?.buttons?.bg_color || "#a37645"
              }
            ]
          },
          /* @__PURE__ */ React40.createElement(
            Text21,
            {
              style: [
                styles24.btn_text,
                {
                  color: this.props?.theme?.v3?.body?.buttons?.color || "#ffffff",
                  fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
                },
                botStyles["small"]?.size
              ]
            },
            btn?.title
          )
        );
      })
    ));
  };
  renderElementsView = (list) => {
    if (!list || list.length === 0) {
      return /* @__PURE__ */ React40.createElement(React40.Fragment, null);
    }
    return /* @__PURE__ */ React40.createElement(
      View28,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [{ width }]
      },
      list?.map((item, index) => {
        return this.getSingleElementView(item, index, list.length);
      }),
      this.props.payload?.buttons && /* @__PURE__ */ React40.createElement(
        View28,
        {
          pointerEvents: this.isViewDisable() ? "none" : "auto",
          style: styles24.more_btn_container
        },
        this.props.payload?.buttons.map((btn) => {
          return /* @__PURE__ */ React40.createElement(
            TouchableOpacity14,
            {
              style: styles24.more_sub_con1,
              onPress: () => {
                if (this.props.onListItemClick) {
                  this.props.onListItemClick(
                    this.props.payload.template_type,
                    btn,
                    true
                  );
                }
              }
            },
            /* @__PURE__ */ React40.createElement(
              Text21,
              {
                style: [
                  styles24.more_text,
                  {
                    fontFamily: this.props.theme?.v3?.body?.font?.family,
                    color: Color_default.black
                  },
                  botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                ]
              },
              btn?.title
            )
          );
        })
      )
    );
  };
  render() {
    return this.props.payload ? /* @__PURE__ */ React40.createElement(View28, { style: styles24.main_container }, this.renderElementsView(this.props.payload?.elements)) : /* @__PURE__ */ React40.createElement(React40.Fragment, null);
  }
};
var styles24 = StyleSheet22.create({
  main_container: {
    backgroundColor: Color_default.transparent,
    alignItems: "center",
    justifyContent: "center"
  },
  more_text: {
    flex: 1,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.VIEW_MORE_TEXT_COLOR,
    // alignSelf: 'flex-start',
    alignSelf: "center",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  more_sub_con1: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "transparent",
    paddingBottom: 10
  },
  more_btn_container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start"
  },
  btn_text: {
    padding: 12,
    color: Color_default.white,
    fontWeight: "500"
  },
  buttons_container_1: {
    // backgroundColor: Color.blue,
    paddingLeft: 5,
    paddingRight: 5,
    marginBottom: 5,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    alignItems: "center"
  },
  buttons_container: {
    flexDirection: "column",
    // backgroundColor: 'green',
    justifyContent: "flex-end",
    marginTop: 10,
    marginEnd: 10,
    marginStart: 10
  },
  sub_container_1: {
    flexDirection: "column",
    marginStart: 10,
    flex: 1
  },
  sub_container: { flexDirection: "row", marginTop: 10 },
  image: {
    height: normalize(55),
    width: normalize(55),
    resizeMode: "stretch",
    borderRadius: 4,
    margin: 0
  },
  image_container: {
    backgroundColor: "transparent",
    minHeight: normalize(55),
    minWidth: normalize(55)
  },
  line: {
    backgroundColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    width: "100%",
    height: StyleSheet22.hairlineWidth
  },
  main_view_1: {
    paddingEnd: 5,
    paddingStart: 5,
    flexDirection: "column",
    marginBottom: 15,
    backgroundColor: Color_default.white,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  btn_views_1: {
    backgroundColor: "white",
    marginBottom: 2,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  displayTextStyle: {
    fontWeight: "500",
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontStyle: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    marginBottom: 5,
    marginEnd: 10
  },
  descTextStyle: {
    fontWeight: "400",
    fontSize: normalize(13),
    fontStyle: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    color: "#485260",
    marginBottom: 3,
    marginEnd: 10,
    opacity: 0.6
  }
});

// bot-sdk/templates/MiniTableTemplate.tsx
init_esm_shims();
import * as React41 from "react";
import { Dimensions as Dimensions9, Platform as Platform9, StyleSheet as StyleSheet23, Text as Text22, View as View29 } from "react-native";
init_Color();
init_helpers();
var windowWidth5 = Dimensions9.get("window").width;
var MiniTableTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      CarouselComponent: null,
      isCarouselLoading: false
    };
  }
  // Lazy loading method for carousel
  loadCarouselComponent = async () => {
    if (this.state.CarouselComponent || this.state.isCarouselLoading) {
      return this.state.CarouselComponent;
    }
    this.setState({ isCarouselLoading: true });
    try {
      const CarouselModule = await import("react-native-reanimated-carousel");
      const CarouselComponent = CarouselModule.default || CarouselModule;
      this.setState({
        CarouselComponent,
        isCarouselLoading: false
      });
      return CarouselComponent;
    } catch (error) {
      console.warn("Failed to load Carousel component:", error);
      this.setState({
        CarouselComponent: null,
        isCarouselLoading: false
      });
      return null;
    }
  };
  componentDidMount() {
    this.loadCarouselComponent();
  }
  renderVerticalTable = (payload) => {
    if (!payload) {
      return /* @__PURE__ */ React41.createElement(React41.Fragment, null);
    }
    return /* @__PURE__ */ React41.createElement(View29, { style: {} }, Array.isArray(payload.elements) ? payload.elements.map((item, index) => {
      return this.renderTablesViewMore(item, true, index);
    }) : null);
  };
  getTemplateWidth = () => {
    return windowWidth5 * 0.7;
  };
  renderHorizontalTable = (payload) => {
    if (!payload) {
      return /* @__PURE__ */ React41.createElement(React41.Fragment, null);
    }
    const { CarouselComponent, isCarouselLoading } = this.state;
    if (isCarouselLoading || !CarouselComponent) {
      return /* @__PURE__ */ React41.createElement(View29, { style: { padding: 20, alignItems: "center" } }, /* @__PURE__ */ React41.createElement(Text22, { style: { color: Color_default.text_color } }, "Loading table..."));
    }
    const height = this.getColumnCount(payload) * normalize(45);
    const width8 = this.getTemplateWidth();
    const viewportWidth = windowWidth5 * 0.8;
    return /* @__PURE__ */ React41.createElement(
      CarouselComponent,
      {
        vertical: false,
        loop: false,
        width: width8,
        height,
        data: Array.isArray(payload.elements) ? payload.elements : [],
        style: { width: viewportWidth },
        renderItem: ({ item, index }) => /* @__PURE__ */ React41.createElement(View29, { style: [styles25.shadowContainer] }, this.renderTablesViewMore(item, false, index))
      }
    );
  };
  renderMiniTableTemplate() {
    const payload = this.props.payload;
    if (!payload) {
      return /* @__PURE__ */ React41.createElement(React41.Fragment, null);
    }
    let type = payload?.layout;
    switch (type) {
      case "horizontal":
        return this.renderHorizontalTable(payload);
      default:
        return this.renderVerticalTable(payload);
    }
  }
  getColumnCount(payload) {
    let maxColCount = 0;
    for (let i = 0; i <= payload.elements?.length; i++) {
      if (!payload?.elements[i]?.additional) {
        continue;
      }
      if (payload.elements[i]?.additional?.length > maxColCount) {
        maxColCount = payload.elements[i].additional?.length + 1;
      }
    }
    maxColCount = maxColCount + 1;
    return maxColCount;
  }
  renderTablesViewMore = (element, isVertical, index) => {
    if (!element) {
      return null;
    }
    let flexArry = [];
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React41.createElement(View29, { key: index + "", style: [[styles25.mainContainer, styles25.main_con2]] }, /* @__PURE__ */ React41.createElement(View29, { style: [styles25.sub_con] }, /* @__PURE__ */ React41.createElement(View29, { style: [styles25.subContainer_more, { borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR }] }, /* @__PURE__ */ React41.createElement(
      View29,
      {
        style: [
          styles25.subContainer2_more,
          isVertical && {
            paddingTop: 10,
            paddingBottom: 10
          }
        ]
      },
      element?.primary?.map((coloum, i) => {
        flexArry[i] = coloum?.[0]?.length;
        return /* @__PURE__ */ React41.createElement(
          Text22,
          {
            key: i + " " + i,
            style: [
              styles25.titles,
              {
                flex: coloum?.[0]?.length,
                color: Color_default.black,
                paddingEnd: 5,
                paddingStart: 5
              },
              {
                fontFamily: this.props?.theme?.v3?.body?.font?.family
              },
              botStyles[isVertical ? "small" : "medium"]?.size,
              coloum?.[1] && {
                textAlign: coloum?.[1] || "center"
              }
            ]
          },
          coloum?.[0]
        );
      })
    ), /* @__PURE__ */ React41.createElement(View29, { style: [styles25.thick_line, { backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR }] }), /* @__PURE__ */ React41.createElement(View29, { style: styles25.view_more_main }, this.getTableRowViewsMore(element, flexArry, isVertical)))));
  };
  getTableRowViewsMore = (element, flexArry = [], isVertical) => {
    let elements = element?.additional;
    let views = [];
    if (!elements || elements?.length === 0) {
      return null;
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    for (let i = 0; i < elements?.length; i++) {
      let view = /* @__PURE__ */ React41.createElement(View29, { key: "key_" + i, style: [{ flexDirection: "column" }, { backgroundColor: i % 2 == 0 ? bubbleTheme.BUBBLE_LEFT_BG_COLOR || "#ffffff" : "#ffffff" }] }, /* @__PURE__ */ React41.createElement(
        View29,
        {
          style: {
            flexDirection: "row"
          }
        },
        Array.isArray(elements[i]) ? elements[i].map((value, index) => {
          return /* @__PURE__ */ React41.createElement(
            View29,
            {
              key: index + "_" + index + "_",
              style: [
                {
                  flex: flexArry[index],
                  paddingEnd: 5,
                  paddingLeft: 5
                },
                styles25.view_more_sub,
                isVertical && {
                  paddingTop: 10,
                  paddingBottom: 10
                }
              ]
            },
            /* @__PURE__ */ React41.createElement(
              Text22,
              {
                style: [
                  styles25.row_text,
                  {
                    color: Color_default.black,
                    // this.props.theme?.v3?.general?.colors?.primary_text,
                    fontFamily: this.props?.theme?.v3?.body?.font?.family
                  },
                  botStyles[isVertical ? "small" : "medium"]?.size,
                  element?.primary?.[index]?.[1] && {
                    textAlign: element?.primary?.[index]?.[1] || "center"
                    //'right',
                  }
                ]
              },
              value
            )
          );
        }) : null
      ), i !== elements?.length - 1 && /* @__PURE__ */ React41.createElement(View29, { style: [styles25.line, { backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR }] }));
      views[i] = view;
    }
    return views;
  };
  render() {
    return this.props.payload ? /* @__PURE__ */ React41.createElement(View29, { style: { width: windowWidth5 } }, this.props.payload?.text && /* @__PURE__ */ React41.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isLastMsz: !this.isViewDisable(),
        isFilterApply: true,
        theme: this.props.theme
      }
    ), this.renderMiniTableTemplate()) : /* @__PURE__ */ React41.createElement(React41.Fragment, null);
  }
};
var styles25 = StyleSheet23.create({
  shadowContainer: {
    //flex: 1,
    // justifyContent: 'center',
    marginRight: "2.5%",
    //paddingBottom: '10%',
    //borderRadius: 10,
    //backgroundColor: 'white', // Set the background color of the view
    // borderRadius: 10, // Optional: Set borderRadius for rounded corners
    // padding: 1, // Optional: Set padding for inner content
    ...Platform9.select({
      ios: {
        // shadowColor: '#000',
        // shadowOffset: {width: 0, height: 2},
        // shadowOpacity: 0.25,
        // shadowRadius: 3.84,
      },
      android: {
        //elevation: 5,
      }
    })
  },
  view_more_sub: {
    paddingTop: 15,
    paddingBottom: 15
  },
  view_more_main: {
    flexDirection: "column"
  },
  sub_con: {
    flexDirection: "row"
  },
  main_con2: {
    minHeight: 50,
    marginTop: 10,
    marginRight: 10
  },
  mainContainer: {
    flexDirection: "column"
  },
  subContainer_more: {
    flexDirection: "column",
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    flex: 1,
    //  width: windowWidth - normalize(0),
    overflow: "scroll",
    backgroundColor: Color_default.white
  },
  subContainer2_more: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 15,
    paddingBottom: 15
  },
  row_text: {
    textAlign: "left",
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontWeight: "regular",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  line: {
    width: "100%",
    height: 1,
    opacity: 0.5,
    backgroundColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  thick_line: {
    height: 1,
    opacity: 1,
    backgroundColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  titles: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    justifyContent: "center",
    textAlign: "left",
    fontWeight: "regular",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  }
});

// bot-sdk/templates/TableTemplate.tsx
init_esm_shims();
import * as React42 from "react";
import {
  Dimensions as Dimensions10,
  StyleSheet as StyleSheet24,
  Text as Text23,
  TouchableOpacity as TouchableOpacity15,
  View as View30
} from "react-native";
init_helpers();
init_Color();
import { ScrollView } from "react-native-gesture-handler";
var windowWidth6 = Dimensions10.get("window").width;
var SLICE = 2;
var TABLE_TYPES = {
  RESPONSIVE: "responsive",
  NORMAL: "normal"
};
var TableTemplate = class extends BaseView_default {
  static propTypes;
  downSVG;
  upSVG;
  flatListRef;
  constructor(props) {
    super(props);
    this.state = {
      payload: void 0
    };
  }
  componentDidMount() {
    this.updatePayloadValues();
  }
  componentDidUpdate(prevProps, prevState, snapshot) {
    if (prevProps.payload !== this.props.payload) {
      this.updatePayloadValues();
    }
  }
  updatePayloadValues() {
    let payload = this.props.payload;
    const sourceElements = Array.isArray(payload?.elements) ? payload.elements : [];
    const elements = sourceElements.slice(0, 3).map((element) => {
      const rowValues = Array.isArray(element?.Values) ? element.Values : [];
      let values = rowValues.map((value, i) => {
        return {
          value,
          title: payload?.columns?.[i]?.[0]
        };
      });
      return {
        ...element,
        isCollapse: false,
        Values: values
      };
    });
    this.setState({
      payload: {
        elements
      }
    });
  }
  renderTablesView = () => {
    const payload = this.state.payload;
    if (!payload) {
      return null;
    }
    let flexArry = [];
    return /* @__PURE__ */ React42.createElement(View30, { style: [styles26.mainContainer, { width: windowWidth6 * 0.8 }] }, /* @__PURE__ */ React42.createElement(View30, { style: styles26.subContainer }, this.getTableRowViews(payload?.elements, flexArry), !this.props.isFromViewMore && /* @__PURE__ */ React42.createElement(View30, null, /* @__PURE__ */ React42.createElement(View30, { style: styles26.line }), /* @__PURE__ */ React42.createElement(
      TouchableOpacity15,
      {
        onPress: () => {
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload?.template_type,
              this.props.payload,
              true,
              this.props.theme
            );
          }
        },
        style: styles26.show_more_con
      },
      /* @__PURE__ */ React42.createElement(
        Text23,
        {
          style: [
            styles26.row_text,
            { color: Color_default.blue },
            {
              color: Color_default.blue,
              fontFamily: this.props?.theme?.v3?.body?.font?.family
            },
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
          ]
        },
        "Show More"
      )
    ))));
  };
  getTableRowViews = (elements, flexArry = []) => {
    let views = [];
    if (!elements || elements.length === 0) {
      return null;
    }
    for (let i = 0; i < elements.length; i++) {
      let view = /* @__PURE__ */ React42.createElement(View30, { key: i + "__" + i, style: styles26.tr_con }, /* @__PURE__ */ React42.createElement(View30, { style: styles26.tr_con_2 }, (Array.isArray(elements[i]?.Values) ? elements[i].Values : []).slice(0, SLICE).map(
        (value, index) => {
          return /* @__PURE__ */ React42.createElement(
            TouchableOpacity15,
            {
              key: index + "",
              onPress: () => {
                this.toggleButton(i, !elements[i].isCollapse);
              },
              style: styles26.tb_row_con
            },
            elements[i].isCollapse && /* @__PURE__ */ React42.createElement(
              Text23,
              {
                style: [
                  styles26.item_title,
                  {
                    color: Color_default.text_color,
                    //this.props.theme?.v3?.general?.colors
                    // ?.primary_text,
                    fontFamily: this.props?.theme?.v3?.body?.font?.family,
                    opacity: 0.8
                  },
                  botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                ]
              },
              value.title
            ),
            /* @__PURE__ */ React42.createElement(
              Text23,
              {
                style: [
                  { flex: flexArry[index] },
                  styles26.row_text,
                  {
                    color: Color_default.text_color,
                    // this.props.theme?.v3?.general?.colors?.primary_text,
                    fontFamily: this.props?.theme?.v3?.body?.font?.family
                  },
                  botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
                ]
              },
              value.value
            )
          );
        }
      ), /* @__PURE__ */ React42.createElement(
        TouchableOpacity15,
        {
          style: styles26.icon_style,
          onPress: () => {
            this.toggleButton(i, !elements?.[i]?.isCollapse);
          }
        },
        /* @__PURE__ */ React42.createElement(
          SvgIcon,
          {
            name: elements?.[i]?.isCollapse ? "DownSolid" : "RightArrow",
            width: normalize(10),
            height: normalize(10)
          }
        )
      )), elements[i].isCollapse && this.renderTableItems1(elements[i]), i !== elements.length - 1 && /* @__PURE__ */ React42.createElement(View30, { style: styles26.line }));
      views[i] = view;
    }
    return views;
  };
  toggleButton = (index, isCollapse) => {
    let payload = this.state.payload;
    if (!Array.isArray(payload?.elements)) {
      return;
    }
    payload.elements = payload.elements.map((element, i) => {
      if (index === i) {
        return {
          ...element,
          isCollapse
        };
      }
      return {
        ...element,
        isCollapse: false
      };
    });
    this.setState({
      payload
    });
  };
  renderTableItems1 = (element) => {
    const renderedItems = [];
    const values = Array.isArray(element?.Values) ? element.Values : [];
    {
      for (let i = 1; i <= values.length / SLICE; i++) {
        renderedItems.push(
          this.renderTableItems(element, i * SLICE, i * SLICE + SLICE, i)
        );
      }
    }
    return renderedItems;
  };
  renderTableItems = (element, fromValue, toValue, i) => {
    return /* @__PURE__ */ React42.createElement(View30, { key: i + " " + i + "_", style: styles26.ti_con }, (Array.isArray(element?.Values) ? element.Values : []).slice(fromValue, toValue).map(
      (value, index) => {
        return /* @__PURE__ */ React42.createElement(View30, { key: index + "", style: { flex: 1 } }, /* @__PURE__ */ React42.createElement(
          Text23,
          {
            style: [
              styles26.item_title,
              {
                color: Color_default.text_color,
                // this.props.theme?.v3?.general?.colors?.primary_text,
                fontFamily: this.props?.theme?.v3?.body?.font?.family,
                opacity: 0.8
              },
              botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
            ]
          },
          value.title
        ), /* @__PURE__ */ React42.createElement(
          Text23,
          {
            style: [
              {},
              styles26.row_text,
              {
                color: Color_default.text_color,
                // this.props.theme?.v3?.general?.colors?.primary_text,
                fontFamily: this.props?.theme?.v3?.body?.font?.family
              },
              botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size
            ]
          },
          value.value
        ));
      }
    ), /* @__PURE__ */ React42.createElement(View30, { style: styles26.empty_view }));
  };
  renderTablesViewMore = () => {
    const payload = this.props.payload;
    if (!payload) {
      return null;
    }
    let flexArry = [];
    const btheme = getBubbleTheme(this.props?.theme);
    const Wrapper = this.props.isFromViewMore ? ScrollView : View30;
    return /* @__PURE__ */ React42.createElement(
      View30,
      {
        style: [
          [
            styles26.mainContainer,
            styles26.main_con2,
            { width: windowWidth6 * 0.8 }
          ]
        ]
      },
      /* @__PURE__ */ React42.createElement(
        Wrapper,
        {
          ref: (ref) => this.flatListRef = ref,
          style: [styles26.sub_con],
          nestedScrollEnabled: true,
          scrollEnabled: true,
          keyboardShouldPersistTaps: "handled",
          keyboardDismissMode: "none",
          contentInsetAdjustmentBehavior: "scrollableAxes",
          horizontal: true
        },
        /* @__PURE__ */ React42.createElement(View30, { style: [styles26.subContainer_more, { borderColor: btheme?.BUBBLE_LEFT_BG_COLOR }] }, /* @__PURE__ */ React42.createElement(View30, { style: [styles26.subContainer2_more] }, (Array.isArray(payload?.columns) ? payload.columns : []).map(
          (coloum, i) => {
            flexArry[i] = coloum?.[0]?.length;
            return /* @__PURE__ */ React42.createElement(
              Text23,
              {
                key: i + "",
                style: [
                  styles26.titles,
                  { flex: coloum?.[0]?.length, color: Color_default.black },
                  {
                    fontFamily: this.props?.theme?.v3?.body?.font?.family
                  },
                  botStyles.small?.size
                ]
              },
              coloum?.[0]
            );
          }
        )), /* @__PURE__ */ React42.createElement(View30, { style: [styles26.thick_line] }), /* @__PURE__ */ React42.createElement(View30, { style: styles26.view_more_main }, this.getTableRowViewsMore(payload?.elements, flexArry)))
      )
    );
  };
  getTableRowViewsMore = (elements, flexArry = []) => {
    let views = [];
    if (!elements || elements.length === 0) {
      return null;
    }
    const btheme = getBubbleTheme(this.props?.theme);
    for (let i = 0; i < elements.length; i++) {
      const isEvenRow = i % 2 === 0;
      let view = /* @__PURE__ */ React42.createElement(View30, { key: "_" + i + i, style: { flexDirection: "column" } }, /* @__PURE__ */ React42.createElement(
        View30,
        {
          style: {
            flexDirection: "row",
            backgroundColor: isEvenRow ? btheme?.BUBBLE_LEFT_BG_COLOR : "white"
          }
        },
        (Array.isArray(elements[i]?.Values) ? elements[i].Values : []).map((value, index) => {
          return /* @__PURE__ */ React42.createElement(
            View30,
            {
              key: index + "",
              style: [
                {
                  flex: flexArry[index]
                },
                styles26.view_more_sub
              ]
            },
            /* @__PURE__ */ React42.createElement(
              Text23,
              {
                style: [
                  {},
                  styles26.row_text,
                  { fontSize: 13 },
                  {
                    color: Color_default.text_color,
                    // color:
                    //   this.props.theme?.v3?.general?.colors?.primary_text,
                    fontFamily: this.props?.theme?.v3?.body?.font?.family
                  },
                  botStyles.small?.size
                ]
              },
              value
            )
          );
        })
      ), i !== elements.length - 1 && /* @__PURE__ */ React42.createElement(View30, { style: styles26.line }));
      views[i] = view;
    }
    return views;
  };
  renderTableTemplate = () => {
    const table_design = this.props.payload?.table_design;
    switch (table_design) {
      case TABLE_TYPES.RESPONSIVE:
        return this.renderTablesView();
      case TABLE_TYPES.NORMAL:
        return this.renderTablesViewMore();
      default:
        return this.renderTablesViewMore();
    }
  };
  render() {
    if (this.props.isFromViewMore) {
      return this.renderTablesViewMore();
    }
    return this.props.payload ? /* @__PURE__ */ React42.createElement(View30, null, this.props.payload?.text && /* @__PURE__ */ React42.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isLastMsz: !this.isViewDisable(),
        isFilterApply: true,
        theme: this.props.theme
      }
    ), /* @__PURE__ */ React42.createElement(View30, { style: styles26.mainContainer_2 }, this.renderTableTemplate())) : /* @__PURE__ */ React42.createElement(React42.Fragment, null);
  }
};
var styles26 = StyleSheet24.create({
  mainContainer_2: {
    alignSelf: "flex-start",
    justifyContent: "center",
    alignItems: "center"
  },
  view_more_sub: {
    marginEnd: 2,
    marginStart: 2,
    paddingTop: 7,
    paddingBottom: 7
  },
  view_more_main: {
    flexDirection: "column",
    backgroundColor: Color_default.white
  },
  sub_con: {
    backgroundColor: "transparent",
    flexDirection: "row"
  },
  main_con2: {
    backgroundColor: "transparent",
    minHeight: 50,
    marginTop: 10
  },
  tb_row_con: {
    flex: 1,
    padding: 10,
    justifyContent: "center"
  },
  empty_view: {
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    flex: 0.45
  },
  ti_con: {
    width: "100%",
    flexDirection: "row",
    paddingBottom: 5
  },
  tr_con_2: {
    flexDirection: "row",
    padding: 5,
    flex: 1
  },
  tr_con: { flexDirection: "column", flex: 1 },
  show_more_con: {
    backgroundColor: "transparent",
    margin: 3,
    justifyContent: "center",
    alignItems: "center",
    padding: 10
  },
  icon_style: {
    alignItems: "center",
    flex: 0.5,
    justifyContent: "center"
  },
  item_title: {
    textAlign: "center",
    fontSize: TEMPLATE_STYLE_VALUES.SUB_TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    fontWeight: "300",
    padding: 5,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    marginEnd: 5
  },
  mainContainer: {
    flexDirection: "column",
    backgroundColor: "transparent"
  },
  subContainer: {
    marginTop: 10,
    flexDirection: "column",
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    backgroundColor: Color_default.white,
    flex: 1
  },
  subContainer_more: {
    flexDirection: "column",
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    flex: 1,
    width: windowWidth6 - normalize(0),
    overflow: "scroll",
    backgroundColor: "transparent"
    //width: windowWidth - normalize(50),
  },
  subContainer2: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flex: 1
  },
  subContainer2_more: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
    paddingTop: 7,
    paddingBottom: 7
  },
  row_text: {
    textAlign: "center",
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontWeight: "500",
    //padding: 12,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  line: {
    width: "100%",
    height: StyleSheet24.hairlineWidth,
    opacity: 0.5,
    backgroundColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  thick_line: {
    height: 1,
    opacity: 1,
    backgroundColor: "transparent"
  },
  titles: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    justifyContent: "center",
    textAlign: "center",
    //padding: 10,
    fontWeight: "500",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  }
});

// bot-sdk/templates/charts/BarChartTemplate.tsx
init_esm_shims();
import * as React46 from "react";
import { View as View34, StyleSheet as StyleSheet28, Dimensions as Dimensions12, Text as Text25 } from "react-native";

// bot-sdk/charts/index.tsx
init_esm_shims();

// bot-sdk/charts/LineChart/index.tsx
init_esm_shims();
import React43 from "react";
import { View as View31, StyleSheet as StyleSheet25 } from "react-native";
import Svg7, { Path as Path7, Circle, Line, Text as SvgText } from "react-native-svg";

// bot-sdk/charts/common/utils.ts
init_esm_shims();
import { Dimensions as Dimensions11 } from "react-native";
var getWindowWidth = () => Dimensions11.get("window").width;
var convertTextStyleToSvg = (style = {}, baseX = 0, baseY = 0) => {
  const svgProps = {};
  svgProps.fontSize = style.fontSize || "8";
  if (style.fontFamily)
    svgProps.fontFamily = style.fontFamily;
  if (style.fontWeight)
    svgProps.fontWeight = style.fontWeight;
  if (style.fontStyle)
    svgProps.fontStyle = style.fontStyle;
  svgProps.fill = style.color || "#666";
  if (style.textAlign) {
    switch (style.textAlign) {
      case "left":
        svgProps.textAnchor = "start";
        break;
      case "center":
        svgProps.textAnchor = "middle";
        break;
      case "right":
        svgProps.textAnchor = "end";
        break;
      default:
        svgProps.textAnchor = style.textAlign;
    }
  }
  let dx = 0, dy = 0;
  if (style.marginLeft)
    dx += style.marginLeft;
  if (style.marginStart)
    dx += style.marginStart;
  if (style.marginTop)
    dy += style.marginTop;
  if (style.marginBottom)
    dy -= style.marginBottom;
  svgProps.x = baseX + dx;
  svgProps.y = baseY + dy;
  if (style.transform && Array.isArray(style.transform)) {
    const transforms = [];
    style.transform.forEach((t) => {
      if (t.rotate) {
        const rotation = typeof t.rotate === "string" ? parseFloat(t.rotate.replace("deg", "")) : t.rotate;
        transforms.push(`rotate(${rotation}, ${svgProps.x || baseX}, ${svgProps.y || baseY})`);
      }
      if (t.scale) {
        transforms.push(`scale(${t.scale})`);
      }
      if (t.translateX || t.translateY) {
        transforms.push(`translate(${t.translateX || 0}, ${t.translateY || 0})`);
      }
    });
    if (transforms.length > 0) {
      svgProps.transform = transforms.join(" ");
    }
  }
  return svgProps;
};
var generatePath = (points, smooth = true) => {
  if (points.length === 0)
    return "";
  if (!smooth) {
    return points.reduce((path2, point, index) => {
      return index === 0 ? `M${point.x},${point.y}` : `${path2}L${point.x},${point.y}`;
    }, "");
  }
  let path = `M${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prevPoint = points[i - 1];
    const currentPoint = points[i];
    const nextPoint = points[i + 1];
    if (nextPoint) {
      const cp1x = prevPoint.x + (currentPoint.x - prevPoint.x) / 3;
      const cp1y = prevPoint.y + (currentPoint.y - prevPoint.y) / 3;
      const cp2x = currentPoint.x - (nextPoint.x - prevPoint.x) / 3;
      const cp2y = currentPoint.y - (nextPoint.y - prevPoint.y) / 3;
      path += `C${cp1x},${cp1y} ${cp2x},${cp2y} ${currentPoint.x},${currentPoint.y}`;
    } else {
      path += `L${currentPoint.x},${currentPoint.y}`;
    }
  }
  return path;
};
var scaleValue = (value, min2, max2, outputMin, outputMax) => {
  if (max2 === min2)
    return outputMin;
  return outputMin + (value - min2) / (max2 - min2) * (outputMax - outputMin);
};
var getMaxValue = (data) => {
  return Math.max(...data.map((d) => d.value), 0);
};
var getMinValue = (data) => {
  return Math.min(...data.map((d) => d.value), 0);
};

// bot-sdk/charts/LineChart/index.tsx
var LineChart = ({
  width: width8 = getWindowWidth() - 120,
  height = 210,
  dataSet = [],
  thickness = 3,
  isAnimated = true,
  hideDataPoints = false,
  dataPointsRadius = 4,
  initialSpacing = 50,
  noOfSections = 4,
  xAxisLabelTexts = [],
  xAxisLabelTextStyle = {},
  yAxisTextStyle = {}
}) => {
  if (!dataSet || dataSet.length === 0) {
    return /* @__PURE__ */ React43.createElement(View31, { style: [styles27.container, { width: width8, height }] });
  }
  const chartWidth = width8 - initialSpacing * 2;
  const chartHeight = height - 80;
  const allValues = dataSet.flatMap((dataset) => dataset.data.map((point) => point.value));
  const maxValue = getMaxValue(allValues.map((v) => ({ value: v })));
  const minValue = getMinValue(allValues.map((v) => ({ value: v })));
  const maxDataLength = Math.max(...dataSet.map((dataset) => dataset.data.length));
  const stepX = chartWidth / (maxDataLength - 1 || 1);
  return /* @__PURE__ */ React43.createElement(View31, { style: [styles27.container, { width: width8, height }] }, /* @__PURE__ */ React43.createElement(Svg7, { width: width8, height }, Array.from({ length: noOfSections + 1 }, (_, i) => {
    const y = 40 + i * chartHeight / noOfSections;
    return /* @__PURE__ */ React43.createElement(
      Line,
      {
        key: `grid-${i}`,
        x1: initialSpacing,
        y1: y,
        x2: width8 - initialSpacing,
        y2: y,
        stroke: "#f0f0f0",
        strokeWidth: 1
      }
    );
  }), Array.from({ length: noOfSections + 1 }, (_, i) => {
    const y = 40 + i * chartHeight / noOfSections;
    const value = maxValue - i * (maxValue - minValue) / noOfSections;
    const textProps = convertTextStyleToSvg(yAxisTextStyle, initialSpacing - 5, y + 4);
    return /* @__PURE__ */ React43.createElement(
      SvgText,
      {
        key: `y-label-${i}`,
        ...textProps,
        textAnchor: textProps.textAnchor || "end"
      },
      Math.round(value)
    );
  }), dataSet.map((dataset, datasetIndex) => {
    const points = dataset.data.map((point, index) => ({
      x: initialSpacing + index * stepX,
      y: 40 + scaleValue(point.value, minValue, maxValue, chartHeight, 0)
    }));
    const pathData = generatePath(points, false);
    return /* @__PURE__ */ React43.createElement(React43.Fragment, { key: `dataset-${datasetIndex}` }, /* @__PURE__ */ React43.createElement(
      Path7,
      {
        d: pathData,
        stroke: dataset.color,
        strokeWidth: thickness,
        fill: "none",
        strokeLinecap: "butt",
        strokeLinejoin: "miter"
      }
    ), !hideDataPoints && points.map((point, pointIndex) => /* @__PURE__ */ React43.createElement(
      Circle,
      {
        key: `point-${datasetIndex}-${pointIndex}`,
        cx: point.x,
        cy: point.y,
        r: dataPointsRadius,
        fill: dataset.color,
        stroke: "white",
        strokeWidth: 2
      }
    )));
  }), xAxisLabelTexts.map((label, index) => {
    const x = initialSpacing + index * stepX + 25;
    const y = height - 25;
    const textProps = convertTextStyleToSvg(xAxisLabelTextStyle, x, y);
    return /* @__PURE__ */ React43.createElement(
      SvgText,
      {
        key: `x-label-${index}`,
        ...textProps,
        textAnchor: textProps.textAnchor || "middle"
      },
      label
    );
  })));
};
var styles27 = StyleSheet25.create({
  container: {
    backgroundColor: "white"
  }
});
var LineChart_default = LineChart;

// bot-sdk/charts/BarChart/index.tsx
init_esm_shims();
import React44 from "react";
import { View as View32, StyleSheet as StyleSheet26 } from "react-native";
import Svg8, { Rect as Rect3, Line as Line2, Text as SvgText2 } from "react-native-svg";
var BarChart = ({
  width: width8 = getWindowWidth() - 115,
  height = 220,
  data = [],
  stackData = null,
  barWidth = 50,
  horizontal = false,
  noOfSections = 4,
  initialSpacing = 10,
  yAxisThickness = 1,
  yAxisColor = "#ccc",
  xAxisLabelTextStyle = {},
  spacing = 30
}) => {
  if ((!data || data.length === 0) && (!stackData || stackData.length === 0)) {
    return /* @__PURE__ */ React44.createElement(View32, { style: [styles28.container, { width: width8, height }] });
  }
  const chartData = stackData || data;
  const maxValue = stackData ? Math.max(...stackData.map(
    (item) => item.stacks.reduce((sum, stack) => sum + stack.value, 0)
  )) : getMaxValue(data);
  const chartWidth = horizontal ? height - 60 : width8 - 60;
  const chartHeight = horizontal ? width8 - 80 : height - 60;
  const barSpacing = 5;
  const actualBarWidth = barWidth;
  if (horizontal) {
    return /* @__PURE__ */ React44.createElement(View32, { style: [styles28.container, { width: height, height: width8 }] }, /* @__PURE__ */ React44.createElement(Svg8, { width: height, height: width8 }, /* @__PURE__ */ React44.createElement(
      Line2,
      {
        x1: 40,
        y1: 20,
        x2: 40,
        y2: width8 - 40,
        stroke: yAxisColor,
        strokeWidth: yAxisThickness
      }
    ), Array.from({ length: noOfSections + 1 }, (_, i) => {
      const x = 40 + i * chartWidth / noOfSections;
      const value = i * maxValue / noOfSections;
      return /* @__PURE__ */ React44.createElement(React44.Fragment, { key: `grid-h-${i}` }, /* @__PURE__ */ React44.createElement(
        Line2,
        {
          x1: x,
          y1: 20,
          x2: x,
          y2: width8 - 40,
          stroke: "#f0f0f0",
          strokeWidth: 1
        }
      ), /* @__PURE__ */ React44.createElement(
        SvgText2,
        {
          x,
          y: width8 - 25,
          fontSize: "10",
          fill: "#666",
          textAnchor: "middle"
        },
        Math.round(value)
      ));
    }), chartData.map((item, index) => {
      const barY = 20 + index * (chartHeight / chartData.length);
      const barHeight = Math.min(actualBarWidth, chartHeight / chartData.length - 5);
      if (stackData) {
        let currentX = 40;
        return item.stacks.map((stack, stackIndex) => {
          const barLength = scaleValue(stack.value, 0, maxValue, 0, chartWidth);
          const rect = /* @__PURE__ */ React44.createElement(
            Rect3,
            {
              key: `bar-${index}-${stackIndex}`,
              x: currentX,
              y: barY,
              width: barLength,
              height: barHeight,
              fill: stack.color
            }
          );
          currentX += barLength;
          return rect;
        });
      } else {
        const barLength = scaleValue(item.value, 0, maxValue, 0, chartWidth);
        return /* @__PURE__ */ React44.createElement(
          Rect3,
          {
            key: `bar-${index}`,
            x: 40,
            y: barY,
            width: barLength,
            height: barHeight,
            fill: item.frontColor
          }
        );
      }
    }), chartData.map((item, index) => {
      const barY = 20 + index * (chartHeight / chartData.length) + actualBarWidth / 2;
      const textProps = convertTextStyleToSvg(xAxisLabelTextStyle, 30, barY + 4);
      return /* @__PURE__ */ React44.createElement(
        SvgText2,
        {
          key: `label-h-${index}`,
          ...textProps,
          textAnchor: textProps.textAnchor || "end"
        },
        item.label || ""
      );
    })));
  }
  return /* @__PURE__ */ React44.createElement(View32, { style: [styles28.container, { width: width8, height }] }, /* @__PURE__ */ React44.createElement(Svg8, { width: width8, height }, /* @__PURE__ */ React44.createElement(
    Line2,
    {
      x1: initialSpacing + 20,
      y1: 20,
      x2: initialSpacing + 20,
      y2: height - 40,
      stroke: yAxisColor,
      strokeWidth: yAxisThickness
    }
  ), Array.from({ length: noOfSections + 1 }, (_, i) => {
    const y = 20 + i * chartHeight / noOfSections;
    const value = maxValue - i * maxValue / noOfSections;
    return /* @__PURE__ */ React44.createElement(React44.Fragment, { key: `grid-v-${i}` }, /* @__PURE__ */ React44.createElement(
      Line2,
      {
        x1: initialSpacing + 20,
        y1: y,
        x2: width8 - 20,
        y2: y,
        stroke: "#f0f0f0",
        strokeWidth: 1
      }
    ), /* @__PURE__ */ React44.createElement(
      SvgText2,
      {
        x: 15,
        y: y + 4,
        fontSize: "10",
        fill: "#666",
        textAnchor: "end"
      },
      Math.round(value)
    ));
  }), chartData.map((item, index) => {
    const barX = initialSpacing + 20 + index * (actualBarWidth + barSpacing);
    const actualBarWidth2 = actualBarWidth;
    if (stackData) {
      let currentY = height - 40;
      return item.stacks.map((stack, stackIndex) => {
        const barHeight = scaleValue(stack.value, 0, maxValue, 0, chartHeight);
        currentY -= barHeight;
        return /* @__PURE__ */ React44.createElement(
          Rect3,
          {
            key: `bar-${index}-${stackIndex}`,
            x: barX + (chartWidth / chartData.length - actualBarWidth2) / 2,
            y: currentY,
            width: actualBarWidth2,
            height: barHeight,
            fill: stack.color
          }
        );
      });
    } else {
      const barHeight = scaleValue(item.value, 0, maxValue, 0, chartHeight);
      return /* @__PURE__ */ React44.createElement(
        Rect3,
        {
          key: `bar-${index}`,
          x: barX + (chartWidth / chartData.length - actualBarWidth2) / 2,
          y: height - 40 - barHeight,
          width: actualBarWidth2,
          height: barHeight,
          fill: item.frontColor
        }
      );
    }
  }), chartData.map((item, index) => {
    const barX = initialSpacing + 20 + index * (actualBarWidth + barSpacing) + actualBarWidth / 2;
    const textProps = convertTextStyleToSvg(xAxisLabelTextStyle, barX, height - 20);
    return /* @__PURE__ */ React44.createElement(
      SvgText2,
      {
        key: `label-v-${index}`,
        ...textProps,
        textAnchor: textProps.textAnchor || "middle"
      },
      item.label || ""
    );
  })));
};
var styles28 = StyleSheet26.create({
  container: {
    backgroundColor: "white"
  }
});
var BarChart_default = BarChart;

// bot-sdk/charts/PieChart/index.tsx
init_esm_shims();
import React45 from "react";
import { View as View33, StyleSheet as StyleSheet27 } from "react-native";
import Svg9, { Path as Path8, Circle as Circle2, Text as SvgText3 } from "react-native-svg";
var PieChart = ({
  data = [],
  radius = 145,
  innerCircleColor = "white",
  innerRadius = 60,
  showText = false,
  donut = false,
  textColor = "white",
  textSize = 12,
  strokeWidth = 2,
  strokeColor = "#fff",
  animationDuration = 500
}) => {
  if (!data || data.length === 0) {
    return /* @__PURE__ */ React45.createElement(View33, { style: [styles29.container, { width: radius * 2, height: radius * 2 }] });
  }
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const centerX = radius;
  const centerY = radius;
  let currentAngle = -Math.PI / 2;
  const createArcPath = (startAngle, endAngle, outerRadius, innerRadius2 = 0) => {
    const x1 = centerX + outerRadius * Math.cos(startAngle);
    const y1 = centerY + outerRadius * Math.sin(startAngle);
    const x2 = centerX + outerRadius * Math.cos(endAngle);
    const y2 = centerY + outerRadius * Math.sin(endAngle);
    const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;
    if (innerRadius2 > 0) {
      const x3 = centerX + innerRadius2 * Math.cos(endAngle);
      const y3 = centerY + innerRadius2 * Math.sin(endAngle);
      const x4 = centerX + innerRadius2 * Math.cos(startAngle);
      const y4 = centerY + innerRadius2 * Math.sin(startAngle);
      return `M ${x1} ${y1} A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius2} ${innerRadius2} 0 ${largeArcFlag} 0 ${x4} ${y4} Z`;
    } else {
      return `M ${centerX} ${centerY} L ${x1} ${y1} A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
    }
  };
  const getTextPosition = (startAngle, endAngle, radius2) => {
    const midAngle = (startAngle + endAngle) / 2;
    const textRadius = donut ? (radius2 + innerRadius) / 2 : radius2 * 0.7;
    return {
      x: centerX + textRadius * Math.cos(midAngle),
      y: centerY + textRadius * Math.sin(midAngle)
    };
  };
  return /* @__PURE__ */ React45.createElement(View33, { style: [styles29.container, { width: radius * 2, height: radius * 2 }] }, /* @__PURE__ */ React45.createElement(Svg9, { width: radius * 2, height: radius * 2 }, data.map((item, index) => {
    const angle = item.value / total * 2 * Math.PI;
    const endAngle = currentAngle + angle;
    const arcPath = createArcPath(
      currentAngle,
      endAngle,
      radius - strokeWidth / 2,
      donut ? innerRadius : 0
    );
    const textPos = getTextPosition(currentAngle, endAngle, radius);
    const slice = /* @__PURE__ */ React45.createElement(React45.Fragment, { key: `slice-${index}` }, /* @__PURE__ */ React45.createElement(
      Path8,
      {
        d: arcPath,
        fill: item.color,
        stroke: strokeColor,
        strokeWidth
      }
    ), showText && item.text && /* @__PURE__ */ React45.createElement(
      SvgText3,
      {
        x: textPos.x,
        y: textPos.y,
        fontSize: textSize,
        fill: textColor,
        textAnchor: "middle",
        alignmentBaseline: "middle"
      },
      item.text
    ));
    currentAngle = endAngle;
    return slice;
  }), donut && /* @__PURE__ */ React45.createElement(
    Circle2,
    {
      cx: centerX,
      cy: centerY,
      r: innerRadius,
      fill: innerCircleColor
    }
  )));
};
var styles29 = StyleSheet27.create({
  container: {
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center"
  }
});
var PieChart_default = PieChart;

// bot-sdk/charts/common/types.ts
init_esm_shims();

// bot-sdk/templates/charts/BarChartTemplate.tsx
var windowWidth7 = Dimensions12.get("window").width;
var MATERIAL_COLORS = [
  "#5BC8C4",
  "#4A9AF2",
  "#e74c3c",
  "#3498db"
];
var BarChartTemplate = class extends BaseView_default {
  renderBarChartView = (payload) => {
    let elementSize = Math.max(...payload?.elements?.map((element) => element.values.length) || [0]);
    let dataSet = payload?.elements?.flatMap((element, index) => {
      return element.values.map((value, i) => ({
        value,
        label: index === 0 ? payload?.X_axis[i] || "" : "",
        // Only assign labels to the first dataset
        frontColor: MATERIAL_COLORS[index],
        // Using different colors for each dataset based on index
        spacing: 5,
        legend: element.title
      }));
    });
    const vertical = payload?.direction;
    const groupedData = dataSet.slice(0, elementSize).flatMap((item, index) => [
      { ...item, spacing: 3 },
      // Person 1
      { ...dataSet.slice(elementSize, dataSet.length)[index], spacing: 10 }
      // Person 2
    ]);
    return /* @__PURE__ */ React46.createElement(View34, { style: [styles30.container, { height: vertical !== "vertical" ? 380 : 280 }] }, /* @__PURE__ */ React46.createElement(View34, { style: styles30.legendContainer }, payload?.elements?.map((item, index) => /* @__PURE__ */ React46.createElement(View34, { key: index, style: styles30.legendItem }, /* @__PURE__ */ React46.createElement(View34, { style: [styles30.legendColor, { backgroundColor: MATERIAL_COLORS[index] }] }), /* @__PURE__ */ React46.createElement(Text25, { style: styles30.legendText }, item.title)))), /* @__PURE__ */ React46.createElement(
      BarChart_default,
      {
        width: vertical !== "vertical" ? windowWidth7 - 50 : windowWidth7 - 85,
        height: vertical !== "vertical" ? 260 : 220,
        barWidth: 27,
        data: groupedData,
        horizontal: vertical !== "vertical",
        noOfSections: 4,
        initialSpacing: 10,
        yAxisThickness: 1,
        yAxisColor: "#ccc",
        xAxisLabelTextStyle: { marginStart: vertical !== "vertical" ? 32 : 23, fontSize: 8, transform: [{ rotate: vertical !== "vertical" ? "315deg" : "0deg" }] }
      }
    ));
  };
  render() {
    if (!this.props.payload) {
      return /* @__PURE__ */ React46.createElement(React46.Fragment, null);
    }
    return /* @__PURE__ */ React46.createElement(View34, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.props.payload?.text && /* @__PURE__ */ React46.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), /* @__PURE__ */ React46.createElement(View34, { style: styles30.main_container }, this.renderBarChartView(this.props.payload)));
  }
};
var styles30 = StyleSheet28.create({
  main_container: {
    marginTop: 10
  },
  container: {
    paddingTop: 5,
    marginBottom: 5,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    width: windowWidth7 - 55
  },
  legendContainer: {
    flexDirection: "row",
    marginStart: 10,
    justifyContent: "center"
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15
  },
  legendColor: {
    width: 10,
    height: 10,
    marginRight: 5
  },
  legendText: {
    fontSize: 14,
    color: "#333"
  },
  chart: {
    flex: 1
  }
});

// bot-sdk/templates/charts/LineChartTemplate.tsx
init_esm_shims();
import * as React47 from "react";
import { View as View35, StyleSheet as StyleSheet29, processColor, Dimensions as Dimensions13, Text as Text26 } from "react-native";
init_helpers();
var windowWidth8 = Dimensions13.get("window").width;
var MATERIAL_COLORS2 = [
  "#5BC8C4",
  "#4A9AF2",
  "#e74c3c",
  "#3498db"
];
var colors = [
  processColor("#78C6C3"),
  processColor("#5F98EB"),
  processColor("#9BC96D"),
  processColor(generateColor()),
  processColor(generateColor()),
  processColor(generateColor()),
  processColor(generateColor()),
  processColor(generateColor()),
  processColor(generateColor()),
  processColor(generateColor())
];
var LineChartTemplate = class extends BaseView_default {
  renderLineChart = (payload) => {
    let dataSet = payload?.elements?.map((element, index) => {
      return {
        data: element.values.map((value) => ({
          value,
          dataPointText: `${value}`
        })),
        label: element?.title,
        color: MATERIAL_COLORS2[index % 4]
      };
    });
    const getXAxisLabels = (payload2) => {
      return payload2?.X_axis?.map((element) => String(element)) ?? [];
    };
    let marker = {
      enabled: true,
      digits: 4,
      backgroundTint: processColor("teal"),
      markerColor: processColor("#F0C0FF8C"),
      textColor: processColor("black")
    };
    let xAxis = {
      valueFormatter: payload.X_axis,
      granularityEnabled: true,
      granularity: 1,
      axisMaximum: payload?.X_axis?.length || 1,
      axisMinimum: 0,
      //centerAxisLabels: true,
      position: "BOTTOM",
      labelRotationAngle: 30,
      //drawLimitLinesBehindData: false,
      textSize: 8,
      drawGridLines: false,
      avoidFirstLastClipping: true,
      enabled: true,
      drawLabels: true,
      drawAxisLine: true
    };
    let yAxis = {
      left: {
        spaceTop: 0,
        drawGridLines: false
      },
      right: {
        spaceTop: 0,
        drawGridLines: false,
        enabled: false
      }
    };
    const xAxisLabels = getXAxisLabels(payload);
    return /* @__PURE__ */ React47.createElement(View35, { style: [styles31.container] }, /* @__PURE__ */ React47.createElement(
      LineChart_default,
      {
        width: windowWidth8 - 120,
        dataSet,
        thickness: 3,
        areaChart1: true,
        stepValue: 15,
        adjustToWidth: true,
        isAnimated: true,
        hideDataPoints: false,
        dataPointsRadius: 4,
        initialSpacing: 25,
        yAxisTextStyle: { color: "#000", fontSize: 12, fontWeight: "bold" },
        noOfSections: 4,
        xAxisLabelTexts: xAxisLabels,
        xAxisLabelTextStyle: { marginTop: 10, marginLeft: -27, color: "#000", fontSize: 7, fontWeight: "bold", transform: [{ rotate: "315deg" }] }
      }
    ), /* @__PURE__ */ React47.createElement(View35, { style: styles31.legendContainer }, dataSet.map((item, index) => /* @__PURE__ */ React47.createElement(View35, { key: index, style: styles31.legendItem }, /* @__PURE__ */ React47.createElement(View35, { style: [styles31.legendColor, { backgroundColor: item.color }] }), /* @__PURE__ */ React47.createElement(Text26, { style: styles31.legendText }, item.label)))));
  };
  render() {
    return this.props.payload ? /* @__PURE__ */ React47.createElement(View35, { style: {} }, this.props.payload?.text && /* @__PURE__ */ React47.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), this.renderLineChart(this.props.payload)) : null;
  }
};
var styles31 = StyleSheet29.create({
  container: {
    marginTop: 15,
    padding: 5,
    height: 280,
    marginBottom: 5,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    width: windowWidth8 - 60
  },
  legendContainer: {
    marginTop: 20,
    width: "80%",
    flexDirection: "row"
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginStart: 10
  },
  legendColor: {
    width: 20,
    height: 3,
    borderRadius: 0,
    marginRight: 4
  },
  legendText: {
    fontSize: 10,
    color: "#333"
  },
  chart: {
    flex: 1
  }
});

// bot-sdk/templates/charts/PieChartView.tsx
init_esm_shims();
import * as React48 from "react";
import { View as View36, StyleSheet as StyleSheet30, processColor as processColor2, Dimensions as Dimensions14, Text as Text27 } from "react-native";
init_helpers();
var windowWidth9 = Dimensions14.get("window").width;
var PIE_TYPE_DONUT = "donut";
var MATERIAL_COLORS3 = [
  "#5BC8C4",
  "#4A9AF2",
  "#8ECB60",
  "#BDA100",
  "#E36CA2",
  "#591880",
  "#3AB961",
  "#654BAF",
  "#E36CA2",
  "#1B3880",
  "#9D1850",
  "#DB9400",
  "#008930"
];
var colors2 = [
  processColor2("#78C6C3"),
  processColor2("#5F98EB"),
  processColor2("#9BC96D"),
  processColor2(generateColor()),
  processColor2(generateColor()),
  processColor2(generateColor()),
  processColor2(generateColor()),
  processColor2(generateColor()),
  processColor2(generateColor()),
  processColor2(generateColor())
];
var PieChartTemplate = class extends BaseView_default {
  getExtraConfig = (payload) => {
    if (!payload) {
      return {};
    }
    return payload.pie_type === PIE_TYPE_DONUT ? {
      xValuePosition: "OUTSIDE_SLICE",
      yValuePosition: "OUTSIDE_SLICE",
      drawValues: true,
      valueTextColor: processColor2("black"),
      valueLinePart2Length: 0.2
    } : {
      valueLinePart2Length: 0,
      valueLineWidth: 0,
      valueLineColor: processColor2("white"),
      drawValues: true,
      valueTextColor: processColor2("white")
    };
  };
  renderPieChartView = (payload) => {
    let extraConfig = this.getExtraConfig(payload);
    const isDonut = payload.pie_type === PIE_TYPE_DONUT;
    let dataSet = payload?.elements?.map((element, i) => {
      return {
        value: parseFloat(element?.value),
        color: MATERIAL_COLORS3[i],
        text: element?.displayValue,
        displayText: element?.title
      };
    });
    let highlights = [];
    let description = {
      text: "",
      textSize: 15,
      textColor: processColor2("darkgray")
    };
    let holeRadius = 0;
    let transparentCircleRadius = 0;
    let pieType = payload.pie_type;
    if (pieType && pieType === PIE_TYPE_DONUT) {
      holeRadius = 55;
      transparentCircleRadius = 60;
    }
    let marker = {
      enabled: true,
      digits: 3,
      backgroundTint: processColor2("teal"),
      markerColor: processColor2("#F0C0FF8C"),
      textColor: processColor2("black")
    };
    let styledCenterText = {
      text: "",
      color: processColor2(generateColor()),
      fontFamily: "HelveticaNeue-Medium",
      size: normalize(12)
    };
    return /* @__PURE__ */ React48.createElement(
      View36,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [
          styles32.container,
          {
            width: windowWidth9 / 4 * 3
            //normalize(280), //
          }
        ]
      },
      /* @__PURE__ */ React48.createElement(
        PieChart_default,
        {
          data: dataSet,
          radius: normalize(140),
          innerCircleColor: "white",
          innerRadius: 60,
          showText: true,
          donut: isDonut,
          textColor: "white",
          textSize: 12,
          strokeWidth: 2,
          strokeColor: "#fff",
          animationDuration: 500
        }
      ),
      /* @__PURE__ */ React48.createElement(View36, { style: styles32.legendContainer }, dataSet.map((item, index) => /* @__PURE__ */ React48.createElement(View36, { key: index, style: styles32.legendItem }, /* @__PURE__ */ React48.createElement(View36, { style: [styles32.legendColor, { backgroundColor: item.color }] }), /* @__PURE__ */ React48.createElement(Text27, { style: styles32.legendText }, item.displayText, " ", item.value))))
    );
  };
  render() {
    return this.props.payload ? /* @__PURE__ */ React48.createElement(View36, null, /* @__PURE__ */ React48.createElement(View36, { style: styles32.sub_container }, this.props.payload?.text && /* @__PURE__ */ React48.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim?.(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    )), /* @__PURE__ */ React48.createElement(View36, { style: [styles32.chart_view] }, this.renderPieChartView(this.props.payload))) : /* @__PURE__ */ React48.createElement(React48.Fragment, null);
  }
};
var styles32 = StyleSheet30.create({
  chart_view: {
    padding: 10,
    backgroundColor: "white",
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    alignItems: "center"
  },
  legendContainer: {
    marginTop: normalize(10),
    width: "80%",
    flexDirection: "row"
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    marginStart: 10
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 4
  },
  legendText: {
    fontSize: 10,
    color: "#333"
  },
  text: {
    flexWrap: "wrap",
    color: "#485260",
    fontSize: normalize(16),
    margin: 5,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  sub_container: {
    marginBottom: 0,
    marginTop: 2
  },
  centerLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333"
  },
  container: {
    //flex: 1,
    // backgroundColor: 'red',
    // width: '100%',
    height: normalize(300),
    marginBottom: 5
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  chart: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});

// bot-sdk/templates/charts/StackBarChartTemplate.tsx
init_esm_shims();
import * as React49 from "react";
import { View as View37, StyleSheet as StyleSheet31, Dimensions as Dimensions15 } from "react-native";
init_Color();
var windowWidth10 = Dimensions15.get("window").width;
var MATERIAL_COLORS4 = [
  "#4A9AF2",
  "#5BC8C4",
  "#e74c3c",
  "#3498db"
];
var StackBarChartTemplate = class extends BaseView_default {
  renderBarChartView = (payload) => {
    const convertToStackedFormat = (payload2) => {
      const { X_axis, elements } = payload2;
      return X_axis.map((label, index) => ({
        label,
        stacks: elements.map((element, i) => ({
          value: element.values[index] || 0,
          // Taking value for this X-axis
          color: MATERIAL_COLORS4[i % MATERIAL_COLORS4.length]
        }))
      }));
    };
    const formattedDataSet = convertToStackedFormat(payload);
    return /* @__PURE__ */ React49.createElement(View37, null, /* @__PURE__ */ React49.createElement(
      BarChart_default,
      {
        width: windowWidth10 - 50,
        height: 220,
        barWidth: 50,
        stackData: formattedDataSet,
        noOfSections: 4,
        spacing: 30,
        initialSpacing: 30,
        yAxisThickness: 1,
        yAxisColor: "#ccc",
        xAxisLabelTextStyle: { marginStart: 0, fontSize: 8, transform: [{ rotate: "330deg" }] }
      }
    ));
  };
  render() {
    if (!this.props.payload) {
      return /* @__PURE__ */ React49.createElement(React49.Fragment, null);
    }
    return /* @__PURE__ */ React49.createElement(View37, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.props.payload?.text && /* @__PURE__ */ React49.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), /* @__PURE__ */ React49.createElement(View37, { style: styles33.main_container }, this.renderBarChartView(this.props.payload)));
  }
};
var styles33 = StyleSheet31.create({
  main_container: {
    marginTop: 10
  },
  container: {
    backgroundColor: Color_default.white,
    padding: 2
  },
  chart: {
    flex: 1
  }
});

// bot-sdk/templates/Button.tsx
init_esm_shims();
import * as React50 from "react";
import {
  FlatList as FlatList3,
  Text as Text28,
  TouchableOpacity as TouchableOpacity16,
  View as View38,
  StyleSheet as StyleSheet32
} from "react-native";
init_Color();
var Button2 = class extends BaseView_default {
  static contextType = ThemeContext;
  static propTypes;
  constructor(props) {
    super(props);
    const initialDisabled = /* @__PURE__ */ new Set();
    const buttons = props?.payload?.buttons || [];
    buttons.forEach((btn, idx) => {
      if (btn?.disabled || btn?.isDownloaded) {
        initialDisabled.add(idx);
      }
    });
    this.state = {
      disabledIndices: initialDisabled,
      clickedIndices: /* @__PURE__ */ new Set()
    };
  }
  // shouldComponentUpdate(nextProps: ButtonProps) {
  //   return (
  //     !!this.props.payload &&
  //     !!nextProps.payload &&
  //     this.props.payload !== nextProps.payload
  //   );
  // }
  getSingleButtonsViewForFlatList = (item, payload) => {
    return this.getSingleButtonView(
      item.item,
      item.index,
      item?.btheme,
      item?.bbtheme,
      payload
    );
  };
  getSingleButtonView = (item, index = 0, btheme, bbtheme, payload) => {
    const isPermanentlyDisabled = item?.disabled === true || item?.isDownloaded === true || this.state.disabledIndices?.has(index);
    const isCurrentlyClicked = this.state.clickedIndices?.has(index);
    const isButtonDisabled = isPermanentlyDisabled || isCurrentlyClicked;
    const bodyBtn = this.props?.theme?.v3?.body?.buttons || this.props?.theme?.v3?.body?.button;
    const bodyBtnBg = bodyBtn?.bg_color || bodyBtn?.bgColor || btheme.ACTIVE_BG_COLOR;
    const bodyBtnColor = bodyBtn?.color || bodyBtn?.textColor || btheme.ACTIVE_TXT_COLOR;
    const isBackgroundInverted = payload.variation === "backgroundInverted";
    const isTextInverted = payload.variation === "textInverted";
    let btnBgColor = bodyBtnBg || "#1B365D";
    let btnBorderColor = bodyBtnBg || "#1B365D";
    let btnTextColor = bodyBtnColor || "#FFFFFF";
    if (isTextInverted) {
      btnBgColor = Color_default.white;
      btnBorderColor = bodyBtnBg || "#1B365D";
      btnTextColor = bodyBtnBg || "#1B365D";
    } else if (isBackgroundInverted) {
      btnBgColor = bodyBtnBg || bbtheme.BUBBLE_RIGHT_BG_COLOR;
      btnBorderColor = bodyBtnBg || bbtheme.BUBBLE_RIGHT_BG_COLOR;
      btnTextColor = bodyBtnColor || bbtheme.BUBBLE_RIGHT_TEXT_COLOR;
    }
    if (isButtonDisabled) {
      btnBgColor = "#DDDDDD";
      btnBorderColor = "#DDDDDD";
      btnTextColor = "#7D7D7D";
    }
    return /* @__PURE__ */ React50.createElement(View38, { key: index + "", style: styles34.item_container }, /* @__PURE__ */ React50.createElement(
      TouchableOpacity16,
      {
        key: index,
        disabled: isButtonDisabled,
        activeOpacity: 0.7,
        style: [
          styles34.btn_view,
          {
            width: payload.fullWidth ? getWindowWidth() * 0.75 : void 0,
            backgroundColor: btnBgColor,
            borderColor: btnBorderColor,
            borderWidth: isTextInverted || isButtonDisabled ? 1 : 0
          }
        ],
        onPress: () => {
          if (isButtonDisabled) {
            return;
          }
          this.setState((prevState) => {
            const nextClicked = new Set(prevState.clickedIndices);
            nextClicked.add(index);
            const nextDisabled = new Set(prevState.disabledIndices);
            nextDisabled.add(index);
            if (item) {
              item.disabled = true;
            }
            return {
              clickedIndices: nextClicked,
              disabledIndices: nextDisabled
            };
          });
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload.template_type,
              item
            );
          }
        }
      },
      /* @__PURE__ */ React50.createElement(
        Text28,
        {
          style: [
            styles34.item_text,
            {
              color: btnTextColor,
              fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
            },
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"].size
          ]
        },
        item.title
      )
    ));
  };
  renderHorizontalButton = ({ item, index }) => {
    const btheme = getButtonTheme(this.props?.theme);
    const bbtheme = getBubbleTheme(this.props?.theme);
    return this.getSingleButtonView(item, index, btheme, bbtheme, this.props.payload);
  };
  renderButtonsView = (payload) => {
    let list = payload.buttons;
    if (!list || list.length === 0) {
      return /* @__PURE__ */ React50.createElement(React50.Fragment, null);
    }
    const btheme = getButtonTheme(this.props?.theme);
    const bbtheme = getBubbleTheme(this.props?.theme);
    if (!payload.stackedButtons && !payload.fullWidth) {
      return /* @__PURE__ */ React50.createElement(
        FlatList3,
        {
          pointerEvents: this.isViewDisable() ? "none" : "auto",
          horizontal: true,
          inverted: false,
          contentOffset: { x: 0, y: 0 },
          data: list,
          renderItem: this.renderHorizontalButton,
          keyExtractor: (_item, index) => `button-${index}`,
          showsHorizontalScrollIndicator: false,
          nestedScrollEnabled: true,
          keyboardShouldPersistTaps: "always",
          removeClippedSubviews: false,
          style: styles34.horizontal_button_list,
          contentContainerStyle: styles34.horizontal_button_content
        }
      );
    }
    return /* @__PURE__ */ React50.createElement(
      View38,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: { flexDirection: payload.stackedButtons || payload.fullWidth ? "column" : "row" }
      },
      list.map((item, index) => {
        return this.getSingleButtonsViewForFlatList({
          item,
          index,
          btheme,
          bbtheme
        }, payload);
      })
    );
  };
  render() {
    return /* @__PURE__ */ React50.createElement(View38, null, this.props.payload && /* @__PURE__ */ React50.createElement(View38, null, this.props.payload?.text && /* @__PURE__ */ React50.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), this.renderButtonsView(this.props.payload)));
  }
};
var styles34 = StyleSheet32.create({
  item_container: {
    flexWrap: "wrap",
    flexShrink: 0,
    marginBottom: 5,
    marginRight: 10,
    marginTop: 5
  },
  mainContainer: {
    backgroundColor: Color_default.white,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    minWidth: TEMPLATE_STYLE_VALUES.MIN_WIDTH,
    marginRight: TEMPLATE_STYLE_VALUES.TEMPLATE_RIGHT_MARGIN,
    marginLeft: TEMPLATE_STYLE_VALUES.TEMPLATE_LEFT_MARGIN
  },
  text: {
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    marginStart: 10,
    marginEnd: 10,
    marginTop: 10,
    marginBottom: 10,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  bottom_btns: { flexDirection: "row", marginTop: 0 },
  horizontal_button_list: {
    alignSelf: "stretch",
    flexGrow: 0
  },
  horizontal_button_content: {
    alignItems: "flex-start",
    paddingRight: 10
  },
  btn_view: {
    flexDirection: "column",
    alignItems: "center",
    borderRadius: 5,
    padding: 10,
    fontWeight: "bold"
  },
  item_text: {
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    alignSelf: "center",
    color: Color_default.blue,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "normal"
    //marginTop: 10,
  },
  main_view_1: {
    padding: 5
  },
  btn_views_1: {
    flexDirection: "column"
  }
});

// bot-sdk/templates/MessageText.tsx
init_esm_shims();
import * as React51 from "react";
import {
  StyleSheet as StyleSheet33,
  View as View39
} from "react-native";
import ParsedText2 from "react-native-parsed-text";
init_Color();
init_helpers();
var textStyle = {
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "400",
  lineHeight: 20,
  marginTop: 0,
  marginBottom: 0,
  marginLeft: 0,
  marginRight: 0
};
var styles35 = {
  left: StyleSheet33.create({
    container: {
      marginRight: 30,
      minHeight: 20,
      justifyContent: "center",
      paddingVertical: 12,
      paddingHorizontal: 16
    },
    text: {
      color: Color_default.black,
      ...textStyle
    },
    link: {
      color: "#002259",
      textDecorationLine: "underline"
    }
  }),
  center: StyleSheet33.create({
    container: {
      paddingVertical: 12,
      paddingHorizontal: 16
    },
    text: {
      color: Color_default.white,
      ...textStyle
    },
    link: {
      color: "#002259",
      textDecorationLine: "underline"
    }
  }),
  right: StyleSheet33.create({
    container: {
      //backgroundColor: Color.defaultBlue,
      marginLeft: 30,
      minHeight: 20,
      minWidth: 40,
      justifyContent: "center",
      paddingVertical: 12,
      paddingHorizontal: 16
    },
    text: {
      color: Color_default.white,
      ...textStyle
    },
    link: {
      color: "#002259",
      textDecorationLine: "underline"
    }
  })
};
var MessageText = class extends BaseView_default {
  //private actionSheet?: any;
  static contextType = ThemeContext;
  static propTypes;
  constructor(props) {
    super(props);
  }
  static defaultProps;
  onUrlPress = (url) => {
    if (!url || typeof url !== "string") {
      return;
    }
    handleExternalLinkPress(url, { source: "message_text" });
  };
  onPhonePress = (_phone) => {
  };
  onEmailPress = async (email) => {
    try {
      const communications = await this.loadCommunications();
      if (communications) {
        communications.email([email], null, null, null, null);
      } else {
        FallbackCommunicationsAPI.email([email], null, null, null, null);
      }
    } catch (error) {
      console.warn("Failed to load communications, using fallback:", error);
      FallbackCommunicationsAPI.email([email], null, null, null, null);
    }
  };
  async loadCommunications() {
    try {
      const CommunicationsModule = await import("react-native-communications");
      return CommunicationsModule.default || CommunicationsModule;
    } catch (error) {
      console.warn("react-native-communications not available:", error);
      return null;
    }
  }
  parseTextWithIcons = (text) => {
    if (!text || typeof text !== "string") {
      return text;
    }
    return sanitizeHtmlToPlainText(text);
  };
  render() {
    const theme = this.props?.theme || this.context;
    const bodyBtn = theme?.v3?.body?.buttons || theme?.v3?.body?.button;
    const buttonTheme = getButtonTheme(theme);
    const brandingBtnBg = buttonTheme?.ACTIVE_BG_COLOR || "#002259";
    const brandingBtnText = buttonTheme?.ACTIVE_TXT_COLOR || "#FFFFFF";
    const brandingBtnBorder = bodyBtn?.border_color || bodyBtn?.borderColor || brandingBtnBg;
    const linkStyle = [
      styles35[this.props.position]?.link,
      {
        color: brandingBtnBorder,
        textDecorationLine: "underline"
      },
      this.props.linkStyle && this.props.linkStyle[this.props.position]
    ];
    const payload = this.props?.payload?.payload || this.props?.payload;
    let message = payload?.text;
    if (!message && typeof message !== "string") {
      message = payload?.payload?.text;
    }
    if (!message && typeof message !== "string") {
      try {
        if (payload?.lastMessage?.messagePayload?.message?.attachments?.[0]?.isFromLocal && payload?.lastMessage?.messagePayload?.message?.attachments?.[0]?.fileId) {
          message = JSON.stringify(
            payload?.lastMessage?.messagePayload?.message?.attachments?.[0]
          );
        } else {
          try {
            message = JSON.stringify(payload);
          } catch (error) {
            message = payload;
          }
        }
      } catch (error) {
        message = payload;
      }
    }
    let text = message;
    let parseList = [];
    if (this.props.parsePatterns) {
      const customPatterns = this.props.parsePatterns(linkStyle);
      if (Array.isArray(customPatterns)) {
        parseList = customPatterns;
      }
    }
    const position = this.props.position ? this.props.position : "left";
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const isPassword = this.checkIsPassword(text);
    const formattedText = text ? this.parseTextWithIcons(text?.trim?.())?.trim() : "";
    return formattedText ? /* @__PURE__ */ React51.createElement(
      View39,
      {
        style: this.props.containerStyle ? this.props.containerStyle : [
          styles35[position]?.container,
          position === "left" && {
            backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR,
            ...leftBubbleStyles[this.props?.theme?.v3?.body?.bubble_style || "balloon"].bubble_style
          },
          position === "right" && {
            backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR,
            ...rightBubbleStyles[this.props?.theme?.v3?.body?.bubble_style || "balloon"].bubble_style
          }
        ]
      },
      /* @__PURE__ */ React51.createElement(
        ParsedText2,
        {
          style: [
            styles35[position]?.text,
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size,
            this.props.textStyle && this.props.textStyle[position],
            this.props.customTextStyle,
            {
              fontFamily: this.props?.theme?.v3?.body?.font?.family,
              fontSize: 14,
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: 20,
              color: this.props?.theme?.v3?.general?.colors?.primary_text || "#ffffff"
            },
            position === "left" && {
              color: bubbleTheme.BUBBLE_LEFT_TEXT_COLOR
            },
            position === "right" && {
              color: bubbleTheme.BUBBLE_RIGHT_TEXT_COLOR
            }
          ],
          parse: isPassword ? [] : [...parseList, ...getParseList(theme, brandingBtnBorder)],
          childrenProps: { ...this.props.textProps }
        },
        formattedText
      )
    ) : /* @__PURE__ */ React51.createElement(View39, null);
  }
  checkIsPassword(text) {
    if (!text || text?.trim?.().length === 0) {
      return false;
    }
    const code = text?.trim?.();
    if (!code || code?.trim?.().length === 0) {
      return false;
    }
    for (let i = 0; i < code.length; i++) {
      if (code[i] !== "*") {
        return false;
      }
    }
    return true;
  }
};
var MessageText_default = MessageText;

// bot-sdk/templates/TableListTemplate.tsx
init_esm_shims();
import * as React52 from "react";
init_Color();
init_helpers();
import {
  Dimensions as Dimensions16,
  ImageBackground as ImageBackground2,
  StyleSheet as StyleSheet34,
  Text as Text29,
  TouchableOpacity as TouchableOpacity17,
  View as View40,
  Image as Image9
} from "react-native";
var windowWidth11 = Dimensions16.get("window").width;
var width2 = windowWidth11 * 0.8;
var TableListTemplate = class extends BaseView_default {
  placeholderImage;
  constructor(props) {
    super(props);
  }
  renderElements(elements) {
    if (!elements || elements?.length === 0) {
      return /* @__PURE__ */ React52.createElement(React52.Fragment, null);
    }
    const data = elements?.[0] || null;
    if (!data) {
      return /* @__PURE__ */ React52.createElement(React52.Fragment, null);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React52.createElement(View40, { style: styles36.main }, /* @__PURE__ */ React52.createElement(View40, { style: styles36.sub }, /* @__PURE__ */ React52.createElement(Text29, { style: styles36.sectionHeader }, data?.sectionHeader), /* @__PURE__ */ React52.createElement(Text29, { style: styles36.sectionHeaderDesc }, data?.sectionHeaderDesc)), data?.rowItems?.map((item, index) => {
      let title = item?.title?.url ? item?.title?.url?.title : item?.title?.text?.title;
      let subtitle = item?.title?.url ? item?.title?.url?.subtitle : item?.title?.text?.subtitle;
      let value = item?.value?.url ? item?.value?.url?.title : item?.value?.text;
      const MainWrapper = item?.default_action ? TouchableOpacity17 : View40;
      const TitleWrapper = item?.title?.url ? TouchableOpacity17 : View40;
      const ValueWrapper = item?.value?.url ? TouchableOpacity17 : View40;
      return /* @__PURE__ */ React52.createElement(
        MainWrapper,
        {
          key: index + "___",
          onPress: () => {
            if (this.props.onListItemClick) {
              this.props.onListItemClick(
                this.props.payload.template_type,
                item?.default_action
              );
            }
          }
        },
        /* @__PURE__ */ React52.createElement(
          View40,
          {
            style: [
              styles36.rowItems_main,
              { backgroundColor: item?.bgcolor || Color_default.white },
              index === data?.rowItems.length - 1 && { marginBottom: 3 }
            ]
          },
          /* @__PURE__ */ React52.createElement(
            ImageBackground2,
            {
              style: [
                styles36.image_view,
                { backgroundColor: item?.bgcolor || Color_default.transparent },
                item?.title?.image?.radius && {
                  borderRadius: item?.title?.image?.radius
                },
                item?.title?.image?.size && image_size[item?.title?.image?.size || "medium"]
              ],
              source: this.placeholderImage
            },
            /* @__PURE__ */ React52.createElement(
              Image9,
              {
                source: { uri: item?.title?.image?.image_src },
                style: [
                  styles36.image,
                  item?.title?.image?.radius && {
                    borderRadius: item?.title?.image?.radius
                  },
                  item?.title?.image?.size && image_size[item?.title?.image?.size || "medium"]
                ]
              }
            )
          ),
          /* @__PURE__ */ React52.createElement(View40, { style: styles36.rowItems_sub }, /* @__PURE__ */ React52.createElement(
            TitleWrapper,
            {
              onPress: () => {
                if (this.props.onListItemClick) {
                  this.props.onListItemClick(
                    this.props.payload.template_type,
                    {
                      ...item?.title?.url,
                      type: item?.title?.type
                    }
                  );
                }
              },
              style: styles36.rowItem_title
            },
            /* @__PURE__ */ React52.createElement(
              Text29,
              {
                style: [
                  styles36.rowItem_title_text,
                  { color: item?.title?.rowColor || Color_default.black },
                  TitleWrapper === TouchableOpacity17 && {
                    textDecorationLine: "underline"
                  }
                ]
              },
              title
            )
          ), /* @__PURE__ */ React52.createElement(
            Text29,
            {
              style: [
                styles36.subtitle_text,
                { color: item?.title?.rowColor || Color_default.black }
              ]
            },
            subtitle
          )),
          /* @__PURE__ */ React52.createElement(
            ValueWrapper,
            {
              onPress: () => {
                if (this.props.onListItemClick) {
                  this.props.onListItemClick(
                    this.props.payload.template_type,
                    {
                      ...item?.value,
                      url: item?.value?.url?.link
                    }
                  );
                }
              },
              style: [
                styles36.value_main,
                {
                  justifyContent: item?.value?.layout?.align || "flex-start"
                }
                //{justifyContent: 'flex-start'},
              ]
            },
            /* @__PURE__ */ React52.createElement(
              Text29,
              {
                style: [
                  styles36.value_text,
                  {
                    color: item?.title?.rowColor || Color_default.black,
                    textDecorationLine: ValueWrapper === TouchableOpacity17 ? "underline" : "none"
                  }
                ]
              },
              value
            )
          )
        ),
        index !== data?.rowItems?.length - 1 && /* @__PURE__ */ React52.createElement(View40, { style: [styles36.line, { backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR }] })
      );
    }));
  }
  render() {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const title = this.props?.payload?.title;
    const description = this.props?.payload?.description;
    return /* @__PURE__ */ React52.createElement(
      View40,
      {
        style: [
          { width: width2, backgroundColor: Color_default.white }
        ]
      },
      /* @__PURE__ */ React52.createElement(
        View40,
        {
          style: [
            styles36.main_con,
            { width: width2, backgroundColor: Color_default.white, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR, borderWidth: 1 }
          ]
        },
        this.renderElements(this.props?.payload?.elements)
      )
    );
  }
};
var styles36 = StyleSheet34.create({
  main_con: {
    borderRadius: 5,
    borderWidth: StyleSheet34.hairlineWidth,
    borderColor: Color_default.black,
    marginBottom: normalize(10)
  },
  line: {
    height: StyleSheet34.hairlineWidth,
    width: "100%",
    backgroundColor: Color_default.black
  },
  value_text: {
    fontSize: normalize(12),
    fontWeight: "600"
  },
  value_main: {
    marginLeft: normalize(5)
  },
  subtitle_text: {
    fontSize: normalize(13),
    fontWeight: "normal",
    flex: 1
  },
  rowItem_title_text: {
    fontSize: normalize(15),
    fontWeight: "600",
    textDecorationLine: "none",
    paddingBottom: 5,
    paddingRight: 5
  },
  rowItem_title: { flex: 1 },
  rowItems_sub: {
    justifyContent: "center",
    marginLeft: normalize(8),
    flex: 1
  },
  rowItems_main: {
    flexDirection: "row",
    padding: normalize(8)
    // marginBottom: 3,
  },
  sectionHeaderDesc: {
    fontWeight: "normal",
    fontSize: normalize(14),
    color: Color_default.black,
    opacity: 1
  },
  sectionHeader: {
    fontWeight: "700",
    fontSize: normalize(15),
    color: Color_default.black
  },
  title: {
    fontWeight: "600",
    fontSize: normalize(15),
    color: Color_default.black
  },
  sub: { padding: normalize(8), backgroundColor: Color_default.white, marginTop: 3 },
  main: { flexDirection: "column" },
  image_view: {
    // marginTop: 10,
    height: normalize(50),
    width: normalize(50),
    borderColor: Color_default.bisque,
    borderWidth: StyleSheet34.hairlineWidth / 2
  },
  image: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: "stretch",
    margin: 0
  }
});

// bot-sdk/templates/AdvanceMultiSelectTemplate.tsx
init_esm_shims();
import * as React53 from "react";
import {
  Dimensions as Dimensions17,
  Image as Image10,
  ImageBackground as ImageBackground3,
  StyleSheet as StyleSheet35,
  Text as Text30,
  TouchableOpacity as TouchableOpacity18,
  View as View41
} from "react-native";
init_helpers();
init_Color();
var windowWidth12 = Dimensions17.get("window").width;
var AdvanceMultiSelectTemplate = class extends BaseView_default {
  placeholderImage;
  constructor(props) {
    super(props);
    this.state = {
      elements: [],
      limit: 1,
      showViewMore: false,
      totalLength: 0
    };
  }
  componentDidMount() {
    this.setState({
      elements: this.props.payload.elements,
      limit: this.props.payload?.showViewMore ? this.props.payload?.limit ? this.props.payload?.limit : 1 : this.props.payload.elements.length,
      showViewMore: this.props.payload?.showViewMore,
      totalLength: this.props.payload.elements.length
    });
  }
  render() {
    let selectList = this.getSelectedList();
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React53.createElement(View41, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.props.payload?.heading && /* @__PURE__ */ React53.createElement(
      BotText,
      {
        text: this.props.payload?.heading?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), this.renderMultiSelectView(
      this.state.showViewMore ? this.state.elements?.slice(0, this.state.limit) : this.state.elements
    ), this.state.showViewMore && /* @__PURE__ */ React53.createElement(
      TouchableOpacity18,
      {
        style: styles37.view_more_main,
        onPress: () => {
          this.setState({
            showViewMore: false
          });
        }
      },
      /* @__PURE__ */ React53.createElement(Text30, { style: styles37.view_more_text }, "View more")
    ), /* @__PURE__ */ React53.createElement(
      View41,
      {
        pointerEvents: selectList?.length === 0 || this.isViewDisable() ? "none" : "auto"
      },
      this.props.payload.buttons.map((btn, _btnIndex) => {
        return /* @__PURE__ */ React53.createElement(
          View41,
          {
            key: "btn_wrapper" + _btnIndex,
            style: styles37.action_button_spacing
          },
          /* @__PURE__ */ React53.createElement(
            TouchableOpacity18,
            {
              key: "btn" + _btnIndex,
              onPress: selectList?.length === 0 ? void 0 : () => {
                let itemsStr = "Here are selected items: ";
                selectList?.map((item, index) => {
                  if (index < selectList.length - 1) {
                    itemsStr = itemsStr + "" + item + " ";
                  } else {
                    itemsStr = itemsStr + "" + item;
                  }
                });
                if (this.props.onListItemClick) {
                  this.props.onListItemClick(
                    this.props.payload.template_type,
                    {
                      title: itemsStr,
                      type: btn?.type
                    }
                  );
                }
              },
              style: [
                styles37.btn_main,
                selectList?.length === 0 ? { backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR || Color_default.gray } : { backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR || "#303f9f" }
                // this.isViewDisable() && {backgroundColor: Color.gray},
              ]
            },
            /* @__PURE__ */ React53.createElement(Text30, { style: [styles37.btn_text, { color: bubbleTheme.BUBBLE_RIGHT_TEXT_COLOR || Color_default.white }] }, btn?.title)
          )
        );
      })
    ));
  }
  getSelectedList = () => {
    let selectList = [];
    this.state.elements?.map((ele) => {
      let list = ele?.collection?.filter((col) => col?.isChecked).map((item) => {
        return item?.value;
      });
      selectList.push(...list);
    });
    return selectList;
  };
  renderMultiSelectView(elements) {
    if (!elements || elements?.length === 0) {
      return /* @__PURE__ */ React53.createElement(React53.Fragment, null);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React53.createElement(View41, null, elements.map((item, index) => {
      return /* @__PURE__ */ React53.createElement(View41, { key: "ele_" + index, style: styles37.ele_main }, /* @__PURE__ */ React53.createElement(View41, { style: { marginBottom: 10 } }, /* @__PURE__ */ React53.createElement(Text30, { style: styles37.ele_title }, item?.collectionTitle)), this.state.elements?.[index]?.collection?.length > 1 && /* @__PURE__ */ React53.createElement(View41, { style: styles37.che_main }, /* @__PURE__ */ React53.createElement(
        CustomCheckBox_default,
        {
          style: styles37.check_box,
          boxType: "square",
          value: item?.isChecked || false,
          selectedColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR || item.selectedColor || "#007AFF",
          unselectedColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || item.unselectedColor || "#CCCCCC",
          selectedBackgroundColor: item.selectedBackgroundColor || "transparent",
          size: item.size || 24,
          borderWidth: item.borderWidth || 2,
          onValueChange: (value) => {
            let allElements = this.unselectElemets(
              this.state.elements,
              index
            );
            allElements[index] = {
              ...item,
              isChecked: value,
              collection: item?.collection.map((col) => {
                return {
                  ...col,
                  isChecked: value
                };
              })
            };
            this.setState({
              elements: allElements
            });
          }
        }
      ), /* @__PURE__ */ React53.createElement(Text30, { style: [styles37.select_all, { marginLeft: normalize(5) }] }, "Select all")), this.renderCollections(item?.collection, index));
    }));
  }
  unselectElemets = (elements, _index) => {
    return elements.map((item, index) => {
      if (index === _index) {
        return item;
      }
      return {
        ...item,
        isChecked: false,
        collection: item?.collection.map((col, _colIndex) => {
          return {
            ...col,
            isChecked: false
          };
        })
      };
    });
  };
  renderCollections(collections, elementIndex) {
    if (!collections || collections?.length === 0) {
      return /* @__PURE__ */ React53.createElement(React53.Fragment, null);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React53.createElement(View41, { style: [styles37.col_main, { width: windowWidth12 / 4 * 3 }] }, collections.map((item, index) => {
      return /* @__PURE__ */ React53.createElement(View41, { style: styles37.col_item_main }, /* @__PURE__ */ React53.createElement(View41, { style: styles37.col_check_main }, /* @__PURE__ */ React53.createElement(
        CustomCheckBox_default,
        {
          style: [styles37.check_box, { marginStart: normalize(4) }],
          value: item?.isChecked || false,
          lineWidth: 2,
          hideBox: false,
          boxType: "square",
          animationDuration: 0.2,
          onAnimationType: "stroke",
          offAnimationType: "stroke",
          selectedColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR || item.selectedColor || "#007AFF",
          unselectedColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || item.unselectedColor || "#CCCCCC",
          selectedBackgroundColor: item.selectedBackgroundColor || "transparent",
          size: item.size || 24,
          borderWidth: item.borderWidth || 2,
          onValueChange: (value) => {
            const elements = this.unselectElemets(
              this.state.elements,
              elementIndex
            );
            elements[elementIndex] = {
              ...elements[elementIndex],
              collection: elements[elementIndex]?.collection.map(
                (col, colIndex) => {
                  if (colIndex === index) {
                    return {
                      ...col,
                      isChecked: value
                    };
                  }
                  return col;
                }
              )
            };
            const selectList = elements[elementIndex]?.collection.filter((col) => col?.isChecked || false);
            elements[elementIndex] = {
              ...elements[elementIndex],
              isChecked: selectList.length === 0 ? false : selectList.length === elements[elementIndex]?.collection?.length ? true : false
            };
            this.setState({
              elements
            });
          }
        }
      ), /* @__PURE__ */ React53.createElement(
        ImageBackground3,
        {
          style: [
            styles37.image_view,
            { marginLeft: normalize(7) }
          ],
          source: this.placeholderImage
        },
        /* @__PURE__ */ React53.createElement(
          Image10,
          {
            source: { uri: item?.image_url },
            style: [styles37.image],
            resizeMode: "cover"
          }
        )
      ), /* @__PURE__ */ React53.createElement(View41, { style: styles37.col_item_content }, /* @__PURE__ */ React53.createElement(Text30, { numberOfLines: 1, style: styles37.item_title }, item?.title), /* @__PURE__ */ React53.createElement(Text30, { numberOfLines: 1, style: [styles37.item_title, { fontSize: normalize(12), marginTop: 5 }] }, item?.description))));
    }));
  }
};
var styles37 = StyleSheet35.create({
  btn_text: { fontSize: normalize(14) },
  btn_main: {
    backgroundColor: "#303f9f",
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center"
  },
  view_more_text: { color: "#0076FF", fontSize: normalize(15) },
  view_more_main: { padding: 10 },
  item_title: {
    textAlign: "left",
    alignSelf: "left",
    color: Color_default.black,
    fontWeight: "normal",
    fontSize: normalize(14),
    flexShrink: 1,
    marginStart: 5
  },
  col_check_main: {
    flexDirection: "row",
    alignItems: "center"
  },
  col_item_main: {
    flexDirection: "column",
    marginBottom: normalize(10),
    borderRadius: 5,
    borderColor: Color_default.black,
    borderWidth: StyleSheet35.hairlineWidth,
    padding: normalize(8)
  },
  col_item_content: {
    flexDirection: "column",
    flexShrink: 1
  },
  col_main: { marginStart: normalize(0) },
  select_all: {
    justifyContent: "center",
    textAlign: "center",
    alignSelf: "center",
    color: Color_default.black,
    fontWeight: "normal",
    fontSize: normalize(14)
  },
  che_main: {
    flexDirection: "row",
    alignItems: "center",
    paddingStart: normalize(12),
    marginBottom: normalize(10)
  },
  action_button_spacing: {
    paddingVertical: normalize(5),
    width: "100%"
  },
  ele_main: { flexDirection: "column", marginBottom: normalize(5) },
  ele_title: {
    color: Color_default.black,
    fontWeight: "800",
    marginTop: normalize(15),
    fontSize: normalize(15)
  },
  check_box: {
    justifyContent: "center",
    alignSelf: "center",
    height: normalize(25)
  },
  image_view: {
    height: normalize(45),
    width: normalize(45),
    justifyContent: "center",
    alignSelf: "center",
    marginEnd: 5,
    borderColor: Color_default.bisque,
    borderWidth: StyleSheet35.hairlineWidth / 2
  },
  image: {
    height: normalize(35),
    width: normalize(35),
    resizeMode: "stretch",
    justifyContent: "center",
    alignSelf: "center",
    margin: 0
  }
});

// bot-sdk/templates/MultiSelectTemplate.tsx
init_esm_shims();
import * as React54 from "react";
init_helpers();
import {
  Dimensions as Dimensions18,
  StyleSheet as StyleSheet36,
  Text as Text31,
  TouchableOpacity as TouchableOpacity19,
  View as View42
} from "react-native";
init_Color();
var windowWidth13 = Dimensions18.get("window").width;
var MultiSelectTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      mPayload: null
    };
  }
  componentDidMount() {
    this.setState({
      mPayload: this.props.payload
    });
  }
  renderMultiSelectView(payload) {
    if (!payload?.elements || payload.elements?.length === 0) {
      return /* @__PURE__ */ React54.createElement(React54.Fragment, null);
    }
    const btheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React54.createElement(View42, { style: [styles38.ele_main] }, /* @__PURE__ */ React54.createElement(View42, { style: styles38.che_main }, /* @__PURE__ */ React54.createElement(
      CustomCheckBox_default,
      {
        style: styles38.check_box,
        boxType: "square",
        selectedColor: btheme?.BUBBLE_RIGHT_BG_COLOR,
        unselectedColor: btheme?.BUBBLE_LEFT_BG_COLOR,
        value: payload?.isChecked || false,
        onValueChange: (value) => {
          let payload2 = this.state.mPayload;
          payload2 = {
            ...payload2,
            isChecked: value,
            elements: this.state.mPayload?.elements.map((col) => {
              return {
                ...col,
                isChecked: value
              };
            })
          };
          this.setState({
            mPayload: payload2
          });
        }
      }
    ), /* @__PURE__ */ React54.createElement(
      Text31,
      {
        style: [styles38.select_all, { marginLeft: normalize(5) }]
      },
      "Select all"
    )), this.renderCollections(payload?.elements));
  }
  renderCollections(collections) {
    if (!collections || collections?.length === 0) {
      return /* @__PURE__ */ React54.createElement(React54.Fragment, null);
    }
    const btheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React54.createElement(View42, { style: [styles38.col_main, { width: windowWidth13 / 4 * 3 }] }, collections.map((item, index) => {
      return /* @__PURE__ */ React54.createElement(View42, { style: [styles38.col_item_main, { borderColor: btheme?.BUBBLE_LEFT_BG_COLOR }] }, /* @__PURE__ */ React54.createElement(View42, { style: styles38.col_check_main }, /* @__PURE__ */ React54.createElement(
        CustomCheckBox_default,
        {
          style: styles38.check_box,
          value: item?.isChecked || false,
          lineWidth: 2,
          hideBox: false,
          boxType: "square",
          animationDuration: 0,
          onAnimationType: "stroke",
          offAnimationType: "stroke",
          selectedColor: btheme?.BUBBLE_RIGHT_BG_COLOR,
          unselectedColor: btheme?.BUBBLE_LEFT_BG_COLOR,
          selectedBackgroundColor: item.selectedBackgroundColor || "transparent",
          size: item.size || 24,
          borderWidth: item.borderWidth || 2,
          onValueChange: (value) => {
            let payload = this.state.mPayload;
            payload = {
              ...payload,
              elements: this.state.mPayload?.elements.map(
                (col, colIndex) => {
                  if (colIndex === index) {
                    return {
                      ...col,
                      isChecked: value
                    };
                  }
                  return col;
                }
              )
            };
            let checkedElements = payload?.elements.filter(
              (ele) => ele?.isChecked
            );
            if (checkedElements?.length < this.state.mPayload?.elements?.length) {
              payload = {
                ...payload,
                isChecked: false
              };
            } else if (checkedElements?.length === this.state.mPayload?.elements?.length) {
              payload = {
                ...payload,
                isChecked: true
              };
            }
            this.setState({
              mPayload: payload
            });
          }
        }
      ), /* @__PURE__ */ React54.createElement(
        Text31,
        {
          numberOfLines: 1,
          style: [
            styles38.item_title,
            { marginLeft: normalize(5) }
          ]
        },
        item?.title
      )));
    }));
  }
  render() {
    const btheme = getBubbleTheme(this.props?.theme);
    let selectList = this.getSelectedList();
    if (!this.state.mPayload) {
      return /* @__PURE__ */ React54.createElement(React54.Fragment, null);
    }
    return /* @__PURE__ */ React54.createElement(View42, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.renderMultiSelectView(this.state.mPayload), /* @__PURE__ */ React54.createElement(View42, { pointerEvents: selectList?.length === 0 ? "none" : "auto" }, this.props.payload.buttons.map((btn, index) => {
      return /* @__PURE__ */ React54.createElement(
        View42,
        {
          key: "button_wrapper_" + index,
          style: styles38.action_button_spacing
        },
        /* @__PURE__ */ React54.createElement(
          TouchableOpacity19,
          {
            onPress: () => {
              let msgsStr = "";
              let botStr = "";
              selectList?.map((item, index2) => {
                if (index2 < selectList.length - 1) {
                  msgsStr = msgsStr + "" + item?.title + ",";
                  botStr = botStr + "" + item?.value + ",";
                } else {
                  msgsStr = msgsStr + "" + item?.title;
                  botStr = botStr + "" + item?.value;
                }
              });
              if (this.props.onListItemClick) {
                this.props.onListItemClick(
                  this.props.payload.template_type,
                  {
                    message: msgsStr,
                    payload: botStr,
                    type: btn.type
                  }
                );
              }
            },
            style: [
              styles38.btn_main,
              selectList?.length === 0 ? { backgroundColor: btheme?.BUBBLE_RIGHT_BG_COLOR } : { backgroundColor: btheme?.BUBBLE_RIGHT_BG_COLOR }
              //this.isViewDisable() && {backgroundColor: Color.gray},
            ]
          },
          /* @__PURE__ */ React54.createElement(Text31, { style: [styles38.btn_text] }, btn?.title)
        )
      );
    })));
  }
  getSelectedList = () => {
    let selectList = [];
    if (!this.state?.mPayload || !this.state?.mPayload?.elements) {
      return selectList;
    }
    selectList = this.state?.mPayload?.elements?.filter(
      (col) => col?.isChecked
    );
    return selectList;
  };
};
var styles38 = StyleSheet36.create({
  btn_text: { color: Color_default.white, fontSize: normalize(14) },
  btn_main: {
    backgroundColor: "#303f9f",
    //marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginStart: normalize(5)
  },
  item_title: {
    textAlign: "center",
    alignSelf: "center",
    color: Color_default.black,
    fontWeight: "normal",
    fontSize: normalize(14),
    flexShrink: 1
  },
  col_check_main: {
    flexDirection: "row"
    // backgroundColor: 'yellow',
  },
  col_item_main: {
    flexDirection: "column",
    marginBottom: normalize(5),
    borderRadius: 5,
    borderColor: Color_default.black,
    borderWidth: StyleSheet36.hairlineWidth,
    padding: normalize(8),
    marginTop: 5,
    marginStart: normalize(0)
  },
  col_main: { marginStart: normalize(5), marginTop: normalize(5) },
  select_all: {
    justifyContent: "center",
    // backgroundColor: 'red',
    textAlign: "center",
    alignSelf: "center",
    color: Color_default.black,
    fontWeight: "normal",
    fontSize: normalize(14)
  },
  che_main: {
    flexDirection: "row",
    alignItems: "center",
    // Keep Select all aligned with the checkbox inside each collection card:
    // col_main marginStart (5) + col_item_main padding (8).
    paddingStart: normalize(13),
    marginBottom: normalize(5)
  },
  action_button_spacing: {
    paddingVertical: normalize(5),
    width: "100%"
  },
  ele_main: { flexDirection: "column", marginBottom: normalize(5) },
  check_box: {
    justifyContent: "center",
    alignSelf: "center",
    height: normalize(25)
  }
});

// bot-sdk/templates/RadioOptionTemplate.tsx
init_esm_shims();
import * as React55 from "react";
import {
  Dimensions as Dimensions19,
  StyleSheet as StyleSheet37,
  Text as Text32,
  TouchableOpacity as TouchableOpacity20,
  View as View43
} from "react-native";
init_helpers();
init_Color();
var windowWidth14 = Dimensions19.get("window").width;
var RadioOptionTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      radioOptions: [],
      selectedItem: null
    };
  }
  componentDidMount() {
    const initialOptions = this.props.payload.radioOptions?.map((option, index) => ({
      ...option,
      isChecked: option.isChecked || false
      // Ensure isChecked property exists
    })) || [];
    console.log("Initial radioOptions from payload:", this.props.payload.radioOptions);
    console.log("Processed initial options:", initialOptions);
    this.setState({
      radioOptions: initialOptions
    });
  }
  onPressRadioButton = (index) => {
    console.log(`onPressRadioButton called for index: ${index}`);
    console.log("Current radioOptions state:", this.state.radioOptions);
    let options = this.state.radioOptions.map((opt, optIndex) => {
      if (optIndex === index) {
        return {
          ...opt,
          isChecked: true
        };
      }
      return {
        ...opt,
        isChecked: false
      };
    });
    console.log("New options after mapping:", options);
    this.setState({
      radioOptions: options,
      selectedItem: options[index]
    }, () => {
      console.log("State updated. New radioOptions:", this.state.radioOptions);
      this.forceUpdate();
    });
  };
  renderRadioOptions = (radioOptions) => {
    if (!radioOptions || radioOptions?.length === 0) {
      return /* @__PURE__ */ React55.createElement(React55.Fragment, null);
    }
    const btheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React55.createElement(
      View43,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: styles39.radio_main
      },
      radioOptions.map((item, index) => {
        console.log(`Rendering radio ${index}: isChecked=${item?.isChecked}, title=${item?.title}`);
        return /* @__PURE__ */ React55.createElement(
          RadioButton,
          {
            color: btheme?.BUBBLE_RIGHT_BG_COLOR,
            borderColor: btheme?.BUBBLE_LEFT_BG_COLOR,
            size: 25,
            borderSize: 1,
            id: item?.id || `option-${index}`,
            label: `${item?.title}
${item?.value}`,
            selected: !!item?.isChecked,
            onPress: (id) => {
              console.log(`Radio option ${index} pressed for id: ${id}, current isChecked: ${item?.isChecked}`);
              this.onPressRadioButton(index);
            }
          }
        );
      })
    );
    return /* @__PURE__ */ React55.createElement(React55.Fragment, null);
  };
  render() {
    const btheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React55.createElement(View43, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.props.payload && /* @__PURE__ */ React55.createElement(View43, null, this.props.payload?.heading && /* @__PURE__ */ React55.createElement(
      Text32,
      {
        style: {
          color: Color_default.black,
          fontSize: normalize(14),
          fontWeight: "500",
          marginLeft: 5
        }
      },
      this.props.payload?.heading?.trim()
    ), this.renderRadioOptions(this.state.radioOptions), /* @__PURE__ */ React55.createElement(
      TouchableOpacity20,
      {
        onPress: () => {
          const item = this.state.selectedItem?.postback;
          if (item && this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload.template_type,
              {
                title: item?.title,
                payload: item?.value,
                type: "postback"
              }
            );
          }
        },
        style: [styles39.btn_main, { backgroundColor: btheme?.BUBBLE_RIGHT_BG_COLOR }]
      },
      /* @__PURE__ */ React55.createElement(Text32, { style: [styles39.btn_text] }, "Confirm")
    )));
  }
};
var styles39 = StyleSheet37.create({
  item_value: {
    color: Color_default.black,
    fontSize: normalize(12),
    fontWeight: "400",
    // marginBottom: 5,
    opacity: 0.5
  },
  item_title: {
    flex: 1,
    color: Color_default.black,
    fontSize: normalize(14),
    fontWeight: "600",
    marginBottom: 3,
    marginTop: 5
  },
  title_main: { flexDirection: "column", flex: 1 },
  item_main: {
    padding: 5,
    marginBottom: 5,
    flexDirection: "row"
  },
  radio_main: { width: windowWidth14 / 4 * 3, marginBottom: 10 },
  btn_main: {
    backgroundColor: "#303f9f",
    //marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center"
    //marginStart: normalize(20),
  },
  btn_text: { color: Color_default.white, fontSize: normalize(14) }
});

// bot-sdk/templates/ListViewTemplate.tsx
init_esm_shims();
import * as React56 from "react";
import {
  Dimensions as Dimensions20,
  ImageBackground as ImageBackground4,
  StyleSheet as StyleSheet38,
  Text as Text33,
  TouchableOpacity as TouchableOpacity21,
  View as View44,
  Image as Image11
} from "react-native";
init_helpers();
init_Color();
init_Constant();
var windowWidth15 = Dimensions20.get("window").width;
var width3 = windowWidth15 * 0.75;
var ListViewTemplate = class extends BaseView_default {
  placeholderImage;
  constructor(props) {
    super(props);
  }
  getSingleElementView = (item, index, _size = 0) => {
    const btheme = getBubbleTheme(this.props?.theme);
    let Image_Http_URL = { uri: item?.image_url };
    let buttons = item?.buttons ? [...item?.buttons] : [];
    return /* @__PURE__ */ React56.createElement(View44, { key: index + "_" + index, style: [styles40.main_view_1, { width: width3, borderColor: btheme?.BUBBLE_LEFT_BG_COLOR }] }, /* @__PURE__ */ React56.createElement(
      TouchableOpacity21,
      {
        style: styles40.sub_container,
        onPress: !item?.default_action ? void 0 : () => {
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              TEMPLATE_TYPES.LIST_VIEW_TEMPLATE,
              item?.default_action,
              false,
              this.props?.theme
            );
          }
        }
      },
      item?.image_url && /* @__PURE__ */ React56.createElement(View44, null, /* @__PURE__ */ React56.createElement(
        ImageBackground4,
        {
          style: [styles40.image_view],
          source: this.placeholderImage
        },
        /* @__PURE__ */ React56.createElement(Image11, { source: Image_Http_URL, style: [styles40.image] })
      )),
      /* @__PURE__ */ React56.createElement(View44, { style: styles40.sub_container_1 }, /* @__PURE__ */ React56.createElement(Text33, { style: [styles40.displayTextStyle] }, item.title), /* @__PURE__ */ React56.createElement(Text33, { style: [styles40.descTextStyle, { color: Color_default.black }] }, item.subtitle)),
      /* @__PURE__ */ React56.createElement(View44, { style: styles40.item_value_con }, /* @__PURE__ */ React56.createElement(Text33, { style: styles40.item_value }, item?.value))
    ), buttons && /* @__PURE__ */ React56.createElement(
      View44,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [
          styles40.buttons_container,
          buttons?.length > 0 && { marginBottom: 10 }
        ]
      },
      buttons.map((btn, i) => {
        return /* @__PURE__ */ React56.createElement(
          TouchableOpacity21,
          {
            key: i + "_",
            onPress: () => {
              if (this.props.onListItemClick) {
                this.props.onListItemClick(
                  this.props.payload.template_type,
                  btn
                );
              }
            },
            style: [
              styles40.buttons_container_1,
              {
                backgroundColor: this.props?.theme?.v3?.body?.buttons?.bg_color || "#a37645"
              }
            ]
          },
          /* @__PURE__ */ React56.createElement(
            Text33,
            {
              style: [
                styles40.btn_text,
                {
                  color: this.props?.theme?.v3?.body?.buttons?.color || "#ffffff",
                  fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
                },
                botStyles.small?.size
              ]
            },
            btn?.title
          )
        );
      })
    ));
  };
  renderElementsView = (list) => {
    return /* @__PURE__ */ React56.createElement(
      View44,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [{ width: width3, marginTop: 15 }]
      },
      list?.map((item, index) => {
        return this.getSingleElementView(item, index, list.length);
      }),
      this.props.payload?.seeMore && /* @__PURE__ */ React56.createElement(
        View44,
        {
          pointerEvents: this.isViewDisable() ? "none" : "auto",
          style: styles40.more_btn_container
        },
        /* @__PURE__ */ React56.createElement(
          TouchableOpacity21,
          {
            style: styles40.more_sub_con1,
            onPress: () => {
              let data = null;
              if (this.props?.payload?.moreData) {
                data = this.props?.payload?.moreData;
              } else {
                data = this.props?.payload?.elements;
              }
              let data1 = {
                ...data,
                heading: this.props.payload?.heading
              };
              if (this.props.onListItemClick) {
                this.props.onListItemClick(
                  this.props.payload.template_type,
                  data1,
                  true
                );
              }
            }
          },
          /* @__PURE__ */ React56.createElement(
            Text33,
            {
              style: [
                styles40.more_text,
                {
                  fontFamily: this.props.theme?.v3?.body?.font?.family
                },
                botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size,
                {
                  textDecorationLine: "underline"
                }
              ]
            },
            "See more"
          )
        )
      )
    );
  };
  render() {
    if (this.props.onBottomSheetClose) {
      width3 = windowWidth15 * 0.9;
    } else {
      width3 = windowWidth15 * 0.8;
    }
    const size = this.props.payload?.moreCount || this.props.payload.elements?.length || 0;
    return this.props.payload ? /* @__PURE__ */ React56.createElement(View44, null, this.props.payload?.text && /* @__PURE__ */ React56.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), this.props.payload?.heading && /* @__PURE__ */ React56.createElement(View44, { style: styles40.sub_container_title1 }, /* @__PURE__ */ React56.createElement(Text33, { style: [styles40.displayTextHeaderStyle] }, this.props.payload?.heading)), this.renderElementsView(this.props.payload.elements.slice(0, size))) : /* @__PURE__ */ React56.createElement(React56.Fragment, null);
  }
};
var styles40 = StyleSheet38.create({
  item_value: {
    color: "#008000",
    fontWeight: "400",
    fontSize: normalize(13),
    fontStyle: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  item_value_con: { alignSelf: "center", marginEnd: normalize(5) },
  image_view: {
    height: normalize(45),
    width: normalize(45),
    justifyContent: "center",
    alignSelf: "center",
    marginEnd: 5,
    borderColor: Color_default.bisque,
    borderWidth: StyleSheet38.hairlineWidth / 2
  },
  more_text: {
    flex: 1,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: TEMPLATE_STYLE_VALUES.VIEW_MORE_TEXT_COLOR,
    alignSelf: "flex-end",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  more_sub_con1: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "transparent",
    paddingBottom: 10
  },
  more_btn_container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start"
  },
  btn_text: {
    padding: 12,
    color: Color_default.white,
    fontWeight: "500"
  },
  buttons_container_1: {
    // backgroundColor: Color.blue,
    paddingLeft: 5,
    paddingRight: 5,
    marginBottom: 5,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    alignItems: "center"
  },
  buttons_container: {
    flexDirection: "column",
    // backgroundColor: 'green',
    justifyContent: "flex-end",
    marginTop: 10,
    marginEnd: 10,
    marginStart: 10
  },
  sub_container_1: {
    flexDirection: "column",
    marginStart: 5,
    marginEnd: 10,
    flex: 1
  },
  sub_container_title1: {
    flexDirection: "column",
    marginStart: 5,
    marginEnd: 10
  },
  sub_container: { flexDirection: "row", marginTop: 10 },
  image: {
    height: normalize(45),
    width: normalize(45),
    resizeMode: "stretch",
    margin: 0
  },
  image_container: {
    backgroundColor: "transparent",
    minHeight: normalize(50),
    minWidth: normalize(50)
  },
  line: {
    backgroundColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    width: "100%",
    height: StyleSheet38.hairlineWidth
  },
  main_view_1: {
    paddingEnd: 5,
    paddingStart: 5,
    flexDirection: "column",
    marginBottom: 15,
    backgroundColor: Color_default.white,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    borderWidth: StyleSheet38.hairlineWidth,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  btn_views_1: {
    backgroundColor: Color_default.white,
    marginBottom: 2,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  },
  displayTextStyle: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontStyle: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    marginEnd: 10,
    //backgroundColor: 'yellow',
    textAlign: "left",
    justifyContent: "center",
    color: Color_default.text_color,
    fontWeight: "500"
  },
  displayTextHeaderStyle: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontStyle: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    marginTop: 10,
    //backgroundColor: 'yellow',
    textAlign: "left",
    justifyContent: "center",
    color: Color_default.text_color,
    fontWeight: "500"
  },
  descTextStyle: {
    fontWeight: "400",
    fontSize: normalize(13),
    fontStyle: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    marginTop: 10,
    flex: 1,
    color: Color_default.sub_text_color
    // backgroundColor: 'green',
  }
});

// bot-sdk/templates/DropdownTemplate.tsx
init_esm_shims();
import * as React58 from "react";
import {
  Dimensions as Dimensions22,
  StyleSheet as StyleSheet40,
  Text as Text35,
  TouchableOpacity as TouchableOpacity23,
  View as View46
} from "react-native";
init_Color();
init_helpers();
init_PlatformCheck();

// bot-sdk/components/CustomSelectDropdown.tsx
init_esm_shims();
import * as React57 from "react";
import {
  View as View45,
  Text as Text34,
  TouchableOpacity as TouchableOpacity22,
  FlatList as FlatList4,
  Modal as Modal5,
  StyleSheet as StyleSheet39,
  Animated as Animated4,
  Dimensions as Dimensions21
} from "react-native";
var { width: screenWidth2, height: screenHeight2 } = Dimensions21.get("window");
var CustomSelectDropdown = class extends React57.Component {
  fadeAnim;
  scaleAnim;
  buttonRef;
  flatListRef;
  constructor(props) {
    super(props);
    this.state = {
      isVisible: false,
      selectedItem: null,
      selectedIndex: -1,
      buttonLayout: { x: 0, y: 0, width: 0, height: 0 }
    };
    this.fadeAnim = new Animated4.Value(0);
    this.scaleAnim = new Animated4.Value(0.95);
    this.buttonRef = React57.createRef();
    this.flatListRef = React57.createRef();
  }
  closeDropdown = () => {
    const { animationDuration = 300 } = this.props;
    Animated4.parallel([
      Animated4.timing(this.fadeAnim, {
        toValue: 0,
        duration: animationDuration,
        useNativeDriver: true
      }),
      Animated4.timing(this.scaleAnim, {
        toValue: 0.95,
        duration: animationDuration,
        useNativeDriver: true
      })
    ]).start(() => {
      this.setState({ isVisible: false });
    });
  };
  handleItemPress = (item, index) => {
    this.setState({
      selectedItem: item,
      selectedIndex: index
    });
    this.closeDropdown();
    this.props.onSelect?.(item, index);
  };
  scrollToSelectedItem = () => {
    const { data } = this.props;
    const { selectedIndex } = this.state;
    const isControlled = this.props.hasOwnProperty("value");
    const currentSelectedIndex = isControlled ? data.findIndex((item) => item === this.props.value || item?.value === this.props.value?.value || item?.title === this.props.value?.title) : selectedIndex;
    if (this.flatListRef.current && currentSelectedIndex >= 0 && currentSelectedIndex < data.length) {
      console.log("Scrolling to selected item at index:", currentSelectedIndex);
      setTimeout(() => {
        try {
          this.flatListRef.current?.scrollToIndex({
            index: currentSelectedIndex,
            animated: true,
            viewPosition: 0
            // 0 = top, 0.5 = center, 1 = bottom
          });
        } catch (error) {
          this.flatListRef.current?.scrollToOffset({
            offset: currentSelectedIndex * 45,
            // Updated to match actual item height
            animated: true
          });
        }
      }, 100);
    }
  };
  openDropdown = () => {
    const { disabled, data, animationDuration = 300 } = this.props;
    if (disabled || data.length === 0)
      return;
    if (this.buttonRef.current) {
      this.buttonRef.current.measureInWindow((x, y, width8, height) => {
        this.setState({
          isVisible: true,
          buttonLayout: { x, y, width: width8, height }
        });
        Animated4.parallel([
          Animated4.timing(this.fadeAnim, {
            toValue: 1,
            duration: animationDuration,
            useNativeDriver: true
          }),
          Animated4.timing(this.scaleAnim, {
            toValue: 1,
            duration: animationDuration,
            useNativeDriver: true
          })
        ]).start(() => {
          this.scrollToSelectedItem();
        });
      });
    } else {
      this.setState({ isVisible: true });
      Animated4.parallel([
        Animated4.timing(this.fadeAnim, {
          toValue: 1,
          duration: animationDuration,
          useNativeDriver: true
        }),
        Animated4.timing(this.scaleAnim, {
          toValue: 1,
          duration: animationDuration,
          useNativeDriver: true
        })
      ]).start(() => {
        this.scrollToSelectedItem();
      });
    }
  };
  renderDefaultButton = () => {
    const {
      borderColor = "#CCCCCC",
      borderRadius = 8,
      borderWidth = 1,
      buttonStyle = {},
      buttonTextStyle = {},
      selectedColor = "#007AFF",
      unselectedColor = "#333333",
      defaultButtonText = "Select an option",
      value
    } = this.props;
    const { selectedItem } = this.state;
    const isControlled = this.props.hasOwnProperty("value");
    const currentSelectedItem = isControlled ? value : selectedItem;
    return /* @__PURE__ */ React57.createElement(View45, { style: [styles41.defaultButton, { borderColor, borderRadius, borderWidth }, buttonStyle] }, /* @__PURE__ */ React57.createElement(
      Text34,
      {
        style: [
          styles41.defaultButtonText,
          { color: currentSelectedItem ? selectedColor : unselectedColor },
          buttonTextStyle
        ],
        numberOfLines: 1
      },
      currentSelectedItem?.title || currentSelectedItem?.label || currentSelectedItem?.name || defaultButtonText
    ), /* @__PURE__ */ React57.createElement(Text34, { style: [styles41.arrow, { color: borderColor }] }, "\u25BC"));
  };
  renderDefaultItem = (item, index, isSelected) => {
    const {
      selectedRowColor = "#E3F2FD",
      rowStyle = {},
      selectedColor = "#007AFF",
      unselectedColor = "#333333",
      rowTextStyle = {}
    } = this.props;
    return /* @__PURE__ */ React57.createElement(
      TouchableOpacity22,
      {
        style: [
          styles41.defaultRow,
          { backgroundColor: isSelected ? selectedRowColor : "transparent" },
          rowStyle
        ],
        onPress: () => this.handleItemPress(item, index),
        activeOpacity: 0.7
      },
      /* @__PURE__ */ React57.createElement(
        Text34,
        {
          style: [
            styles41.defaultRowText,
            { color: isSelected ? selectedColor : unselectedColor },
            rowTextStyle
          ],
          numberOfLines: 1
        },
        item?.title || item?.label || item?.name || item.toString()
      )
    );
  };
  getDropdownPosition = () => {
    const {
      data,
      maxHeight = 200,
      dropdownBackgroundColor = "#FFFFFF",
      borderRadius = 8,
      borderWidth = 1,
      borderColor = "#CCCCCC"
    } = this.props;
    const { buttonLayout } = this.state;
    const dropdownHeight = Math.min(data.length * 50 + 20, maxHeight);
    const spaceBelow = screenHeight2 - (buttonLayout.y + buttonLayout.height);
    const spaceAbove = buttonLayout.y;
    let top = buttonLayout.y + buttonLayout.height + 5;
    if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
      top = buttonLayout.y - dropdownHeight - 5;
    }
    const dropdownWidth = Math.max(buttonLayout.width, 200);
    const buttonCenterX = buttonLayout.x + buttonLayout.width / 2;
    const left = Math.max(10, Math.min(
      screenWidth2 - dropdownWidth - 10,
      buttonCenterX - dropdownWidth / 2
    ));
    console.log("Dropdown positioning:", {
      buttonLayout,
      dropdownWidth,
      buttonCenterX,
      left,
      top,
      screenWidth: screenWidth2,
      screenHeight: screenHeight2
    });
    return {
      position: "absolute",
      top,
      left,
      width: dropdownWidth,
      maxHeight,
      backgroundColor: dropdownBackgroundColor,
      borderRadius,
      borderWidth,
      borderColor,
      elevation: 5,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      zIndex: 1e3
    };
  };
  render() {
    const {
      disabled = false,
      renderButton,
      renderItem,
      data,
      dropdownStyle = {},
      showsVerticalScrollIndicator = true,
      value
      // Add value prop
    } = this.props;
    const { isVisible, selectedItem, selectedIndex } = this.state;
    const isControlled = this.props.hasOwnProperty("value");
    const currentSelectedItem = isControlled ? value : selectedItem;
    const currentSelectedIndex = isControlled ? data.findIndex((item) => item === value || item?.value === value?.value || item?.title === value?.title) : selectedIndex;
    return /* @__PURE__ */ React57.createElement(View45, { style: styles41.container }, /* @__PURE__ */ React57.createElement(
      TouchableOpacity22,
      {
        ref: this.buttonRef,
        onPress: this.openDropdown,
        disabled,
        activeOpacity: 0.7,
        style: [disabled && styles41.disabled]
      },
      renderButton ? renderButton(currentSelectedItem, isVisible) : this.renderDefaultButton()
    ), /* @__PURE__ */ React57.createElement(
      Modal5,
      {
        visible: isVisible,
        transparent: true,
        animationType: "none",
        onRequestClose: this.closeDropdown
      },
      /* @__PURE__ */ React57.createElement(
        TouchableOpacity22,
        {
          style: styles41.modalOverlay,
          activeOpacity: 1,
          onPress: this.closeDropdown
        },
        /* @__PURE__ */ React57.createElement(
          Animated4.View,
          {
            style: [
              this.getDropdownPosition(),
              dropdownStyle,
              {
                opacity: this.fadeAnim,
                transform: [{ scale: this.scaleAnim }]
              }
            ]
          },
          /* @__PURE__ */ React57.createElement(
            FlatList4,
            {
              ref: this.flatListRef,
              data,
              keyExtractor: (item, index) => `dropdown-item-${index}`,
              showsVerticalScrollIndicator,
              bounces: false,
              getItemLayout: (data2, index) => ({
                length: 45,
                // Actual item height from DropdownTemplate styles
                offset: 45 * index,
                index
              }),
              onScrollToIndexFailed: (info) => {
                console.log("ScrollToIndex failed:", info);
                this.flatListRef.current?.scrollToOffset({
                  offset: info.index * 45,
                  animated: true
                });
              },
              renderItem: ({ item, index }) => {
                const isSelected = index === currentSelectedIndex;
                return renderItem ? renderItem(item, index, isSelected, this.handleItemPress) : this.renderDefaultItem(item, index, isSelected);
              }
            }
          )
        )
      )
    ));
  }
};
var styles41 = StyleSheet39.create({
  container: {
    position: "relative"
  },
  defaultButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    minHeight: 44
  },
  defaultButtonText: {
    flex: 1,
    fontSize: 16,
    color: "#333333"
  },
  arrow: {
    fontSize: 12,
    marginLeft: 8,
    color: "#666666"
  },
  disabled: {
    opacity: 0.5
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.1)"
  },
  defaultRow: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E0E0E0",
    minHeight: 44,
    justifyContent: "center"
  },
  defaultRowText: {
    fontSize: 16,
    color: "#333333"
  }
});
var CustomSelectDropdown_default = CustomSelectDropdown;

// bot-sdk/templates/DropdownTemplate.tsx
var windowWidth16 = Dimensions22.get("window").width;
var DropdownTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      selectedValue: void 0,
      item: void 0
    };
  }
  renderDropdownNewDesign = () => {
    return /* @__PURE__ */ React58.createElement(
      CustomSelectDropdown_default,
      {
        data: this.props.payload.elements,
        value: this.state.item,
        onSelect: (selectedItem, index) => {
          this.setState({
            selectedValue: selectedItem,
            item: this.props.payload.elements[index]
          });
        },
        renderButton: (selectedItem, isOpened) => {
          return /* @__PURE__ */ React58.createElement(View46, { style: [styles42.calendar, styles42.calendar1] }, /* @__PURE__ */ React58.createElement(Text35, { numberOfLines: 1, style: styles42.btn_text }, selectedItem?.title || "Select value"), /* @__PURE__ */ React58.createElement(View46, { style: { padding: 10 } }, /* @__PURE__ */ React58.createElement(
            SvgIcon,
            {
              name: isOpened ? "DownSolid" : "RightArrow",
              width: normalize(15),
              height: normalize(15)
            }
          )));
        },
        renderItem: (selectedItem, index, isSelected, onItemPress) => {
          return /* @__PURE__ */ React58.createElement(
            TouchableOpacity23,
            {
              key: "item_" + index,
              onPress: () => {
                onItemPress(selectedItem, index);
              },
              activeOpacity: 0.7
            },
            /* @__PURE__ */ React58.createElement(View46, { style: styles42.single_item }, /* @__PURE__ */ React58.createElement(
              Text35,
              {
                style: {
                  color: isSelected ? Color_default.bot_blue : Color_default.text_color,
                  fontSize: normalize(14)
                }
              },
              selectedItem?.title
            )),
            /* @__PURE__ */ React58.createElement(View46, { style: styles42.line })
          );
        }
      }
    );
  };
  render() {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const btnTheme = getButtonTheme(this.props?.theme);
    return /* @__PURE__ */ React58.createElement(View46, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.props.payload && /* @__PURE__ */ React58.createElement(
      View46,
      {
        style: {
          backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR,
          padding: 5,
          borderRadius: 8
        }
      },
      this.props.payload?.label && /* @__PURE__ */ React58.createElement(
        BotText,
        {
          text: this.props.payload?.label?.trim(),
          isFilterApply: true,
          isLastMsz: !this.isViewDisable(),
          theme: this.props.theme
        }
      ),
      /* @__PURE__ */ React58.createElement(
        View46,
        {
          style: {
            marginTop: normalize(isIOS ? 10 : 10),
            marginBottom: normalize(isIOS ? 10 : 10)
          }
        },
        this.renderDropdownNewDesign()
      ),
      /* @__PURE__ */ React58.createElement(View46, { style: styles42.btn_main }, /* @__PURE__ */ React58.createElement(
        TouchableOpacity23,
        {
          style: [
            styles42.btn_con,
            {
              backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR
            },
            this.isViewDisable() && {
              backgroundColor: btnTheme?.ACTIVE_BG_COLOR
            }
          ],
          onPress: () => {
            const item = this.state.item;
            if (!item) {
              return;
            }
            this.props.onListItemClick(
              this.props.payload.template_type,
              {
                title: item?.title,
                payload: item?.value,
                type: "postback"
              }
            );
          }
        },
        /* @__PURE__ */ React58.createElement(
          Text35,
          {
            style: {
              color: this.isViewDisable() ? btnTheme?.INACTIVE_TXT_COLOR : bubbleTheme.BUBBLE_RIGHT_TEXT_COLOR,
              fontSize: normalize(14)
            }
          },
          "Submit"
        )
      ))
    ));
  }
};
var styles42 = StyleSheet40.create({
  btn_text: {
    padding: 10,
    flex: 1,
    color: Color_default.text_color,
    fontSize: normalize(14)
  },
  btn_main: { marginTop: 10, marginBottom: 5 },
  btn_con: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center"
  },
  calendar: {
    backgroundColor: Color_default.white,
    width: windowWidth16 / 4 * 3,
    height: normalize(45),
    borderRadius: normalize(8),
    borderWidth: StyleSheet40.hairlineWidth,
    borderColor: Color_default.black,
    marginTop: normalize(5),
    marginBottom: normalize(5),
    justifyContent: "center"
    //marginHorizontal: normalize(10),
  },
  calendar1: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  single_item: {
    //padding: 10,
    height: normalize(45),
    backgroundColor: Color_default.white,
    width: windowWidth16 / 4 * 3,
    alignItems: "flex-start",
    justifyContent: "center",
    //marginBottom: 10,
    paddingHorizontal: 10
  },
  line: {
    height: StyleSheet40.hairlineWidth,
    width: "100%",
    backgroundColor: Color_default.sub_text_color
  }
});

// bot-sdk/templates/FeedbackTemplate.tsx
init_esm_shims();
import * as React60 from "react";
init_Color();
import {
  Dimensions as Dimensions23,
  StyleSheet as StyleSheet42,
  Text as Text36,
  TouchableOpacity as TouchableOpacity25,
  View as View48
} from "react-native";
import Svg10, { Path as Path9 } from "react-native-svg";

// bot-sdk/components/CustomRatingBar.tsx
init_esm_shims();
import React59, { useState as useState2 } from "react";
import { View as View47, TouchableOpacity as TouchableOpacity24, StyleSheet as StyleSheet41 } from "react-native";
var CustomRatingBar = ({
  initialRating = 0,
  direction = "horizontal",
  allowHalfRating = false,
  itemCount = 5,
  itemPadding = 4,
  itemBuilder,
  ratingElement,
  onRatingUpdate
}) => {
  const [currentRating, setCurrentRating] = useState2(initialRating);
  const handlePress = (index) => {
    const newRating = index + 1;
    setCurrentRating(newRating);
    onRatingUpdate?.(newRating);
  };
  const renderRatingItem = (index) => {
    if (itemBuilder) {
      return /* @__PURE__ */ React59.createElement(
        TouchableOpacity24,
        {
          key: index,
          onPress: () => handlePress(index),
          style: [styles43.itemContainer, { padding: itemPadding }]
        },
        itemBuilder(index)
      );
    }
    if (ratingElement) {
      const isSelected = index < currentRating;
      const isHalfSelected = allowHalfRating && index + 0.5 === currentRating;
      let element = ratingElement.empty;
      if (isSelected) {
        element = ratingElement.full;
      } else if (isHalfSelected) {
        element = ratingElement.half;
      }
      return /* @__PURE__ */ React59.createElement(
        TouchableOpacity24,
        {
          key: index,
          onPress: () => handlePress(index),
          style: [styles43.itemContainer, { padding: itemPadding }]
        },
        element
      );
    }
    return null;
  };
  return /* @__PURE__ */ React59.createElement(
    View47,
    {
      style: [
        styles43.container,
        direction === "vertical" ? styles43.vertical : styles43.horizontal
      ]
    },
    Array.from({ length: itemCount }, (_, index) => renderRatingItem(index))
  );
};
var styles43 = StyleSheet41.create({
  container: {
    alignItems: "center"
  },
  horizontal: {
    flexDirection: "row"
  },
  vertical: {
    flexDirection: "column"
  },
  itemContainer: {
    alignItems: "center",
    justifyContent: "center"
  }
});

// bot-sdk/templates/FeedbackTemplate.tsx
init_helpers();
var windowWidth17 = Dimensions23.get("window").width;
var width4 = windowWidth17 * 0.8;
var FeedbackTypes = {
  star: "star",
  CSAT: "CSAT",
  NPS: "NPS",
  THUMBS_UP_DOWN: "ThumbsUpDown"
};
var ThumbsUpDown = [
  {
    icon: "Like",
    bg: "#E2FBE8",
    color: "#16A34A"
  },
  {
    icon: "Unlike",
    bg: "#FCF2F2",
    color: "#DC2626"
  }
];
var FeedbackTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      rating: 0,
      selectedThumbIndex: -1
    };
    if (this.props.onBottomSheetClose) {
      width4 = windowWidth17 * 0.9;
    } else {
      width4 = windowWidth17 * 0.8;
    }
  }
  // SVG Star Components
  renderFullStar = (size, color) => /* @__PURE__ */ React60.createElement(Svg10, { width: size, height: size, viewBox: "0 0 24 24" }, /* @__PURE__ */ React60.createElement(
    Path9,
    {
      d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
      fill: color
    }
  ));
  renderHalfStar = (size, color) => /* @__PURE__ */ React60.createElement(Svg10, { width: size, height: size, viewBox: "0 0 24 24" }, /* @__PURE__ */ React60.createElement(
    Path9,
    {
      d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
      fill: "none",
      stroke: color,
      strokeWidth: "2"
    }
  ), /* @__PURE__ */ React60.createElement(
    Path9,
    {
      d: "M12 2v15.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
      fill: color
    }
  ));
  renderEmptyStar = (size, color) => /* @__PURE__ */ React60.createElement(Svg10, { width: size, height: size, viewBox: "0 0 24 24" }, /* @__PURE__ */ React60.createElement(
    Path9,
    {
      d: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
      fill: "none",
      stroke: color,
      strokeWidth: "2"
    }
  ));
  // SVG Emoji Components  
  renderSadFace = (size, color) => /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: size, color } }, "\u{1F61E}");
  renderNeutralFace = (size, color) => /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: size, color } }, "\u{1F610}");
  renderHappyFace = (size, color) => /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: size, color } }, "\u{1F60A}");
  renderFeedbackView = (viewType) => {
    switch (viewType) {
      case FeedbackTypes.star:
        return this.renderStarViewFeedback();
      case FeedbackTypes.CSAT:
        return this.renderEmojiViewFeedback();
      case FeedbackTypes.THUMBS_UP_DOWN:
        return this.renderThumbsUpDownFeedback();
      default:
        return this.renderPendingFeedback(viewType);
    }
  };
  renderPendingFeedback = (viewType) => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React60.createElement(
      View48,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles44.container, { width: width4, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color_default.black }]
      },
      this.props.payload?.text && /* @__PURE__ */ React60.createElement(Text36, { style: styles44.title }, this.props.payload?.text),
      /* @__PURE__ */ React60.createElement(View48, { style: { marginTop: 10, marginBottom: 10 } }, /* @__PURE__ */ React60.createElement(View48, null, /* @__PURE__ */ React60.createElement(Text36, null, 'The feedback template view type "' + viewType + '" is pending')))
    );
  };
  renderEmojiViewFeedback = () => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React60.createElement(
      View48,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles44.container, { width: width4, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color_default.black }]
      },
      /* @__PURE__ */ React60.createElement(Text36, { style: styles44.title }, this.props.payload?.text),
      /* @__PURE__ */ React60.createElement(View48, { style: { marginTop: 10, marginBottom: 10 } }, /* @__PURE__ */ React60.createElement(
        CustomRatingBar,
        {
          initialRating: 0,
          itemCount: 5,
          itemPadding: 4,
          itemBuilder: (index) => {
            switch (index) {
              case 0:
                return /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: 40 } }, "\u{1F621}");
              case 1:
                return /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: 40 } }, "\u{1F61E}");
              case 2:
                return /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: 40 } }, "\u{1F610}");
              case 3:
                return /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: 40 } }, "\u{1F60A}");
              case 4:
                return /* @__PURE__ */ React60.createElement(Text36, { style: { fontSize: 40 } }, "\u{1F60D}");
              default:
                return /* @__PURE__ */ React60.createElement(View48, null);
            }
          },
          onRatingUpdate: (value) => {
            let starObjArray = this.props.payload?.starArrays.filter(
              (obj) => obj?.starId === value
            );
            let startObj = starObjArray?.[0] || null;
            if (startObj && startObj?.value) {
              if (this.props.onListItemClick) {
                setTimeout(() => {
                  this.props.onListItemClick(
                    this.props.payload.template_type,
                    {
                      title: startObj?.value + "",
                      type: "postback"
                    }
                  );
                }, 1e3);
              }
              if (this.props.onBottomSheetClose) {
                this.props.onBottomSheetClose();
              }
            }
          }
        }
      ))
    );
  };
  renderStarViewFeedback = () => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    let paddingHorizontal = this.props.onBottomSheetClose ? normalize(35) : normalize(25);
    return /* @__PURE__ */ React60.createElement(
      View48,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles44.container, { width: width4, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color_default.black }]
      },
      /* @__PURE__ */ React60.createElement(Text36, { style: styles44.title }, this.props.payload?.text),
      /* @__PURE__ */ React60.createElement(View48, { style: [styles44.rating_container, { paddingHorizontal }] }, /* @__PURE__ */ React60.createElement(
        CustomRatingBar,
        {
          initialRating: 0,
          direction: "horizontal",
          allowHalfRating: false,
          itemCount: 5,
          itemPadding: 4,
          ratingElement: {
            full: this.renderFullStar(40, "#F59E0B"),
            half: this.renderHalfStar(40, "#F59E0B"),
            empty: this.renderEmptyStar(40, "#a7b0be")
          },
          onRatingUpdate: (value) => {
            let starObjArray = this.props.payload?.starArrays.filter(
              (obj) => obj?.starId === value
            );
            let startObj = starObjArray?.[0] || null;
            if (startObj && startObj?.value) {
              if (this.props.onListItemClick) {
                setTimeout(() => {
                  this.props.onListItemClick(
                    this.props.payload.template_type,
                    {
                      title: startObj?.value + "",
                      type: "postback"
                    }
                  );
                }, 1e3);
              }
              if (this.props.onBottomSheetClose) {
                this.props.onBottomSheetClose();
              }
            }
          }
        }
      ))
    );
  };
  renderThumbsUpDownFeedback = () => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React60.createElement(
      View48,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles44.container, { width: width4, borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || Color_default.black }]
      },
      /* @__PURE__ */ React60.createElement(Text36, { style: [styles44.title1, {}] }, this.props.payload?.text),
      /* @__PURE__ */ React60.createElement(View48, { style: styles44.thumb_main }, this.props.payload?.thumpsUpDownArrays.map(
        (item, index) => {
          const isLiked = this.state.selectedThumbIndex === index;
          return /* @__PURE__ */ React60.createElement(
            TouchableOpacity25,
            {
              onPress: () => {
                this.setState({ selectedThumbIndex: index });
                if (this.props.onListItemClick) {
                  this.props.onListItemClick(
                    this.props.payload.template_type,
                    {
                      title: item?.value + "",
                      type: "postback",
                      ...item
                    }
                  );
                }
                if (this.props.onBottomSheetClose) {
                  this.props.onBottomSheetClose();
                }
              },
              style: styles44.thumb_item_main
            },
            /* @__PURE__ */ React60.createElement(
              View48,
              {
                style: [
                  styles44.thumb_item,
                  { backgroundColor: isLiked ? ThumbsUpDown[index % 2].color : ThumbsUpDown[index % 2].bg }
                ]
              },
              /* @__PURE__ */ React60.createElement(
                SvgIcon,
                {
                  name: ThumbsUpDown[index % 2].icon,
                  width: normalize(22),
                  height: normalize(22),
                  color: isLiked ? "#ffffff" : ThumbsUpDown[index % 2].color
                }
              ),
              /* @__PURE__ */ React60.createElement(
                Text36,
                {
                  style: [
                    styles44.thumb_text,
                    { color: isLiked ? "#ffffff" : ThumbsUpDown[index % 2].color }
                  ]
                },
                item?.reviewText
              )
            )
          );
        }
      ))
    );
  };
  render() {
    let viewType = this.props.payload?.view;
    return /* @__PURE__ */ React60.createElement(View48, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.renderFeedbackView(viewType));
  }
};
var styles44 = StyleSheet42.create({
  thumb_text: {
    fontSize: normalize(12),
    marginLeft: 2,
    fontFamily: "inter"
  },
  thumb_item: {
    padding: 10,
    margin: 7,
    flexDirection: "row",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    flex: 1
  },
  thumb_item_main: {
    flexShrink: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  thumb_main: {
    marginTop: 10,
    marginBottom: 10,
    flexDirection: "row"
  },
  rating_container: {
    flexShrink: 1,
    marginTop: normalize(10),
    paddingVertical: normalize(10),
    borderRadius: 6,
    alignSelf: "center",
    backgroundColor: "#EEF2F6"
  },
  title: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    color: Color_default.text_color,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "800"
  },
  title1: {
    color: Color_default.text_color,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "500",
    fontSize: TEMPLATE_STYLE_VALUES.SUB_TEXT_SIZE
  },
  container: {
    marginBottom: 10,
    padding: 10,
    borderRadius: 6,
    borderWidth: StyleSheet42.hairlineWidth
    // borderColor removed - will be applied dynamically
  }
});

// bot-sdk/templates/FormTemplate.tsx
init_esm_shims();
import * as React61 from "react";
init_Color();
import {
  Dimensions as Dimensions24,
  StyleSheet as StyleSheet43,
  Text as Text37,
  TextInput,
  TouchableOpacity as TouchableOpacity26,
  View as View49
} from "react-native";
var windowWidth18 = Dimensions24.get("window").width;
var FormTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      inputText: void 0
    };
  }
  renderFormFields = (formFields) => {
    if (!formFields || formFields?.length === 0) {
      return /* @__PURE__ */ React61.createElement(React61.Fragment, null);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const Wrapper = this.state.inputText ? TouchableOpacity26 : View49;
    return /* @__PURE__ */ React61.createElement(View49, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, formFields.map((form) => {
      return /* @__PURE__ */ React61.createElement(View49, null, /* @__PURE__ */ React61.createElement(Text37, { style: styles45.lable }, form?.label), /* @__PURE__ */ React61.createElement(
        TextInput,
        {
          editable: !this.isViewDisable(),
          maxLength: 50,
          numberOfLines: 1,
          textContentType: form?.type === "text" ? "none" : "password",
          secureTextEntry: form?.type !== "text",
          autoCorrect: false,
          style: [styles45.input, {}],
          placeholder: form?.placeholder,
          placeholderTextColor: "#e4e5eb",
          autoCapitalize: "none",
          onChangeText: (text) => {
            if (text?.trim().length === 0) {
              this.setState({
                inputText: void 0
              });
            } else {
              this.setState({
                inputText: text
              });
            }
          }
        }
      ), form?.fieldButton && /* @__PURE__ */ React61.createElement(
        Wrapper,
        {
          onPress: () => {
            if (!this.state?.inputText) {
              return;
            }
            let title = "";
            const length = this.state?.inputText?.length || 0;
            for (let i = 0; i < length; i++) {
              title = title + "*";
            }
            if (form?.type === "text") {
              title = this.state?.inputText;
            }
            this.props.onListItemClick(
              this.props.payload.template_type,
              {
                title,
                payload: this.state?.inputText,
                type: "postback"
              }
            );
          },
          style: [
            styles45.button,
            {
              backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR || Color_default.button_blue
            }
          ]
        },
        /* @__PURE__ */ React61.createElement(Text37, { style: { color: bubbleTheme.BUBBLE_RIGHT_TEXT_COLOR || Color_default.white } }, form?.fieldButton?.title)
      ));
    }));
  };
  render() {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return this.props?.payload?.formFields ? /* @__PURE__ */ React61.createElement(
      View49,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles45.container, { backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR || "#e4e5eb" }]
      },
      /* @__PURE__ */ React61.createElement(Text37, { style: styles45.heading }, this.props?.payload?.heading),
      this.renderFormFields(this.props?.payload?.formFields)
    ) : /* @__PURE__ */ React61.createElement(React61.Fragment, null);
  }
};
var styles45 = StyleSheet43.create({
  button: {
    marginHorizontal: 10,
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center"
  },
  lable: {
    paddingHorizontal: 10,
    marginTop: 0,
    color: Color_default.black,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    letterSpacing: 0.2,
    marginBottom: 3
  },
  heading: {
    color: Color_default.black,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "500",
    padding: 10,
    letterSpacing: 0.2,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  container: {
    marginEnd: 10,
    borderRadius: 5,
    width: windowWidth18 / 4 * 3
  },
  input: {
    height: 40,
    borderColor: Color_default.gray,
    borderWidth: 1,
    backgroundColor: Color_default.white,
    paddingLeft: 8,
    marginBottom: 15,
    borderRadius: 5,
    letterSpacing: 0.2,
    marginHorizontal: 10
  }
});

// bot-sdk/templates/ClockTemplate.tsx
init_esm_shims();
import * as React62 from "react";
import { View as View50, Text as Text38, TouchableOpacity as TouchableOpacity27, StyleSheet as StyleSheet44 } from "react-native";
init_Color();
init_helpers();
var ClockTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      isShowTime: false
    };
  }
  componentDidMount() {
    setTimeout(() => {
      if (!this.isViewDisable()) {
        this.setState({
          isShowTime: true
        });
      }
    }, 1e3);
  }
  handleConfirm = (date) => {
    const time = this.getCurrentTime(date);
    this.setState(
      {
        isShowTime: false,
        isClickCancel: false
      },
      () => {
        setTimeout(() => {
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              this.props.payload.template_type,
              {
                title: time,
                type: "postback"
              }
            );
          }
        }, 500);
      }
    );
  };
  getCurrentTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };
  handleCancel = () => {
    this.setState({
      isShowTime: false,
      isClickCancel: true
    });
  };
  render() {
    const btheme = getButtonTheme(this.props?.theme);
    return /* @__PURE__ */ React62.createElement(View50, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, this.props.payload && /* @__PURE__ */ React62.createElement(View50, null, this.props.payload?.title && /* @__PURE__ */ React62.createElement(
      BotText,
      {
        text: this.props.payload?.title?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), this.state.isClickCancel && /* @__PURE__ */ React62.createElement(View50, null, /* @__PURE__ */ React62.createElement(
      TouchableOpacity27,
      {
        disabled: this.isViewDisable(),
        style: [
          styles46.btn_main,
          this.isViewDisable() && {
            backgroundColor: btheme?.INACTIVE_BG_COLOR
          }
        ],
        onPress: () => {
          this.setState({
            isShowTime: true
          });
        }
      },
      /* @__PURE__ */ React62.createElement(
        Text38,
        {
          style: [
            { padding: 8 },
            {
              color: this.isViewDisable() ? btheme?.INACTIVE_TXT_COLOR : Color_default.white,
              fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
            }
          ]
        },
        "Open clock"
      )
    )), /* @__PURE__ */ React62.createElement(
      CustomDateTimePickerModal_default,
      {
        isVisible: this.state.isShowTime,
        mode: "time",
        date: /* @__PURE__ */ new Date(),
        onConfirm: this.handleConfirm,
        onCancel: this.handleCancel,
        is24Hour: false
      }
    )));
  }
};
var styles46 = StyleSheet44.create({
  btn_main: {
    backgroundColor: Color_default.button_blue,
    width: normalize(100),
    alignItems: "center",
    borderRadius: 5
  }
});

// bot-sdk/templates/ListWidgetTemplate.tsx
init_esm_shims();
import * as React64 from "react";
import {
  View as View52,
  Text as Text40,
  Dimensions as Dimensions25,
  StyleSheet as StyleSheet46,
  ImageBackground as ImageBackground5,
  TouchableOpacity as TouchableOpacity29,
  Image as Image12
} from "react-native";
init_helpers();
init_Color();

// bot-sdk/components/ListWidgetButtonsView.tsx
init_esm_shims();
init_RenderImage();
init_helpers();
import React63 from "react";
import { StyleSheet as StyleSheet45, Text as Text39, TouchableOpacity as TouchableOpacity28, View as View51, Modal as Modal6 } from "react-native";
var ListWidgetButtonsView = class extends React63.Component {
  constructor(props) {
    super(props);
    this.state = {
      showBtnPopover: false
    };
  }
  renderButtonsView = (buttonsLayout, buttons) => {
    if (!buttons || buttons?.length === 0) {
      return /* @__PURE__ */ React63.createElement(React63.Fragment, null);
    }
    const limitCount = buttonsLayout?.displayLimit?.count;
    let dButtons = buttons.slice(0, limitCount || buttons?.length);
    const bStyle = buttonsLayout?.style || "float";
    const lCount = limitCount ? limitCount : 0;
    if (buttons?.length > lCount) {
      dButtons = [
        ...dButtons,
        {
          isMoreButton: true
        }
      ];
    }
    return /* @__PURE__ */ React63.createElement(
      View51,
      {
        style: [
          { marginBottom: 5 },
          bStyle !== "fitToWidth" && styles47.btn_main2
        ]
      },
      dButtons.map((btn, index) => {
        return /* @__PURE__ */ React63.createElement(
          View51,
          {
            style: [bStyle !== "fitToWidth" && { marginEnd: 10 }],
            key: index + "_" + index
          },
          btn?.isMoreButton ? this.renderMoreButton(buttons, index) : this.renderButtonView(btn)
        );
      })
    );
  };
  renderMoreButton = (buttons, index) => {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React63.createElement(React63.Fragment, null, /* @__PURE__ */ React63.createElement(
      TouchableOpacity28,
      {
        style: [styles47.popover_main],
        onPress: () => {
          this.setState({
            showBtnPopover: true
          });
        }
      },
      /* @__PURE__ */ React63.createElement(
        Text39,
        {
          style: [
            styles47.more_text,
            {
              color: bubbleTheme.BUBBLE_RIGHT_BG_COLOR,
              fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
            }
          ]
        },
        "...More"
      )
    ), /* @__PURE__ */ React63.createElement(
      Modal6,
      {
        visible: this.state.showBtnPopover,
        transparent: true,
        onRequestClose: () => {
          this.setState({
            showBtnPopover: false
          });
        }
      },
      /* @__PURE__ */ React63.createElement(
        TouchableOpacity28,
        {
          style: styles47.modalBackdrop,
          onPress: () => {
            this.setState({
              showBtnPopover: false
            });
          },
          activeOpacity: 1
        },
        /* @__PURE__ */ React63.createElement(View51, { style: styles47.modalContent }, buttons.map((btn, index2) => {
          return /* @__PURE__ */ React63.createElement(View51, { style: {}, key: index2 + "_" + index2 }, this.renderButtonView(btn, () => {
            this.setState({
              showBtnPopover: false
            });
          }));
        }))
      )
    ));
  };
  renderButtonView = (btn, onBtnPress) => {
    if (!btn) {
      return /* @__PURE__ */ React63.createElement(React63.Fragment, null);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React63.createElement(
      TouchableOpacity28,
      {
        onPress: () => {
          onBtnPress?.();
          if (!btn?.isMoreButton) {
            this.props.onListItemClick(
              this.props.payload?.template_type.trim(),
              btn
            );
          }
        },
        style: styles47.btn_sub
      },
      /* @__PURE__ */ React63.createElement(View51, { style: styles47.btn_sub2 }, /* @__PURE__ */ React63.createElement(View51, { style: { marginRight: 5 } }, /* @__PURE__ */ React63.createElement(
        RenderImage_default,
        {
          image: btn?.image?.image_src,
          width: 15,
          height: 15
        }
      )), /* @__PURE__ */ React63.createElement(
        Text39,
        {
          style: [
            styles47.btn_title,
            {
              color: bubbleTheme.BUBBLE_RIGHT_BG_COLOR,
              fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
            }
          ]
        },
        btn?.title || btn?.text
      ))
    );
  };
  render() {
    return this.renderButtonsView(this.props.buttonsLayout, this.props.buttons);
  }
};
var styles47 = StyleSheet45.create({
  btn_title: {
    color: "#4741fa",
    fontSize: normalize(13)
  },
  btn_sub2: { flexDirection: "row", alignSelf: "center" },
  btn_sub: {
    padding: 10,
    borderRadius: 5,
    backgroundColor: "rgba(71, 65, 250, 0.13)",
    // flexShrink: 1,
    marginBottom: 10
    //marginEnd: 10,
  },
  btn_main: {
    marginTop: 5,
    padding: 10,
    minWidth: normalize(150)
    // justifyContent: 'center',
    //alignItems: 'center',
  },
  more_text: {
    color: "#4741fa",
    //flexShrink: 1,
    fontSize: normalize(13)
  },
  btn_main2: {
    flexDirection: "row",
    flexShrink: 1,
    flexWrap: "wrap"
  },
  opt_title_con: { padding: 10, margin: 10 },
  popover_main: {
    paddingLeft: 15,
    paddingTop: 10,
    //paddingBottom: 10,
    marginRight: -5,
    //backgroundColor: 'yellow',
    padding: 10,
    borderRadius: 5,
    backgroundColor: "rgba(71, 65, 250, 0.13)",
    minWidth: normalize(60),
    marginBottom: 10,
    alignItems: "center"
  },
  image: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: "stretch",
    margin: 0
  },
  value_image: {
    height: normalize(22),
    width: normalize(22),
    resizeMode: "stretch",
    borderRadius: 3,
    margin: 0
  },
  btn_image: {
    height: normalize(15),
    width: normalize(15),
    resizeMode: "stretch",
    borderRadius: 3,
    margin: 0
  },
  image_view: {
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginTop: 10,
    //alignSelf: 'center',
    height: normalize(55),
    width: normalize(55)
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center"
  },
  modalContent: {
    backgroundColor: "white",
    margin: 20,
    borderRadius: 8,
    padding: 10,
    maxHeight: "70%"
  }
});

// bot-sdk/templates/ListWidgetTemplate.tsx
init_assets();
var windowWidth19 = Dimensions25.get("window").width;
var ValueTypes = {
  BUTTON: "button",
  MENU: "menu",
  TEXT: "text",
  URL: "url",
  IMAGE: "image"
};
var ListWidgetTemplate = class extends BaseView_default {
  placeholderImage;
  btheme;
  popoverRef;
  constructor(props) {
    super(props);
    this.state = {
      showPopover: false,
      showBtnPopover: false
    };
    this.btheme = getButtonTheme(this.props?.theme);
    this.placeholderImage = placeholder.image;
  }
  renderValueTypeComponent = (value, index, buttonsLayout) => {
    if (!value || !value?.type) {
      return /* @__PURE__ */ React64.createElement(React64.Fragment, null);
    }
    const type = value?.type;
    switch (type) {
      case ValueTypes.BUTTON:
        return /* @__PURE__ */ React64.createElement(View52, null, /* @__PURE__ */ React64.createElement(TouchableOpacity29, { style: styles48.values_btn_main }, /* @__PURE__ */ React64.createElement(
          Text40,
          {
            style: [
              styles48.values_btn_title,
              {
                fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
              }
            ]
          },
          value?.title || value?.text
        )));
      case ValueTypes.MENU:
        if (buttonsLayout) {
          buttonsLayout = {
            ...buttonsLayout,
            displayLimit: {
              count: value?.menu.length
            }
          };
        }
        return /* @__PURE__ */ React64.createElement(
          LazyPopover_default,
          {
            key: index + " " + index,
            ref: (ref) => this.popoverRef = ref,
            onRequestClose: () => {
              this.setState({
                showPopover: false
              });
            },
            isVisible: this.state.showPopover,
            from: /* @__PURE__ */ React64.createElement(
              TouchableOpacity29,
              {
                style: styles48.popover_main,
                onPress: () => {
                  this.setState({
                    showPopover: true
                  });
                }
              },
              /* @__PURE__ */ React64.createElement(
                SvgIcon,
                {
                  name: "ThreeDots",
                  width: normalize(18),
                  height: normalize(18)
                }
              )
            )
          },
          /* @__PURE__ */ React64.createElement(View52, { style: { margin: 10 } }, /* @__PURE__ */ React64.createElement(
            ListWidgetButtonsView,
            {
              buttonsLayout,
              buttons: value?.menu,
              theme: this.props.theme,
              payload: this.props.payload,
              onListItemClick: this.props.onListItemClick
            }
          ))
        );
      case ValueTypes.TEXT:
        return /* @__PURE__ */ React64.createElement(View52, null, /* @__PURE__ */ React64.createElement(
          Text40,
          {
            style: {
              color: Color_default.text_color,
              fontSize: normalize(13),
              fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
            }
          },
          value?.title || value?.text
        ));
      case ValueTypes.URL:
        return /* @__PURE__ */ React64.createElement(View52, null, /* @__PURE__ */ React64.createElement(TouchableOpacity29, { style: styles48.url_main }, /* @__PURE__ */ React64.createElement(
          Text40,
          {
            style: [
              styles48.url_text,
              {
                fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
              }
            ]
          },
          value?.title || value?.text
        )));
      case ValueTypes.IMAGE:
        return /* @__PURE__ */ React64.createElement(View52, null, /* @__PURE__ */ React64.createElement(
          Image12,
          {
            source: { uri: value?.image?.image_src },
            style: styles48.value_image,
            onError: this.handleImageError
          }
        ));
    }
    return /* @__PURE__ */ React64.createElement(React64.Fragment, null);
  };
  handleImageError = () => {
  };
  renderDetailsView = (details) => {
    if (!details || details?.length === 0) {
      return /* @__PURE__ */ React64.createElement(React64.Fragment, null);
    }
    return /* @__PURE__ */ React64.createElement(View52, { style: { marginTop: 5, marginBottom: 5 } }, details?.map((item, _index) => {
      return /* @__PURE__ */ React64.createElement(View52, { style: { flexDirection: "row", marginBottom: 10 } }, /* @__PURE__ */ React64.createElement(View52, { style: { marginRight: 5 } }, /* @__PURE__ */ React64.createElement(
        Image12,
        {
          source: { uri: item?.image?.image_src },
          style: styles48.value_image,
          onError: this.handleImageError
        }
      )), /* @__PURE__ */ React64.createElement(
        Text40,
        {
          style: {
            color: this.btheme?.ACTIVE_TXT_COLOR,
            fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter",
            fontSize: normalize(12),
            flexShrink: 1
          }
        },
        item?.description
      ));
    }));
  };
  renderElements = (elements) => {
    if (!elements || elements?.length === 0) {
      return /* @__PURE__ */ React64.createElement(React64.Fragment, null);
    }
    return /* @__PURE__ */ React64.createElement(View52, null, elements?.map((item, index) => {
      return /* @__PURE__ */ React64.createElement(View52, { key: index + "__" }, /* @__PURE__ */ React64.createElement(View52, { style: styles48.ele_main }), /* @__PURE__ */ React64.createElement(View52, { style: { flexDirection: "row" } }, item?.image?.image_src && /* @__PURE__ */ React64.createElement(View52, { style: { marginRight: 10 } }, /* @__PURE__ */ React64.createElement(
        ImageBackground5,
        {
          style: styles48.image_view,
          source: this.placeholderImage
        },
        /* @__PURE__ */ React64.createElement(
          Image12,
          {
            source: { uri: item?.image?.image_src },
            style: styles48.image,
            onError: this.handleImageError
          }
        )
      )), /* @__PURE__ */ React64.createElement(
        View52,
        {
          style: [
            styles48.title_main,
            item?.value?.layout?.align && {
              alignItems: item?.value?.layout?.align
            }
          ]
        },
        /* @__PURE__ */ React64.createElement(
          Text40,
          {
            style: [
              {
                color: this.btheme?.ACTIVE_TXT_COLOR,
                fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter",
                fontSize: normalize(16)
              }
            ]
          },
          item?.title
        ),
        /* @__PURE__ */ React64.createElement(
          Text40,
          {
            style: [
              {
                color: this.btheme?.ACTIVE_TXT_COLOR,
                fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter",
                fontSize: normalize(14)
              }
            ]
          },
          item?.subtitle
        )
      ), this.renderValueTypeComponent(
        item?.value,
        index,
        item?.buttonsLayout
      )), this.renderDetailsView(item?.details), item?.buttons && /* @__PURE__ */ React64.createElement(
        ListWidgetButtonsView,
        {
          buttonsLayout: item?.buttonsLayout,
          buttons: item?.buttons,
          theme: this.props.theme,
          payload: this.props.payload,
          onListItemClick: this.props.onListItemClick
        }
      ));
    }));
  };
  render() {
    return /* @__PURE__ */ React64.createElement(
      View52,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: styles48.mainContainer
      },
      /* @__PURE__ */ React64.createElement(View52, { style: { marginBottom: 5 } }, this.props.payload?.title && /* @__PURE__ */ React64.createElement(
        Text40,
        {
          style: [
            styles48.main_title,
            {
              color: this.btheme?.ACTIVE_TXT_COLOR,
              fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter"
            }
          ]
        },
        this.props.payload?.title
      ), this.props.payload?.description && /* @__PURE__ */ React64.createElement(
        Text40,
        {
          style: [
            {
              color: this.btheme?.ACTIVE_TXT_COLOR,
              fontFamily: this.props.theme?.v3?.body?.font?.family || "Inter",
              fontSize: normalize(14)
            }
          ]
        },
        this.props.payload?.description
      )),
      this.renderElements(this.props.payload?.elements)
    );
  }
};
var styles48 = StyleSheet46.create({
  main_title: {
    fontSize: normalize(17),
    fontWeight: "bold",
    letterSpacing: 0.1
  },
  title_main: { marginRight: 10, flex: 1, marginBottom: 10 },
  ele_main: {
    backgroundColor: "#A7A9BE",
    width: "100%",
    height: 1,
    marginTop: 5,
    marginBottom: 10
  },
  url_text: {
    color: "#4741fa",
    fontSize: normalize(11),
    textDecorationLine: "underline"
  },
  url_main: {
    paddingBottom: 15,
    paddingLeft: 10,
    borderRadius: 5
  },
  menu_image_main: {
    marginRight: 5,
    justifyContent: "center",
    alignItems: "center"
  },
  menu_main: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  values_btn_title: {
    color: "#4741fa",
    fontSize: normalize(13)
  },
  values_btn_main: {
    padding: 5,
    borderRadius: 5,
    backgroundColor: "rgba(71, 65, 250, 0.13)"
  },
  popover_main: {
    paddingLeft: 15,
    paddingTop: 10,
    //paddingBottom: 10,
    marginRight: -5
    //backgroundColor: 'yellow',
  },
  image: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: "stretch",
    margin: 0
  },
  value_image: {
    height: normalize(22),
    width: normalize(22),
    resizeMode: "stretch",
    borderRadius: 3,
    margin: 0
  },
  btn_image: {
    height: normalize(15),
    width: normalize(15),
    resizeMode: "stretch",
    borderRadius: 3,
    margin: 0
  },
  image_view: {
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginTop: 10,
    //alignSelf: 'center',
    height: normalize(55),
    width: normalize(55)
  },
  mainContainer: {
    flexDirection: "column",
    backgroundColor: "transparent",
    width: windowWidth19 / 4 * 3.2,
    borderRadius: 10,
    borderWidth: StyleSheet46.hairlineWidth,
    padding: 10,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR
  }
});

// bot-sdk/templates/AudioTemplate.tsx
init_esm_shims();
import React66 from "react";
import { Dimensions as Dimensions26, StyleSheet as StyleSheet48, View as View54 } from "react-native";

// bot-sdk/components/AudioPlayer.tsx
init_esm_shims();
import React65, { useEffect, useState as useState3, useRef } from "react";
import { View as View53, Text as Text41, TouchableOpacity as TouchableOpacity30, StyleSheet as StyleSheet47, Modal as Modal7, ActivityIndicator as ActivityIndicator3 } from "react-native";
import RNFS from "react-native-fs";
init_helpers();
import Toast from "react-native-toast-message";
var AudioPlayer = ({ audioUrl }) => {
  const { createSound, isLoading: soundLoading, loadError } = useLazySound();
  const [isPlaying, setIsPlaying] = useState3(false);
  const [duration, setDuration] = useState3(0);
  const [position, setPosition] = useState3(0);
  const [showMenu, setShowMenu] = useState3(false);
  const [soundReady, setSoundReady] = useState3(false);
  const soundRef = useRef(null);
  const intervalRef = useRef(null);
  useEffect(() => {
    loadSound();
    return () => {
      releaseSound();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [audioUrl]);
  useEffect(() => {
    return () => {
      releaseSound();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);
  const loadSound = async () => {
    try {
      setSoundReady(false);
      setPosition(0);
      setDuration(0);
      const sound = await createSound(audioUrl, "", (error) => {
        if (error) {
          console.log("Failed to load sound", error);
          Toast.show({
            type: "error",
            text1: "Audio Error",
            text2: "Failed to load audio file"
          });
          return;
        }
        if (sound) {
          setDuration(sound.getDuration() || 0);
          setSoundReady(true);
        }
      });
      soundRef.current = sound;
    } catch (error) {
      console.error("Error loading sound with lazy loading:", error);
      Toast.show({
        type: "error",
        text1: "Audio Unavailable",
        text2: "Sound module could not be loaded"
      });
    }
  };
  const releaseSound = () => {
    if (soundRef.current) {
      soundRef.current.release();
      soundRef.current = null;
    }
    setSoundReady(false);
    setIsPlaying(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  const togglePlayPause = () => {
    if (!soundRef.current || !soundReady) {
      Toast.show({
        type: "warning",
        text1: "Audio Not Ready",
        text2: "Please wait for audio to load"
      });
      return;
    }
    if (isPlaying) {
      soundRef.current.pause(() => {
        setIsPlaying(false);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      });
    } else {
      soundRef.current.play((success) => {
        if (success) {
          console.log("Playback finished");
        } else {
          console.log("Playback failed due to audio decoding errors");
          Toast.show({
            type: "error",
            text1: "Playback Failed",
            text2: "Could not play audio file"
          });
        }
        setIsPlaying(false);
        setPosition(0);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      });
      setIsPlaying(true);
      startTimer();
    }
  };
  const startTimer = () => {
    intervalRef.current = setInterval(() => {
      if (soundRef.current) {
        soundRef.current.getCurrentTime((seconds) => {
          setPosition(seconds);
        });
      }
    }, 500);
  };
  const onSeek = (value) => {
    if (soundRef.current) {
      soundRef.current.setCurrentTime(value);
      setPosition(value);
    }
  };
  const downloadFile = async () => {
    try {
      const fileName = audioUrl.split("/").pop();
      const destPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
      const exists = await RNFS.exists(destPath);
      if (exists) {
        Toast.show({ type: "info", position: "bottom", text1: "Already downloaded", text2: destPath });
        return;
      }
      await RNFS.downloadFile({
        fromUrl: audioUrl,
        toFile: destPath
      }).promise;
      Toast.show({ type: "success", position: "bottom", text1: "Downloaded", text2: destPath });
    } catch (err) {
      Toast.show({ type: "error", position: "bottom", text1: "Download failed!" });
    }
  };
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };
  const renderPopoverMenu = () => {
    return /* @__PURE__ */ React65.createElement(
      LazyPopover,
      {
        isVisible: showMenu,
        onRequestClose: () => setShowMenu(false),
        backgroundStyle: { backgroundColor: "rgba(0,0,0,0.1)" },
        from: /* @__PURE__ */ React65.createElement(TouchableOpacity30, { onPress: () => setShowMenu(true) }, /* @__PURE__ */ React65.createElement(
          SvgIcon,
          {
            name: "ThreeDots",
            width: normalize(18),
            height: normalize(18)
          }
        )),
        fallbackComponent: () => /* @__PURE__ */ React65.createElement(React65.Fragment, null, /* @__PURE__ */ React65.createElement(TouchableOpacity30, { onPress: () => setShowMenu(true) }, /* @__PURE__ */ React65.createElement(
          SvgIcon,
          {
            name: "ThreeDots",
            width: normalize(18),
            height: normalize(18)
          }
        )), showMenu && /* @__PURE__ */ React65.createElement(
          Modal7,
          {
            visible: showMenu,
            transparent: true,
            onRequestClose: () => setShowMenu(false),
            animationType: "fade"
          },
          /* @__PURE__ */ React65.createElement(
            TouchableOpacity30,
            {
              style: styles49.modalBackdrop,
              onPress: () => setShowMenu(false),
              activeOpacity: 1
            },
            /* @__PURE__ */ React65.createElement(View53, { style: styles49.menuContainer }, /* @__PURE__ */ React65.createElement(
              TouchableOpacity30,
              {
                style: styles49.menuItem,
                onPress: () => {
                  setShowMenu(false);
                  downloadFile();
                }
              },
              /* @__PURE__ */ React65.createElement(Text41, { style: styles49.menuItemText }, "Download")
            ))
          )
        ))
      },
      /* @__PURE__ */ React65.createElement(
        TouchableOpacity30,
        {
          style: styles49.menuItem,
          onPress: () => {
            setShowMenu(false);
            downloadFile();
          }
        },
        /* @__PURE__ */ React65.createElement(Text41, { style: styles49.menuItemText }, "Download")
      )
    );
  };
  if (soundLoading) {
    return /* @__PURE__ */ React65.createElement(View53, { style: styles49.loadingContainer }, /* @__PURE__ */ React65.createElement(ActivityIndicator3, { size: "small", color: "#4ECDC4" }), /* @__PURE__ */ React65.createElement(Text41, { style: styles49.loadingText }, "Loading audio..."));
  }
  if (loadError) {
    return /* @__PURE__ */ React65.createElement(View53, { style: styles49.errorContainer }, /* @__PURE__ */ React65.createElement(Text41, { style: styles49.errorText }, "Audio unavailable"), /* @__PURE__ */ React65.createElement(Text41, { style: styles49.errorSubText }, loadError));
  }
  return /* @__PURE__ */ React65.createElement(View53, { style: { flex: 1, padding: 4 } }, /* @__PURE__ */ React65.createElement(View53, { style: styles49.container }, /* @__PURE__ */ React65.createElement(
    TouchableOpacity30,
    {
      onPress: togglePlayPause,
      disabled: !soundReady || soundLoading,
      style: [
        styles49.playButton,
        (!soundReady || soundLoading) && styles49.playButtonDisabled
      ]
    },
    soundLoading ? /* @__PURE__ */ React65.createElement(ActivityIndicator3, { size: "small", color: "#4ECDC4" }) : /* @__PURE__ */ React65.createElement(
      SvgIcon,
      {
        name: isPlaying ? "Pause" : "Play",
        width: normalize(22),
        height: normalize(22),
        color: soundReady ? void 0 : "#CCCCCC"
      }
    )
  ), /* @__PURE__ */ React65.createElement(Text41, { style: [styles49.timeText, !soundReady && styles49.textDisabled] }, formatTime(position), "/", formatTime(duration)), /* @__PURE__ */ React65.createElement(
    LazySlider,
    {
      style: styles49.slider,
      minimumValue: 0,
      maximumValue: duration,
      value: position,
      onSlidingComplete: onSeek,
      disabled: !soundReady,
      minimumTrackTintColor: soundReady ? "#4ECDC4" : "#CCCCCC",
      maximumTrackTintColor: "#E0E0E0"
    }
  ), renderPopoverMenu()));
};
var styles49 = StyleSheet47.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 2,
    flexDirection: "row",
    alignItems: "center"
  },
  playButton: {
    padding: 4
  },
  playButtonDisabled: {
    opacity: 0.5
  },
  slider: {
    flex: 1,
    marginHorizontal: 8
  },
  timeText: {
    marginVertical: 5,
    marginHorizontal: 5,
    fontSize: normalize(12),
    color: "#000"
  },
  textDisabled: {
    color: "#CCCCCC"
  },
  loadingContainer: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  loadingText: {
    marginLeft: 8,
    fontSize: normalize(12),
    color: "#666",
    fontStyle: "italic"
  },
  errorContainer: {
    padding: 16,
    backgroundColor: "#ffebee",
    borderRadius: 12,
    elevation: 2,
    alignItems: "center",
    justifyContent: "center"
  },
  errorText: {
    fontSize: normalize(14),
    color: "#c62828",
    fontWeight: "500",
    textAlign: "center"
  },
  errorSubText: {
    fontSize: normalize(12),
    color: "#e57373",
    textAlign: "center",
    marginTop: 4
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end"
  },
  menuContainer: {
    backgroundColor: "white",
    margin: 20,
    borderRadius: 8,
    padding: 0
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  menuItemText: {
    fontSize: normalize(14),
    color: "#000"
  }
});
var AudioPlayer_default = AudioPlayer;

// bot-sdk/templates/AudioTemplate.tsx
var windowWidth20 = Dimensions26.get("window").width;
var AudioTemplate = class extends BaseView_default {
  intervalId;
  constructor(props) {
    super(props);
    this.state = { isPlaying: false };
  }
  render() {
    const url = this.props.payload?.audioUrl;
    const bubbleTheme = getBubbleTheme(this.props.theme);
    const isDisable = this.isViewDisable();
    return /* @__PURE__ */ React66.createElement(View54, { pointerEvents: isDisable ? "none" : "auto" }, this.props.payload?.text && /* @__PURE__ */ React66.createElement(View54, { style: { marginBottom: 10 } }, /* @__PURE__ */ React66.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    )), url && /* @__PURE__ */ React66.createElement(View54, { style: [styles50.container] }, /* @__PURE__ */ React66.createElement(
      AudioPlayer_default,
      {
        audioUrl: url
      }
    )));
  }
};
var styles50 = StyleSheet48.create({
  container: {
    flexDirection: "row",
    width: windowWidth20 * 0.8,
    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    // Android shadow
    elevation: 4
  }
});

// bot-sdk/templates/VideoTemplate.tsx
init_esm_shims();
import * as React67 from "react";
import { createRef as createRef2 } from "react";
init_helpers();
import {
  Dimensions as Dimensions27,
  Platform as Platform10,
  StyleSheet as StyleSheet49,
  View as View55
} from "react-native";
import Video from "react-native-video";
var WIDTH7 = Dimensions27.get("window").width;
var VideoTemplate = class extends BaseView_default {
  videoRef = createRef2();
  dur;
  constructor(props) {
    super(props);
    this.state = {
      myVideoRef: null,
      duration: 0,
      url: this.props?.payload?.videoUrl || "https://www.w3schools.com/html/mov_bbb.mp4",
      currentTime: 0
    };
  }
  componentDidUpdate(_prevProps, _snapshot) {
    if (this.isViewDisable() && this.state.url) {
      this.setState({ url: void 0 });
      this.videoRef?.current?.seek?.(0);
    }
  }
  onLoad = (data) => {
    this.setState({ duration: data.duration });
    this.dur = data.duration;
  };
  onProgress = (data) => {
    this.setState({ currentTime: data.currentTime });
  };
  renderPlayerView = () => {
    return /* @__PURE__ */ React67.createElement(View55, { pointerEvents: this.isViewDisable() ? "none" : "auto" }, /* @__PURE__ */ React67.createElement(
      Video,
      {
        ref: this.videoRef,
        source: { uri: this.state.url },
        style: styles51.video,
        controls: true,
        resizeMode: "contain",
        onLoad: this.onLoad,
        onProgress: this.onProgress
      }
    ));
  };
  render() {
    return /* @__PURE__ */ React67.createElement(View55, null, this.props.payload && /* @__PURE__ */ React67.createElement(View55, null, this.props.payload?.text && /* @__PURE__ */ React67.createElement(
      BotText,
      {
        text: this.props.payload?.text?.trim(),
        isFilterApply: true,
        isLastMsz: !this.isViewDisable(),
        theme: this.props.theme
      }
    ), this.renderPlayerView()));
  }
};
var styles51 = StyleSheet49.create({
  video: {
    width: WIDTH7 / 4 * 3.2,
    height: normalize(200),
    marginTop: Platform10.OS === "ios" ? 30 : 0,
    backgroundColor: "black"
  },
  timeText: {
    marginTop: 8,
    textAlign: "center",
    color: "#fff",
    fontSize: 14
  }
});

// bot-sdk/templates/Attachemnts.tsx
init_esm_shims();
import * as React69 from "react";
import {
  Text as Text42,
  View as View56,
  StyleSheet as StyleSheet50,
  Dimensions as Dimensions28,
  Platform as Platform11,
  TouchableOpacity as TouchableOpacity31
} from "react-native";
init_Color();
init_helpers();

// bot-sdk/utils/FileIcon.tsx
init_esm_shims();
init_helpers();
import * as React68 from "react";
import FontAwesome62 from "react-native-vector-icons/FontAwesome6";
var iconMappings = {
  txt: "file-lines",
  pdf: "file-pdf",
  doc: "file-word",
  docx: "file-word",
  xls: "file-excel",
  xlsx: "file-excel",
  ppt: "file-powerpoint",
  pptx: "file-powerpoint",
  jpg: "file-image",
  jpeg: "file-image",
  png: "file-image",
  gif: "file-image",
  mp3: "file-audio",
  mp4: "file-video",
  avi: "file-video",
  mov: "file-video",
  zip: "file-zipper",
  rar: "file-zipper",
  default: "file"
  // Default icon for unknown file types
};
var FileIcon = class extends React68.Component {
  getColor = (fileType) => {
    switch (fileType) {
      case "txt":
        return "#00f";
      case "pdf":
        return "#f00";
      case "doc":
      case "docx":
        return "#6495ED";
      case "xls":
      case "xlsx":
        return "#008000";
      case "ppt":
      case "pptx":
        return "#FF4500";
      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
        return "#FFA500";
      case "mp3":
        return "#800080";
      case "mp4":
      case "avi":
      case "mov":
        return "#FFD700";
      case "zip":
      case "rar":
        return "#808000";
      default:
        return "#000";
    }
  };
  renderIcon = (fileType) => {
    fileType = fileType?.toLowerCase?.()?.trim?.();
    let size = this.props.size || 45;
    const iconName = iconMappings[fileType] || iconMappings.default;
    const color = this.getColor(fileType);
    return /* @__PURE__ */ React68.createElement(FontAwesome62, { name: iconName, size: normalize(size), color });
  };
  render() {
    return this.renderIcon(this.props.fileType);
  }
};

// bot-sdk/templates/Attachemnts.tsx
var windowWidth21 = Dimensions28.get("window").width;
var FileViewer = null;
var RNFS2 = null;
var RNBlobUtil = null;
var loadNativeModules = () => {
  if (FileViewer && RNFS2 && RNBlobUtil) {
    return { FileViewer, RNFS: RNFS2, RNBlobUtil };
  }
  try {
    FileViewer = __require("react-native-file-viewer").default;
    RNFS2 = __require("react-native-fs").default;
    RNBlobUtil = __require("react-native-blob-util").default;
    return { FileViewer, RNFS: RNFS2, RNBlobUtil };
  } catch (error) {
    console.warn("File handling modules not available:", error);
    return { FileViewer: null, RNFS: null, RNBlobUtil: null };
  }
};
var imageFilesTypes = ["jpg", "jpeg", "png"];
var audioTypes = [
  "aac",
  "aiff",
  "amr",
  "flac",
  "m4a",
  "mp3",
  "ogg",
  "opus",
  "pcm",
  "wav",
  "wma"
];
var videoTypes2 = [
  "3g2",
  "3gp",
  "asf",
  "avi",
  "flv",
  "m4v",
  "mov",
  "mp4",
  "mpg",
  "rm",
  "srt",
  "swf",
  "vob",
  "wmv"
];
var Attachements = class extends BaseView_default {
  static contextType = ThemeContext;
  static propTypes = {
    payload: {},
    onListItemClick: void 0,
    onBottomSheetClose: void 0
  };
  nativeModules = null;
  constructor(props) {
    super(props);
    this.nativeModules = loadNativeModules();
  }
  getFileType = (fileName) => {
    if (!fileName) {
      return "";
    }
    try {
      let fileType = fileName?.slice?.(
        fileName?.lastIndexOf(".") + 1,
        fileName?.length
      );
      return fileType?.toLowerCase?.()?.trim?.();
    } catch (error) {
    }
    return "";
  };
  getMediaView = (media, fileType) => {
    if (!fileType) {
      return /* @__PURE__ */ React69.createElement(React69.Fragment, null);
    }
    if (imageFilesTypes.includes(fileType)) {
      return /* @__PURE__ */ React69.createElement(
        TouchableOpacity31,
        {
          onPress: () => {
            this.openFile(media?.uri);
          }
        },
        renderImage({
          image: media?.uri,
          iconShape: null,
          iconSize: null,
          width: windowWidth21 / 4 * 3,
          height: 200
        })
      );
    }
    if (videoTypes2.includes(fileType)) {
      return /* @__PURE__ */ React69.createElement(
        VideoTemplate,
        {
          payload: { videoUrl: media?.uri, isLastMessage: true },
          theme: this.props.theme
        }
      );
    }
    if (audioTypes.includes(fileType)) {
      return /* @__PURE__ */ React69.createElement(
        AudioTemplate,
        {
          payload: { audioUrl: media?.uri, isLastMessage: true },
          theme: this.props.theme
        }
      );
    }
    return /* @__PURE__ */ React69.createElement(
      TouchableOpacity31,
      {
        onPress: () => {
          this.handleOpenFile(media?.uri, fileType);
        }
      },
      /* @__PURE__ */ React69.createElement(FileIcon, { fileType, size: 45 })
    );
  };
  handleOpenFile = async (fileUri, fileType) => {
    if (!this.nativeModules.RNBlobUtil || !this.nativeModules.RNFS) {
      console.warn("File handling modules not available");
      return;
    }
    try {
      let localFilePath;
      if (Platform11.OS === "android" && fileUri.startsWith("content://")) {
        const blob = await this.nativeModules.RNBlobUtil.fs.readFile(fileUri, "base64");
        let temp = (/* @__PURE__ */ new Date()).getTime() + "_file.";
        const filePath = `${this.nativeModules.RNFS.DocumentDirectoryPath}/` + temp + fileType;
        await this.nativeModules.RNFS.writeFile(filePath, blob, "base64");
        localFilePath = filePath;
      } else {
        localFilePath = fileUri;
      }
      this.openFile(localFilePath);
    } catch (error) {
    }
  };
  openFile = (localFilePath) => {
    if (!localFilePath || !this.nativeModules.FileViewer) {
      console.warn("FileViewer not available or invalid file path");
      return;
    }
    this.nativeModules.FileViewer.open(localFilePath, {
      showOpenWithDialog: true,
      showAppsSuggestions: true
    }).then(() => {
    }).catch((error) => {
      console.log("Error opening the image:", error);
    });
  };
  renderAttachment = (payload) => {
    let attachments;
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    console.log("\u{1F4CE} Attachments - Processing payload:", JSON.stringify(payload, null, 2));
    let attachmentsList = null;
    if (payload?.payload?.attachments && Array.isArray(payload.payload.attachments)) {
      attachmentsList = payload.payload.attachments;
    } else if (payload?.attachments && Array.isArray(payload.attachments)) {
      attachmentsList = payload.attachments;
    } else if (Array.isArray(payload)) {
      attachmentsList = payload;
    } else if (payload?.payload?.attachments === "attachments") {
      console.log("\u{1F4CE} Attachments - Found attachment indicator but no actual attachment data");
      return null;
    }
    console.log("\u{1F4CE} Attachments - Found attachments list:", JSON.stringify(attachmentsList, null, 2));
    if (attachmentsList && Array.isArray(attachmentsList) && attachmentsList.length > 0) {
      attachments = attachmentsList.map(
        (media, index) => {
          let fileType = this.getFileType(media?.fileName);
          return /* @__PURE__ */ React69.createElement(
            View56,
            {
              key: "att_" + index,
              style: [
                styles52.main,
                { borderColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR }
              ]
            },
            /* @__PURE__ */ React69.createElement(View56, { style: styles52.main1 }, this.getMediaView(media, fileType)),
            /* @__PURE__ */ React69.createElement(
              View56,
              {
                style: [
                  styles52.main2,
                  { backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR }
                ]
              },
              /* @__PURE__ */ React69.createElement(
                Text42,
                {
                  style: [
                    styles52.fileName,
                    {
                      color: bubbleTheme.BUBBLE_RIGHT_TEXT_COLOR
                    }
                  ]
                },
                media?.fileName || "Unknown file"
              )
            )
          );
        }
      );
    } else {
      console.warn("\u26A0\uFE0F  Attachments - No valid attachments array found");
      return null;
    }
    return attachments;
  };
  renderMessageText = () => {
    const text = this.props.payload?.payload?.text || this.props.payload?.text;
    if (text && typeof text === "string" && text.trim()) {
      const cleanText = text.split("\n")[0].trim();
      if (cleanText && cleanText !== "") {
        return /* @__PURE__ */ React69.createElement(View56, { style: styles52.textContainer }, /* @__PURE__ */ React69.createElement(Text42, { style: styles52.messageText }, cleanText));
      }
    }
    return null;
  };
  render() {
    try {
      const textView = this.renderMessageText();
      const attachmentView = this.renderAttachment(this.props.payload);
      return /* @__PURE__ */ React69.createElement(View56, null, textView, attachmentView);
    } catch (error) {
      console.error("\u274C Attachments render error:", error);
      return /* @__PURE__ */ React69.createElement(View56, { style: styles52.errorContainer }, /* @__PURE__ */ React69.createElement(Text42, { style: styles52.errorText }, "Unable to load attachments"));
    }
  }
};
var styles52 = StyleSheet50.create({
  main1: { padding: 10 },
  main2: {
    width: "100%",
    borderBottomEndRadius: 3,
    borderBottomStartRadius: 3
  },
  fileName: {
    color: Color_default.black,
    fontSize: normalize(14),
    marginTop: normalize(3),
    marginBottom: normalize(3),
    padding: 5,
    alignSelf: "center"
  },
  player: {
    width: windowWidth21 / 4 * 3.2,
    height: normalize(200),
    marginTop: Platform11.OS === "ios" ? 30 : 0,
    backgroundColor: "green"
  },
  main: {
    margin: 6,
    alignItems: "center",
    borderRadius: 3,
    borderWidth: StyleSheet50.hairlineWidth,
    borderColor: Color_default.black
  },
  item_container: {
    flexWrap: "wrap",
    marginBottom: 10,
    marginRight: 10,
    marginTop: 10
  },
  mainContainer: {
    backgroundColor: Color_default.white,
    borderWidth: TEMPLATE_STYLE_VALUES.BORDER_WIDTH,
    borderColor: TEMPLATE_STYLE_VALUES.BORDER_COLOR,
    borderRadius: TEMPLATE_STYLE_VALUES.BORDER_RADIUS,
    minWidth: TEMPLATE_STYLE_VALUES.MIN_WIDTH,
    marginRight: TEMPLATE_STYLE_VALUES.TEMPLATE_RIGHT_MARGIN,
    marginLeft: TEMPLATE_STYLE_VALUES.TEMPLATE_LEFT_MARGIN
  },
  text: {
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    marginStart: 10,
    marginEnd: 10,
    marginTop: 10,
    marginBottom: 10,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  bottom_btns: { flexDirection: "row", marginTop: 0 },
  btn_view: {
    flexDirection: "column",
    alignItems: "center",
    borderRadius: 10,
    padding: 10,
    fontWeight: "bold"
  },
  item_text: {
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    alignSelf: "center",
    color: Color_default.blue,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "normal"
    //marginTop: 10,
  },
  main_view_1: {
    padding: 5
  },
  btn_views_1: {
    flexDirection: "column"
  },
  errorContainer: {
    padding: 16,
    backgroundColor: "#ffebee",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8
  },
  errorText: {
    fontSize: 14,
    color: "#c62828",
    textAlign: "center"
  },
  textContainer: {
    padding: 12,
    marginBottom: 8
  },
  messageText: {
    fontSize: normalize(16),
    color: Color_default.text_color,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    lineHeight: normalize(20)
  }
});

// bot-sdk/templates/ArticleTemplate.tsx
init_esm_shims();
import * as React71 from "react";
import {
  Dimensions as Dimensions29,
  Image as Image14,
  StyleSheet as StyleSheet51,
  Text as Text43,
  TouchableOpacity as TouchableOpacity32,
  View as View58
} from "react-native";
init_helpers();
init_Color();

// bot-sdk/utils/Base64Converter.tsx
init_esm_shims();
import React70 from "react";
import { View as View57, Image as Image13 } from "react-native";
import { SvgXml } from "react-native-svg";
import RNFS3 from "react-native-fs";
function Base64Image({ base64String, width: width8 = 100, height = 100, style }) {
  if (!base64String)
    return null;
  const lowerCaseStr = base64String.toLowerCase();
  const isSvg = lowerCaseStr.includes("image/svg+xml");
  if (isSvg) {
    const onlyBase64 = base64String.split("base64,")[1];
    const svgXml = global.atob ? global.atob(onlyBase64) : decodeBase64(onlyBase64);
    return /* @__PURE__ */ React70.createElement(View57, { style }, /* @__PURE__ */ React70.createElement(SvgXml, { xml: svgXml, width: width8, height }));
  }
  return /* @__PURE__ */ React70.createElement(
    Image13,
    {
      source: { uri: base64String },
      style: [{ width: width8, height, resizeMode: "contain" }, style]
    }
  );
}
function decodeBase64(base64) {
  return decodeURIComponent(
    atob(base64).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
  );
}
var saveBase64File = async (base64Data, fileName) => {
  try {
    const matches = base64Data.match(/^data:(.+);base64,(.*)$/);
    if (!matches || matches.length !== 3)
      throw new Error("Invalid base64 string");
    const mimeType = matches[1];
    const data = matches[2];
    const mimeMap = {
      "image/png": "png",
      "image/jpeg": "jpg",
      "image/jpg": "jpg",
      "image/gif": "gif",
      "application/pdf": "pdf",
      "audio/mpeg": "mp3",
      "audio/mp3": "mp3",
      "video/mp4": "mp4",
      "text/plain": "txt"
    };
    const extension = mimeMap[mimeType];
    if (!extension)
      throw new Error(`Unsupported MIME type: ${mimeType}`);
    const path = `${RNFS3.DocumentDirectoryPath}/${fileName}.${extension}`;
    await RNFS3.writeFile(path, data, "base64");
    console.log("Saved file path:", path);
    return path;
  } catch (error) {
    console.error("Error saving file:", error);
    return void 0;
  }
};

// bot-sdk/constants/Localization.tsx
init_esm_shims();
import { Platform as Platform12 } from "react-native";
var LOCALIZED_STRINGS = {
  en: {
    back_dialog_title: "Would you like to close the conversation or minimize?",
    cancel: "CANCEL",
    close: "CLOSE",
    minimize: "MINIMIZE",
    leave_chat_title: "Do you really want to leave this chat?",
    leave_chat_description: "Chat history isn't saved, but if you would like to download a transcript, select the chat icon in the header before closing.",
    yes_leave_chat: "Yes, leave chat",
    no_stay_in_chat: "No, stay in chat",
    view_more: "View More",
    answered_by_ai: "Answered by AI",
    did_not_get_code: "Didn't get a code?",
    load_earlier_messages: "Chat history"
  },
  es: {
    back_dialog_title: "\xBFTe gustar\xEDa cerrar la conversaci\xF3n o minimizar?",
    cancel: "CANCELAR",
    close: "CERRAR",
    minimize: "MINIMIZAR",
    leave_chat_title: "\xBFRealmente deseas salir de este chat?",
    leave_chat_description: "El historial de chat no se guarda, pero si deseas descargar una transcripci\xF3n, selecciona el icono de chat en el encabezado antes de cerrar.",
    yes_leave_chat: "S\xED, salir del chat",
    no_stay_in_chat: "No, permanecer en el chat"
  },
  fr: {
    back_dialog_title: "Souhaitez-vous fermer la conversation ou la minimiser?",
    cancel: "ANNULER",
    close: "FERMER",
    minimize: "MINIMISER",
    leave_chat_title: "Voulez-vous vraiment quitter ce chat ?",
    leave_chat_description: "L'historique du chat n'est pas enregistr\xE9, mais si vous souhaitez t\xE9l\xE9charger une transcription, s\xE9lectionnez l'ic\xF4ne de chat dans l'en-t\xEAte avant de fermer.",
    yes_leave_chat: "Oui, quitter le chat",
    no_stay_in_chat: "Non, rester dans le chat"
  },
  de: {
    back_dialog_title: "M\xF6chten Sie das Gespr\xE4ch schlie\xDFen oder minimieren?",
    cancel: "ABBRECHEN",
    close: "SCHLIE\xDFEN",
    minimize: "MINIMIEREN",
    leave_chat_title: "M\xF6chten Sie diesen Chat wirklich verlassen?",
    leave_chat_description: "Der Chatverlauf wird nicht gespeichert. Wenn Sie ein Transkript herunterladen m\xF6chten, w\xE4hlen Sie vor dem Schlie\xDFen das Chat-Symbol in der Kopfzeile aus.",
    yes_leave_chat: "Ja, Chat verlassen",
    no_stay_in_chat: "Nein, im Chat bleiben"
  }
};
var Localization = class _Localization {
  static instance;
  currentLocale = "en";
  constructor() {
  }
  // Singleton pattern to ensure single instance
  static getInstance() {
    if (!_Localization.instance) {
      _Localization.instance = new _Localization();
    }
    return _Localization.instance;
  }
  /**
   * Get device locale using multiple detection methods
   * @returns Device locale code (e.g., 'en', 'fr', 'es')
   */
  getDeviceLocale() {
    try {
      const intlLocale = Intl.DateTimeFormat().resolvedOptions().locale;
      if (intlLocale) {
        const langCode = intlLocale.split(/[-_]/)[0];
        return langCode;
      }
    } catch (error) {
      console.warn("Localization: Intl API locale detection failed:", error);
    }
    try {
      const deviceLocale = Platform12.select({
        ios: __require("react-native").NativeModules.SettingsManager?.settings?.AppleLanguages?.[0],
        android: __require("react-native").NativeModules.I18nManager?.localeIdentifier,
        default: null
      });
      if (deviceLocale) {
        const langCode = deviceLocale.split(/[-_]/)[0];
        console.log("Localization: Device locale from platform API:", deviceLocale, "\u2192", langCode);
        return langCode;
      }
    } catch (error) {
      console.warn("Localization: Platform locale detection failed:", error);
    }
    console.log("Localization: No device locale detected, using English");
    return "en";
  }
  /**
   * Set the current locale
   * @param locale - Locale code (e.g., 'en', 'fr', 'es')
   */
  setLocale(locale) {
    this.currentLocale = locale;
    console.log("Localization: Current locale set to:", locale);
  }
  /**
   * Get the current locale
   * @returns Current locale code
   */
  getLocale() {
    return this.currentLocale;
  }
  /**
   * Initialize locale with auto-detection if no locale provided
   * @param providedLocale - Optional locale to override auto-detection
   * @param validateTranslations - Whether to validate translation completeness on init
   */
  initializeLocale(providedLocale, validateTranslations = true) {
    if (providedLocale === null || providedLocale === void 0) {
      const deviceLocale = this.getDeviceLocale();
      console.log("Localization: No locale provided, auto-detecting:", deviceLocale);
      this.setLocale(deviceLocale);
    } else {
      console.log("Localization: Using provided locale:", providedLocale);
      this.setLocale(providedLocale);
    }
    if (validateTranslations) {
      const missingTranslations = this.validateTranslations();
      if (Object.keys(missingTranslations).length > 0) {
        console.warn("\u{1F6A8} Translation Validation Results:", missingTranslations);
      } else {
        console.log("\u2705 All translations are complete!");
      }
    }
  }
  /**
   * Get localized string for a given key
   * @param key - The string key to translate
   * @param locale - Optional locale override
   * @returns Localized string or fallback
   */
  getLocalizedString(key, locale) {
    const targetLocale = locale || this.currentLocale;
    const strings = LOCALIZED_STRINGS[targetLocale];
    if (strings && strings[key]) {
      const translatedString = strings[key];
      return translatedString;
    }
    const fallbackStrings = LOCALIZED_STRINGS.en;
    const fallbackString = fallbackStrings[key] || key;
    if (targetLocale !== "en" && strings) {
      console.warn(`\u26A0\uFE0F  Missing translation for "${key}" in locale "${targetLocale}", using English fallback: "${fallbackString}"`);
    }
    return fallbackString;
  }
  /**
   * Check for missing translations in a specific locale
   * @param locale - Locale to check
   * @returns Array of missing translation keys
   */
  getMissingTranslations(locale) {
    const englishKeys = Object.keys(LOCALIZED_STRINGS.en);
    const localeStrings = LOCALIZED_STRINGS[locale];
    if (!localeStrings) {
      return englishKeys;
    }
    const localeKeys = Object.keys(localeStrings);
    const missingKeys = englishKeys.filter((key) => !localeKeys.includes(key));
    return missingKeys;
  }
  /**
   * Validate translation completeness for all locales
   * @returns Object with missing translations per locale
   */
  validateTranslations() {
    const results = {};
    const supportedLocales = this.getSupportedLocales();
    supportedLocales.forEach((locale) => {
      if (locale !== "en") {
        const missing = this.getMissingTranslations(locale);
        if (missing.length > 0) {
          results[locale] = missing;
          console.warn(`\u{1F6A8} Incomplete translations for "${locale}":`, missing);
        }
      }
    });
    return results;
  }
  /**
   * Check if a locale is supported
   * @param locale - Locale code to check
   * @returns True if locale is supported
   */
  isLocaleSupported(locale) {
    return locale in LOCALIZED_STRINGS;
  }
  /**
   * Get all supported locales
   * @returns Array of supported locale codes
   */
  getSupportedLocales() {
    return Object.keys(LOCALIZED_STRINGS);
  }
  /**
   * Add or update locale strings (smart merge behavior)
   * 
   * Behavior:
   * - If locale doesn't exist: Creates new locale with provided strings
   * - If locale exists: 
   *   - Existing keys: Overrides values with new ones
   *   - New keys: Adds them to existing locale
   *   - Untouched keys: Preserves existing values
   * 
   * @param locale - Locale code
   * @param strings - Object containing localized strings to add/update
   */
  addLocaleStrings(locale, strings) {
    const existingStrings = LOCALIZED_STRINGS[locale];
    if (!existingStrings) {
      LOCALIZED_STRINGS[locale] = strings;
      console.log(`Localization: Created new locale "${locale}" with ${Object.keys(strings).length} strings`);
    } else {
      LOCALIZED_STRINGS[locale] = {
        ...existingStrings,
        // Keep all existing keys
        ...strings
        // Override existing + add new keys
      };
      const updatedKeys = [];
      const newKeys = [];
      Object.keys(strings).forEach((key) => {
        if (existingStrings[key]) {
          updatedKeys.push(key);
        } else {
          newKeys.push(key);
        }
      });
      console.log(`Localization: Updated locale "${locale}"`);
      if (updatedKeys.length > 0) {
        console.log(`  \u270F\uFE0F  Overridden keys: [${updatedKeys.join(", ")}]`);
      }
      if (newKeys.length > 0) {
        console.log(`  \u2795 Added new keys: [${newKeys.join(", ")}]`);
      }
      const preservedCount = Object.keys(existingStrings).length - updatedKeys.length;
      console.log(`  \u2705 Preserved ${preservedCount} existing keys`);
    }
  }
  /**
   * Update a single localized string key
   * @param locale - Locale code
   * @param key - String key to update
   * @param value - New value for the key
   */
  updateLocalizedString(locale, key, value) {
    this.addLocaleStrings(locale, { [key]: value });
  }
  /**
   * Get current strings for a locale (useful for debugging)
   * @param locale - Locale code
   * @returns Object with current strings or undefined if locale doesn't exist
   */
  getLocaleStrings(locale) {
    return LOCALIZED_STRINGS[locale];
  }
};
var LocalizationManager = Localization.getInstance();

// bot-sdk/templates/ArticleTemplate.tsx
init_assets();
var windowWidth22 = Dimensions29.get("window").width;
var width5 = windowWidth22 * 0.8;
var ArticleTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
  }
  getLocalizedString = (key) => {
    return LocalizationManager.getLocalizedString(key);
  };
  render() {
    if (this.props.onBottomSheetClose) {
      width5 = windowWidth22 * 0.9;
    } else {
      width5 = windowWidth22 * 0.8;
    }
    return this.props.payload ? /* @__PURE__ */ React71.createElement(View58, { style: styles53.main_container }, this.renderElementsView(this.props.payload?.elements, this.props.payload?.displayLimit)) : /* @__PURE__ */ React71.createElement(React71.Fragment, null);
  }
  renderElementsView = (list, displayLimit) => {
    if (!list || list.length === 0) {
      return /* @__PURE__ */ React71.createElement(React71.Fragment, null);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    let limit = !this.props.onBottomSheetClose && displayLimit > 0 ? displayLimit : list.length;
    return /* @__PURE__ */ React71.createElement(
      View58,
      {
        style: [{ width: width5 }]
      },
      list?.slice(0, limit).map((item, index) => {
        return this.getSingleElementView(item, index, limit);
      }),
      list.length > limit ? /* @__PURE__ */ React71.createElement(
        TouchableOpacity32,
        {
          style: { alignSelf: "flex-end" },
          onPress: () => {
            if (this.props.onListItemClick) {
              this.props.onListItemClick(
                this.props.payload.template_type,
                this.props.payload,
                true
              );
            }
          }
        },
        /* @__PURE__ */ React71.createElement(Text43, { style: { fontSize: normalize(14), marginVertical: normalize(2), color: bubbleTheme.BUBBLE_RIGHT_BG_COLOR } }, this.getLocalizedString("view_more"))
      ) : /* @__PURE__ */ React71.createElement(React71.Fragment, null)
    );
  };
  getSingleElementView = (item, index, _size = 0) => {
    if (!item) {
      return /* @__PURE__ */ React71.createElement(React71.Fragment, null);
    }
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    return /* @__PURE__ */ React71.createElement(
      View58,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles53.item_container, { borderColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR, marginBottom: index < _size - 1 ? normalize(5) : 0 }]
      },
      /* @__PURE__ */ React71.createElement(View58, { style: { flexDirection: "row", marginBottom: normalize(5) } }, item.icon.includes("base64,") ? /* @__PURE__ */ React71.createElement(Base64Image, { width: 14, height: 14, base64String: item.icon, style: { alignSelf: "center" } }) : /* @__PURE__ */ React71.createElement(
        Image14,
        {
          source: { uri: item.icon },
          style: { width: 14, height: 14, alignSelf: "center" },
          resizeMode: "contain"
        }
      ), /* @__PURE__ */ React71.createElement(Text43, { numberOfLines: 1, style: { marginStart: 5, flexShrink: 1, fontWeight: "bold", fontSize: normalize(14) } }, item.title)),
      /* @__PURE__ */ React71.createElement(Text43, { numberOfLines: !this.props.onBottomSheetClose ? 3 : void 0, style: { flexShrink: 1, fontSize: normalize(12), marginBottom: normalize(5) } }, item.description),
      /* @__PURE__ */ React71.createElement(View58, { style: { flexDirection: "row" } }, /* @__PURE__ */ React71.createElement(Text43, { style: { flexShrink: 1, fontSize: normalize(12), marginBottom: normalize(5) } }, item.createdOn + "\n" + item.updatedOn), item.button.title ? /* @__PURE__ */ React71.createElement(View58, { style: { flex: 1, justifyContent: "flex-end", alignSelf: "center", flexDirection: "row" } }, /* @__PURE__ */ React71.createElement(
        TouchableOpacity32,
        {
          style: { alignSelf: "center", flexDirection: "row", paddingVertical: normalize(5) },
          onPress: () => {
            if (item?.button?.url) {
              handleExternalLinkPress(item.button.url, {
                ...item.button,
                title: item.button?.title || item.title,
                source: "article_template"
              });
            }
          }
        },
        /* @__PURE__ */ React71.createElement(Image14, { style: { tintColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR, width: 10, height: 10, alignSelf: "center" }, source: images.article }),
        /* @__PURE__ */ React71.createElement(Text43, { style: { flexShrink: 1, fontSize: 12, color: bubbleTheme.BUBBLE_RIGHT_BG_COLOR, marginStart: normalize(3) } }, item.button.title)
      )) : /* @__PURE__ */ React71.createElement(React71.Fragment, null))
    );
  };
};
var styles53 = StyleSheet51.create({
  main_container: {
    flexDirection: "column"
  },
  item_container: {
    flexDirection: "column",
    position: "relative",
    borderWidth: 1,
    borderRadius: normalize(10),
    paddingHorizontal: normalize(10),
    paddingVertical: normalize(5),
    backgroundColor: Color_default.white
  },
  image_container: {
    backgroundColor: "transparent",
    minHeight: 24,
    minWidth: 24
  }
});

// bot-sdk/templates/AnswerTemplate.tsx
init_esm_shims();
import * as React72 from "react";
import {
  Dimensions as Dimensions30,
  Image as Image15,
  StyleSheet as StyleSheet52,
  Text as Text44,
  TouchableOpacity as TouchableOpacity33,
  View as View59
} from "react-native";
init_helpers();
init_Color();
init_assets();
var windowWidth23 = Dimensions30.get("window").width;
var width6 = windowWidth23 * 0.8;
var AnswerTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
  }
  getLocalizedString = (key) => {
    return LocalizationManager.getLocalizedString(key);
  };
  render() {
    return this.props.payload ? /* @__PURE__ */ React72.createElement(View59, null, this.renderAnswersView(this.props.payload)) : /* @__PURE__ */ React72.createElement(React72.Fragment, null);
  }
  renderAnswersView = (payload) => {
    if (!payload) {
      return /* @__PURE__ */ React72.createElement(React72.Fragment, null);
    }
    let sourceLinks = /* @__PURE__ */ new Map();
    if (payload.answer_payload?.center_panel?.data) {
      payload.answer_payload.center_panel.data.map((dataItem, indexDataItems) => {
        dataItem.snippet_content.map((snippetItem, indexSnippetItem) => {
          snippetItem.sources.map((sourceItem, indexSourceItem) => {
            if (sourceItem.title)
              sourceLinks.set(sourceItem.title, sourceItem.url);
          });
        });
      });
    }
    return /* @__PURE__ */ React72.createElement(View59, { style: styles54.main_container }, /* @__PURE__ */ React72.createElement(Text44, { style: styles54.title }, payload.answer), [...sourceLinks.entries()].map(([key, value], index) => {
      return /* @__PURE__ */ React72.createElement(TouchableOpacity33, { key: index, style: styles54.item_container, onPress: () => {
        if (value) {
          handleExternalLinkPress(value, {
            title: key,
            source: "answer_template"
          });
        }
      } }, /* @__PURE__ */ React72.createElement(Text44, { style: styles54.source_item }, index + 1 + ". " + key));
    }), " : ", /* @__PURE__ */ React72.createElement(React72.Fragment, null), /* @__PURE__ */ React72.createElement(View59, { style: { flexDirection: "row", marginTop: 4 } }, /* @__PURE__ */ React72.createElement(Image15, { style: styles54.image_container1 }), /* @__PURE__ */ React72.createElement(Image15, { style: styles54.image_container2, source: images.ic_automation_ai }), /* @__PURE__ */ React72.createElement(Text44, { style: { color: "#6938EF", fontSize: normalize(10), alignSelf: "center", marginStart: 4 } }, this.getLocalizedString("answered_by_ai"))));
  };
};
var styles54 = StyleSheet52.create({
  main_container: {
    width: width6,
    flexDirection: "column",
    marginBottom: normalize(4),
    borderWidth: 1,
    borderColor: Color_default.gray,
    shadowRadius: 4,
    shadowColor: Color_default.gray,
    borderRadius: normalize(10),
    paddingHorizontal: normalize(6),
    paddingVertical: normalize(6),
    backgroundColor: Color_default.white
  },
  title: {
    fontSize: normalize(12),
    color: Color_default.black,
    marginTop: normalize(5),
    marginBottom: normalize(2)
  },
  source_item: {
    fontSize: normalize(10),
    color: Color_default.gray,
    paddingVertical: normalize(2),
    flexShrink: 1
  },
  item_container: {
    flexDirection: "column",
    marginStart: normalize(4)
  },
  image_container1: {
    backgroundColor: "#d8d8d8",
    width: 24,
    height: 24,
    borderRadius: 30
  },
  image_container2: {
    width: 18,
    height: 18,
    position: "absolute",
    marginStart: normalize(2),
    marginTop: normalize(2),
    tintColor: "#6938EF"
  }
});

// bot-sdk/templates/OTPTemplate.tsx
init_esm_shims();
import * as React74 from "react";
init_Color();
import {
  Dimensions as Dimensions31,
  StyleSheet as StyleSheet54,
  Text as Text45,
  TouchableOpacity as TouchableOpacity34,
  View as View61,
  Image as Image16,
  Keyboard
} from "react-native";

// bot-sdk/templates/PinInputGroup.tsx
init_esm_shims();
init_helpers();
import React73, { useRef as useRef2, useState as useState4 } from "react";
import { View as View60, TextInput as TextInput2, StyleSheet as StyleSheet53 } from "react-native";
function PinInputGroup({
  pinLength,
  value,
  onChange,
  themeColors
}) {
  const [focusedIndex, setFocusedIndex] = useState4(-1);
  const inputsRef = useRef2([]);
  const handleChange = (text, index) => {
    const newValue = [...value];
    newValue[index] = text;
    onChange(newValue);
    if (text.length > 0 && index < pinLength - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && value[index] === "" && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };
  return /* @__PURE__ */ React73.createElement(View60, { style: styles55.container }, Array.from({ length: pinLength }).map((_, index) => /* @__PURE__ */ React73.createElement(
    TextInput2,
    {
      key: index,
      ref: (ref) => inputsRef.current[index] = ref,
      style: [
        styles55.input,
        {
          borderColor: focusedIndex === index ? themeColors.active : themeColors.inactive
        }
      ],
      placeholder: "0",
      placeholderTextColor: "#e4e5eb",
      keyboardType: "numeric",
      maxLength: 1,
      value: value[index],
      onChangeText: (text) => handleChange(text, index),
      onKeyPress: (e) => handleKeyPress(e, index),
      onFocus: () => setFocusedIndex(index),
      onBlur: () => setFocusedIndex(-1)
    }
  )));
}
var styles55 = StyleSheet53.create({
  container: {
    flexDirection: "row",
    padding: 5
  },
  input: {
    height: 40,
    width: 40,
    textAlign: "center",
    borderWidth: 1,
    backgroundColor: "white",
    marginBottom: 10,
    borderRadius: 5,
    marginEnd: normalize(10)
  }
});

// bot-sdk/templates/OTPTemplate.tsx
init_helpers();
init_PlatformCheck();
init_assets();
var windowWidth24 = Dimensions31.get("window").width;
var width7 = windowWidth24 * 0.8;
var OTPTemplate = class extends BaseView_default {
  inputsRef = [];
  constructor(props) {
    super(props);
    this.state = {
      otpValues: Array(props?.payload?.pinLength || 4).fill(""),
      inputText: ""
    };
    this.inputsRef = [];
    if (this.props.onBottomSheetClose) {
      width7 = windowWidth24 * 0.9;
    }
  }
  getLocalizedString = (key) => {
    return LocalizationManager.getLocalizedString(key);
  };
  render() {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const Wrapper = this.state.inputText ? TouchableOpacity34 : View61;
    let payload = this.props.payload;
    let borderColor = this.props.onBottomSheetClose ? Color_default.transparent : bubbleTheme.BUBBLE_LEFT_BG_COLOR;
    let padding = this.props.onBottomSheetClose ? 0 : 10;
    const themeColors = {
      active: bubbleTheme?.BUBBLE_RIGHT_BG_COLOR || "blue",
      inactive: bubbleTheme?.BUBBLE_LEFT_BG_COLOR || "gray"
    };
    return payload ? /* @__PURE__ */ React74.createElement(React74.Fragment, null, /* @__PURE__ */ React74.createElement(
      View61,
      {
        pointerEvents: this.isViewDisable() ? "none" : "auto",
        style: [styles56.main_Container, { width: width7, padding, borderColor }]
      },
      /* @__PURE__ */ React74.createElement(Text45, { style: [styles56.label, { fontSize: 16, fontWeight: "bold" }] }, payload.title),
      /* @__PURE__ */ React74.createElement(Text45, { style: [styles56.label, { fontSize: 14, marginTop: 5 }] }, payload.description),
      /* @__PURE__ */ React74.createElement(View61, { style: [styles56.mobileNo_Circle_Container, { backgroundColor: "transparent", flexDirection: "row", marginBottom: 10 }] }, /* @__PURE__ */ React74.createElement(View61, { style: [styles56.circle_Container, { backgroundColor: bubbleTheme.BUBBLE_LEFT_BG_COLOR }] }), /* @__PURE__ */ React74.createElement(
        Image16,
        {
          source: placeholder.mobile,
          style: [styles56.image, { position: "absolute", marginStart: 8, marginTop: 8 }]
        }
      ), /* @__PURE__ */ React74.createElement(Text45, { style: [styles56.label, { fontSize: 14, alignSelf: "center", marginStart: 5 }] }, payload.mobileNumber)),
      /* @__PURE__ */ React74.createElement(
        PinInputGroup,
        {
          pinLength: payload.pinLength,
          value: this.state.otpValues,
          onChange: (v) => this.setState({ otpValues: v }),
          themeColors
        }
      ),
      /* @__PURE__ */ React74.createElement(View61, { style: [styles56.otpBtns_Container, { flexDirection: "row", marginTop: 0 }] }, /* @__PURE__ */ React74.createElement(Text45, { style: { fontSize: 15, marginEnd: 4 } }, this.getLocalizedString("did_not_get_code")), /* @__PURE__ */ React74.createElement(
        Text45,
        {
          style: {
            fontSize: 15,
            textDecorationLine: "underline",
            color: bubbleTheme.BUBBLE_RIGHT_BG_COLOR
          },
          onPress: () => {
            console.log("Resend OTP clicked");
            if (this.props.onListItemClick) {
              this.props.onListItemClick(payload.template_type, {
                title: payload.otpButtons[1].payload,
                payload: payload.otpButtons[1].payload,
                type: "postback"
              });
            }
            if (this.props.onBottomSheetClose) {
              this.props.onBottomSheetClose();
            }
          }
        },
        payload.otpButtons[1].title
      )),
      /* @__PURE__ */ React74.createElement(
        TouchableOpacity34,
        {
          onPress: () => {
            const pin1 = this.state.otpValues.join("");
            if ((pin1.length || 0) == payload.pinLength) {
              Keyboard.dismiss();
              if (this.props.onListItemClick) {
                this.props.onListItemClick(payload.template_type, {
                  title: "*".repeat(pin1.length),
                  payload: payload.piiReductionChar + pin1 + payload.piiReductionChar,
                  type: "postback"
                });
              }
              if (this.props.onBottomSheetClose) {
                this.props.onBottomSheetClose();
              }
            }
          },
          style: [
            styles56.button,
            { backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR || Color_default.button_blue, marginBottom: isIOS ? 10 : 0 }
          ]
        },
        /* @__PURE__ */ React74.createElement(
          Text45,
          {
            style: {
              color: bubbleTheme.BUBBLE_RIGHT_TEXT_COLOR || Color_default.white,
              fontSize: 15,
              fontWeight: "500"
            }
          },
          payload.otpButtons[0].title
        )
      )
    )) : null;
  }
};
var styles56 = StyleSheet54.create({
  main_Container: {
    marginTop: 0,
    marginEnd: 10,
    borderRadius: 5,
    backgroundColor: Color_default.white,
    borderWidth: 1
  },
  label: {
    color: Color_default.black,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "400",
    letterSpacing: 0.2,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  mobileNo_Circle_Container: {
    marginTop: 10
  },
  circle_Container: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Color_default.red
  },
  image: {
    width: 15,
    // must set width
    height: 15,
    // must set height
    resizeMode: "contain"
    // contain, cover, stretch, repeat, center
  },
  feilds_Container: {
    flexDirection: "row",
    marginTop: 15
  },
  input: {
    height: 40,
    width: 40,
    textAlign: "center",
    borderColor: Color_default.gray,
    borderWidth: 1,
    backgroundColor: Color_default.white,
    marginBottom: 10,
    borderRadius: 5,
    letterSpacing: 0.2,
    marginEnd: normalize(10)
  },
  otpBtns_Container: {
    marginTop: 0
  },
  button: {
    marginTop: 10,
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center"
  }
});

// bot-sdk/templates/ResetPinTemplate.tsx
init_esm_shims();
import * as React75 from "react";
init_Color();
import {
  Dimensions as Dimensions32,
  StyleSheet as StyleSheet55,
  Text as Text46,
  TouchableOpacity as TouchableOpacity35,
  View as View62,
  Keyboard as Keyboard2
} from "react-native";
var windowWidth25 = Dimensions32.get("window").width;
var window = windowWidth25 * 0.8;
var ResetPinTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      otpValues1: Array(props?.payload?.pinLength || 4).fill(""),
      otpValues2: Array(props?.payload?.pinLength || 4).fill(""),
      inputText: "",
      isPinMatch: true
    };
    if (this.props.onBottomSheetClose) {
      window = windowWidth25 * 0.9;
    }
  }
  render() {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const payload = this.props.payload;
    if (!payload)
      return null;
    const themeColors = {
      active: bubbleTheme?.BUBBLE_RIGHT_BG_COLOR || "blue",
      inactive: bubbleTheme?.BUBBLE_LEFT_BG_COLOR || "gray"
    };
    let borderColor = this.props.onBottomSheetClose ? Color_default.transparent : bubbleTheme?.BUBBLE_LEFT_BG_COLOR;
    return /* @__PURE__ */ React75.createElement(View62, { pointerEvents: this.isViewDisable() ? "none" : "auto", style: [styles57.main_Container, { width: window, borderColor }] }, /* @__PURE__ */ React75.createElement(Text46, { style: [styles57.label, { fontSize: 16, fontWeight: "bold" }] }, payload.title), /* @__PURE__ */ React75.createElement(Text46, { style: [styles57.label, { fontSize: 14, marginTop: 10, marginLeft: 5 }] }, payload.enterPinTitle), /* @__PURE__ */ React75.createElement(
      PinInputGroup,
      {
        pinLength: payload.pinLength,
        value: this.state.otpValues1,
        onChange: (v) => this.setState({ otpValues1: v }),
        themeColors
      }
    ), /* @__PURE__ */ React75.createElement(Text46, { style: [styles57.label, { fontSize: 14, marginTop: 10, marginLeft: 5 }] }, payload.reEnterPinTitle), /* @__PURE__ */ React75.createElement(
      PinInputGroup,
      {
        pinLength: payload.pinLength,
        value: this.state.otpValues2,
        onChange: (v) => this.setState({ otpValues2: v }),
        themeColors
      }
    ), !this.state.isPinMatch && /* @__PURE__ */ React75.createElement(Text46, { style: [styles57.label, { fontSize: 14, alignSelf: "center", marginBottom: 10, fontWeight: "bold" }] }, payload.warningMessage), /* @__PURE__ */ React75.createElement(
      TouchableOpacity35,
      {
        onPress: () => {
          const pin1 = this.state.otpValues1.join("");
          const pin2 = this.state.otpValues2.join("");
          this.setState({ isPinMatch: pin1 === pin2 && pin1.length === payload.pinLength });
          if (pin1 === pin2 && pin1.length === payload.pinLength) {
            Keyboard2.dismiss();
            if (this.props.onListItemClick) {
              this.props.onListItemClick(payload.template_type, {
                title: "*".repeat(pin1.length),
                payload: payload.piiReductionChar + pin1 + payload.piiReductionChar,
                type: "postback"
              });
            }
            if (this.props.onBottomSheetClose) {
              this.props.onBottomSheetClose();
            }
          }
        },
        style: [styles57.button, { backgroundColor: themeColors.active }]
      },
      /* @__PURE__ */ React75.createElement(Text46, { style: {
        color: bubbleTheme.BUBBLE_RIGHT_TEXT_COLOR || "white",
        fontSize: 15,
        fontWeight: "500"
      } }, payload.resetButtons[0].title)
    ));
  }
};
var styles57 = StyleSheet55.create({
  main_Container: {
    marginTop: 0,
    marginEnd: 10,
    padding: 10,
    borderRadius: 5,
    backgroundColor: Color_default.white,
    borderWidth: 1
  },
  label: {
    color: Color_default.black,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "400",
    letterSpacing: 0.2,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  textFeids_Container: {
    marginTop: 0,
    marginEnd: 10,
    padding: 5,
    backgroundColor: "Transparent",
    flexDirection: "row"
  },
  input: {
    height: 40,
    width: 40,
    textAlign: "center",
    borderColor: Color_default.gray,
    borderWidth: 1,
    backgroundColor: Color_default.white,
    marginBottom: 10,
    borderRadius: 5,
    letterSpacing: 0.2,
    marginEnd: 10
  },
  button: {
    marginTop: 0,
    padding: 10,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center"
  }
});

// bot-sdk/templates/LinkTemplate.tsx
init_esm_shims();
import * as React76 from "react";
init_Color();
import {
  Dimensions as Dimensions33,
  StyleSheet as StyleSheet56,
  Text as Text47,
  TouchableOpacity as TouchableOpacity36,
  View as View63,
  Image as Image17
} from "react-native";
import Toast2 from "react-native-toast-message";
import RNFS4 from "react-native-fs";
init_assets();
var windowWidth26 = Dimensions33.get("window").width;
var window2 = windowWidth26 * 0.8;
var LinkTemplate = class extends BaseView_default {
  intervalId;
  constructor(props) {
    super(props);
    this.state = { isPlaying: false };
  }
  render() {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const payload = this.props.payload;
    if (!payload)
      return null;
    const themeColors = {
      active: bubbleTheme?.BUBBLE_RIGHT_BG_COLOR || "blue",
      inactive: bubbleTheme?.BUBBLE_LEFT_BG_COLOR || "gray"
    };
    const downloadFile = async (url, fileName) => {
      console.log("url " + url);
      console.log("fileName " + fileName);
      try {
        if (!fileName)
          fileName = url.split("/").pop() || "file";
        if (url.includes("base64,")) {
          if (fileName?.includes("."))
            fileName = fileName.split(".")[0];
          const path = await saveBase64File(url, fileName);
          if (path) {
            Toast2.show({
              type: "info",
              text1: "Success File saved to:",
              text2: path,
              position: "bottom",
              visibilityTime: 3e3,
              autoHide: true
            });
          } else {
            Toast2.show({
              type: "error",
              text1: "Failed to save file",
              position: "bottom",
              visibilityTime: 3e3,
              autoHide: true
            });
          }
          return;
        }
        const destPath = `${RNFS4.DocumentDirectoryPath}/${fileName}`;
        const exists = await RNFS4.exists(destPath);
        if (exists) {
          Toast2.show({
            type: "info",
            text1: "Already downloaded",
            text2: destPath
          });
          return;
        }
        const result = await RNFS4.downloadFile({
          fromUrl: url,
          toFile: destPath
        }).promise;
        if (result && result.statusCode === 200) {
          Toast2.show({
            type: "success",
            text1: "Downloaded",
            text2: destPath
          });
        } else {
          Toast2.show({
            type: "error",
            text1: "Download failed!"
          });
        }
      } catch (err) {
        console.error("Download error:", err);
        Toast2.show({
          type: "error",
          text1: "Download failed!"
        });
      }
    };
    let borderColor = this.props.onBottomSheetClose ? Color_default.transparent : bubbleTheme?.BUBBLE_LEFT_BG_COLOR;
    return /* @__PURE__ */ React76.createElement(View63, { pointerEvents: this.isViewDisable() ? "none" : "auto", style: [styles58.main_Container, { width: window2, borderColor }] }, /* @__PURE__ */ React76.createElement(
      Image17,
      {
        source: placeholder.pdf,
        style: [styles58.image, { position: "absolute", marginStart: 8, marginTop: 10 }]
      }
    ), /* @__PURE__ */ React76.createElement(Text47, { style: [styles58.label, { fontSize: 16, marginTop: 5, marginLeft: 55 }] }, payload.fileName), /* @__PURE__ */ React76.createElement(
      TouchableOpacity36,
      {
        onPress: () => {
          downloadFile(payload.url.trim(), payload.fileName);
        },
        style: [styles58.button, { backgroundColor: Color_default.white }]
      },
      /* @__PURE__ */ React76.createElement(
        Image17,
        {
          source: placeholder.download,
          style: styles58.buttonImage
        }
      )
    ), /* @__PURE__ */ React76.createElement(Toast2, null));
  }
};
var styles58 = StyleSheet56.create({
  main_Container: {
    marginTop: 0,
    marginEnd: 10,
    height: 80,
    padding: 10,
    borderRadius: 5,
    backgroundColor: Color_default.white,
    borderWidth: 1
  },
  label: {
    color: Color_default.black,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "500",
    letterSpacing: 0.2,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY
  },
  button: {
    position: "absolute",
    bottom: 5,
    right: 10,
    borderRadius: 5,
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center"
  },
  image: {
    width: 50,
    // must set width
    height: 50,
    // must set height
    resizeMode: "contain"
  },
  buttonImage: {
    width: 30,
    height: 30,
    resizeMode: "contain"
  }
});

// bot-sdk/templates/DigitalFormTemplate.tsx
init_esm_shims();
import * as React77 from "react";
init_Color();
import {
  Dimensions as Dimensions34,
  StyleSheet as StyleSheet57,
  Text as Text48,
  TouchableOpacity as TouchableOpacity37,
  View as View64,
  Image as Image18
} from "react-native";
init_Constant();
init_assets();
var windowWidth27 = Dimensions34.get("window").width;
var window3 = windowWidth27 * 0.8;
var DigitalFormTemplate = class extends BaseView_default {
  intervalId;
  constructor(props) {
    super(props);
    this.state = { isPlaying: false };
  }
  render() {
    const bubbleTheme = getBubbleTheme(this.props?.theme);
    const payload = this.props.payload;
    if (!payload)
      return null;
    const themeColors = {
      active: bubbleTheme?.BUBBLE_RIGHT_BG_COLOR || "blue",
      inactive: bubbleTheme?.BUBBLE_LEFT_BG_COLOR || "gray"
    };
    let list = payload.buttons;
    if (!list || list.length === 0) {
      return /* @__PURE__ */ React77.createElement(React77.Fragment, null);
    }
    const bbtheme = getBubbleTheme(this.props?.theme);
    let borderColor = this.props.onBottomSheetClose ? Color_default.transparent : bubbleTheme?.BUBBLE_LEFT_BG_COLOR;
    return /* @__PURE__ */ React77.createElement(View64, null, /* @__PURE__ */ React77.createElement(View64, { pointerEvents: this.isViewDisable() ? "none" : "auto", style: [styles59.main_Container, { width: window3, borderColor }] }, /* @__PURE__ */ React77.createElement(Text48, { style: [styles59.label] }, payload.text), /* @__PURE__ */ React77.createElement(View64, { style: { marginHorizontal: 10 } }, list.map((item, index) => {
      return this.getSingleButtonView(
        item,
        index,
        bbtheme,
        payload
      );
    }))), /* @__PURE__ */ React77.createElement(Image18, { source: placeholder.digitalForm, style: [styles59.image, { borderColor, position: "absolute", marginStart: 20 }] }));
  }
  getSingleButtonView = (item, index = 0, bbtheme, payload) => {
    return /* @__PURE__ */ React77.createElement(View64, { key: index + "", style: styles59.item_container }, /* @__PURE__ */ React77.createElement(
      TouchableOpacity37,
      {
        key: index,
        style: [
          styles59.btn_view,
          {
            backgroundColor: Color_default.transparent
          }
        ],
        onPress: () => {
          if (this.props.onListItemClick) {
            this.props.onListItemClick(
              TEMPLATE_TYPES.DIGITALFORM_TEMPLATE,
              item
            );
          }
        }
      },
      /* @__PURE__ */ React77.createElement(
        Text48,
        {
          style: [
            styles59.item_text,
            {
              color: bbtheme.BUBBLE_RIGHT_BG_COLOR,
              fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
            },
            botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"].size
          ]
        },
        item.title
      )
    ));
  };
};
var styles59 = StyleSheet57.create({
  main_Container: {
    marginTop: 30,
    marginEnd: 10,
    borderRadius: 5,
    backgroundColor: Color_default.white,
    borderWidth: 1
  },
  label: {
    color: Color_default.black,
    fontWeight: "500",
    flexShrink: 1,
    flexWrap: "wrap",
    letterSpacing: 0.2,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontSize: 14,
    marginTop: 40,
    marginHorizontal: 20
  },
  button: {
    position: "absolute",
    bottom: 5,
    right: 10,
    borderRadius: 5,
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center"
  },
  image: {
    width: 60,
    height: 60,
    padding: 15,
    borderWidth: 1,
    borderRadius: 100,
    backgroundColor: Color_default.white,
    resizeMode: "contain"
  },
  item_container: {
    flexWrap: "wrap",
    marginBottom: 10,
    marginRight: 10,
    marginTop: 10
  },
  btn_view: {
    flexDirection: "column",
    alignItems: "center",
    borderRadius: 5,
    padding: 10,
    fontWeight: "bold"
  },
  item_text: {
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    alignSelf: "center",
    color: Color_default.blue,
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontWeight: "normal"
  }
});

// bot-sdk/templates/PdfDownloadTemplate.tsx
init_esm_shims();
import * as React79 from "react";
init_Color();
import {
  StyleSheet as StyleSheet59,
  Text as Text49,
  TouchableOpacity as TouchableOpacity38,
  View as View66
} from "react-native";
import Svg12, { Path as Path10 } from "react-native-svg";
init_Constant();

// bot-sdk/components/ArcSpinnerLoader.tsx
init_esm_shims();
import React78, { useEffect as useEffect2, useRef as useRef3 } from "react";
import { View as View65, Animated as Animated5, Easing, StyleSheet as StyleSheet58 } from "react-native";
import Svg11, { Defs as Defs4, LinearGradient as LinearGradient2, Stop as Stop2, Circle as Circle3 } from "react-native-svg";
var ArcSpinnerLoader = ({
  size = 42,
  strokeWidth = 3.8,
  color = "#1B365D",
  style
}) => {
  const spinAnim = useRef3(new Animated5.Value(0)).current;
  const gradientId = useRef3(
    `arc_spinner_${Math.random().toString(36).substring(2, 9)}`
  ).current;
  useEffect2(() => {
    const animation = Animated5.loop(
      Animated5.timing(spinAnim, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true
      })
    );
    animation.start();
    return () => animation.stop();
  }, [spinAnim]);
  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"]
  });
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75;
  const gapLength = circumference * 0.25;
  return /* @__PURE__ */ React78.createElement(View65, { style: [styles60.container, style] }, /* @__PURE__ */ React78.createElement(
    Animated5.View,
    {
      style: {
        width: size,
        height: size,
        transform: [{ rotate: spin }]
      }
    },
    /* @__PURE__ */ React78.createElement(Svg11, { width: size, height: size, viewBox: `0 0 ${size} ${size}` }, /* @__PURE__ */ React78.createElement(Defs4, null, /* @__PURE__ */ React78.createElement(LinearGradient2, { id: gradientId, x1: "1", y1: "0", x2: "0", y2: "1" }, /* @__PURE__ */ React78.createElement(Stop2, { offset: "0%", stopColor: color, stopOpacity: "1" }), /* @__PURE__ */ React78.createElement(Stop2, { offset: "50%", stopColor: color, stopOpacity: "0.55" }), /* @__PURE__ */ React78.createElement(Stop2, { offset: "85%", stopColor: color, stopOpacity: "0.15" }), /* @__PURE__ */ React78.createElement(Stop2, { offset: "100%", stopColor: color, stopOpacity: "0" }))), /* @__PURE__ */ React78.createElement(
      Circle3,
      {
        cx: size / 2,
        cy: size / 2,
        r: radius,
        stroke: `url(#${gradientId})`,
        strokeWidth,
        strokeLinecap: "round",
        fill: "none",
        strokeDasharray: `${arcLength} ${gapLength}`
      }
    ))
  ));
};
var styles60 = StyleSheet58.create({
  container: {
    alignItems: "center",
    justifyContent: "center"
  }
});
var ArcSpinnerLoader_default = ArcSpinnerLoader;

// bot-sdk/utils/PdfDownloadLoader.ts
init_esm_shims();
var PdfDownloadLoaderManager = class _PdfDownloadLoaderManager {
  static instance;
  listeners = /* @__PURE__ */ new Set();
  isLoading = false;
  timeoutId = null;
  constructor() {
  }
  static getInstance() {
    if (!_PdfDownloadLoaderManager.instance) {
      _PdfDownloadLoaderManager.instance = new _PdfDownloadLoaderManager();
    }
    return _PdfDownloadLoaderManager.instance;
  }
  showLoader(timeoutMs = 25e3) {
    this.isLoading = true;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.timeoutId = setTimeout(() => {
      this.hideLoader(false);
    }, timeoutMs);
    this.listeners.forEach((listener) => {
      try {
        listener(true);
      } catch (e) {
        console.warn("PdfDownloadLoader listener error:", e);
      }
    });
  }
  hideLoader(success = false) {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.isLoading = false;
    this.listeners.forEach((listener) => {
      try {
        listener(false, success);
      } catch (e) {
        console.warn("PdfDownloadLoader listener error:", e);
      }
    });
  }
  getIsLoading() {
    return this.isLoading;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
};
var showPdfDownloadLoader = () => {
  PdfDownloadLoaderManager.getInstance().showLoader();
};
var hidePdfDownloadLoader = (success = false) => {
  PdfDownloadLoaderManager.getInstance().hideLoader(success);
};
var PdfDownloadLoader_default = PdfDownloadLoaderManager;

// bot-sdk/templates/PdfDownloadTemplate.tsx
var DownloadIcon = ({
  size = 14,
  color = "#FFFFFF"
}) => /* @__PURE__ */ React79.createElement(Svg12, { width: size, height: size, viewBox: "0 0 512 512", fill: color }, /* @__PURE__ */ React79.createElement(
  Path10,
  {
    d: "M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32V274.7l-73.4-73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l128 128c12.5 12.5 32.8 12.5 45.3 0l128-128c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L288 274.7V32zM64 352c-35.3 0-64 28.7-64 64v32c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V416c0-35.3-28.7-64-64-64H346.5l-45.3 45.3c-25 25-65.5 25-90.5 0L165.5 352H64zm368 56a24 24 0 1 1 0 48 24 24 0 1 1 0-48z",
    fill: color
  }
));
var PdfDownloadTemplate = class extends BaseView_default {
  unsubscribeLoader;
  constructor(props) {
    super(props);
    const initialDisabled = /* @__PURE__ */ new Set();
    const rawPayload = props?.payload;
    const payload = rawPayload?.payload && typeof rawPayload.payload === "object" ? rawPayload.payload : rawPayload;
    const buttons = payload?.buttons || [];
    buttons.forEach((btn, idx) => {
      if (btn?.isDownloaded || btn?.disabled) {
        initialDisabled.add(idx);
      }
    });
    this.state = {
      isLoading: false,
      clickedIndices: /* @__PURE__ */ new Set(),
      disabledIndices: initialDisabled
    };
  }
  componentDidMount() {
    this.unsubscribeLoader = PdfDownloadLoader_default.getInstance().subscribe(
      (loading, success) => {
        this.setState((prevState) => {
          if (loading) {
            return {
              isLoading: true,
              clickedIndices: prevState.clickedIndices,
              disabledIndices: prevState.disabledIndices
            };
          }
          if (success === true) {
            const nextDisabled = new Set(prevState.disabledIndices);
            const rawPayload = this.props?.payload;
            const payload = rawPayload?.payload && typeof rawPayload.payload === "object" ? rawPayload.payload : rawPayload;
            const buttons = payload?.buttons || [];
            prevState.clickedIndices.forEach((idx) => {
              nextDisabled.add(idx);
              if (buttons[idx]) {
                buttons[idx].isDownloaded = true;
                buttons[idx].disabled = true;
              }
            });
            return {
              isLoading: false,
              clickedIndices: /* @__PURE__ */ new Set(),
              disabledIndices: nextDisabled
            };
          } else {
            return {
              isLoading: false,
              clickedIndices: /* @__PURE__ */ new Set(),
              disabledIndices: prevState.disabledIndices
            };
          }
        });
      }
    );
  }
  componentWillUnmount() {
    if (this.unsubscribeLoader) {
      this.unsubscribeLoader();
    }
  }
  renderButton = (button, index, totalButtons, buttonBgColor, buttonBorderColor, buttonTextColor, titleColor, fontFamily, fontSizeStyle, templateType) => {
    const title = button?.title || "";
    const placeholderName = button?.titleName || "Download";
    const isLastButton = index === totalButtons - 1;
    const isPermanentlyDisabled = button?.isDownloaded === true || button?.disabled === true || this.state.disabledIndices.has(index);
    const isCurrentlyClicked = this.state.clickedIndices.has(index);
    const isButtonDisabled = isPermanentlyDisabled || isCurrentlyClicked || this.state.isLoading;
    return /* @__PURE__ */ React79.createElement(
      View66,
      {
        key: `pdf-btn-${index}`,
        style: [
          styles61.buttonItemContainer,
          isLastButton && styles61.lastButtonItemContainer
        ]
      },
      title ? /* @__PURE__ */ React79.createElement(
        Text49,
        {
          style: [
            styles61.buttonTitle,
            {
              color: titleColor,
              fontFamily
            },
            fontSizeStyle
          ]
        },
        title
      ) : null,
      /* @__PURE__ */ React79.createElement(
        TouchableOpacity38,
        {
          disabled: isButtonDisabled,
          activeOpacity: 0.7,
          accessibilityRole: "button",
          accessibilityLabel: title,
          testID: title,
          title,
          "data-title": title,
          style: [
            styles61.button,
            {
              backgroundColor: isButtonDisabled ? "#DDDDDD" : buttonBgColor,
              borderColor: isButtonDisabled ? "#DDDDDD" : buttonBorderColor
            }
          ],
          onPress: () => {
            if (isButtonDisabled) {
              return;
            }
            this.setState((prevState) => {
              const nextClicked = new Set(prevState.clickedIndices);
              nextClicked.add(index);
              return {
                clickedIndices: nextClicked,
                isLoading: true,
                disabledIndices: prevState.disabledIndices
              };
            });
            showPdfDownloadLoader();
            if (this.props.onListItemClick) {
              this.props.onListItemClick(
                templateType || TEMPLATE_TYPES.PDF_DOWNLOAD_TEMPLATE,
                button
              );
            }
          }
        },
        /* @__PURE__ */ React79.createElement(View66, { style: styles61.buttonContent }, /* @__PURE__ */ React79.createElement(
          DownloadIcon,
          {
            size: 14,
            color: isButtonDisabled ? "#7D7D7D" : buttonTextColor
          }
        ), /* @__PURE__ */ React79.createElement(
          Text49,
          {
            style: [
              styles61.buttonText,
              {
                color: isButtonDisabled ? "#7D7D7D" : buttonTextColor,
                fontFamily
              },
              fontSizeStyle
            ]
          },
          placeholderName
        ))
      )
    );
  };
  render() {
    const rawPayload = this.props?.payload;
    if (!rawPayload) {
      return null;
    }
    const payload = rawPayload?.payload && typeof rawPayload.payload === "object" ? rawPayload.payload : rawPayload;
    const headerMsg = payload?.headerMsg || payload?.heading || "";
    const footerMsg = payload?.footerMsg || payload?.footer || "";
    const buttons = payload?.buttons || [];
    const btheme = getButtonTheme(this.props?.theme);
    const bbtheme = getBubbleTheme(this.props?.theme);
    const fontFamily = this.props?.theme?.v3?.body?.font?.family || TEMPLATE_STYLE_VALUES.FONT_FAMILY || "Inter";
    const fontSizeStyle = botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"]?.size || botStyles.medium.size;
    const botMsgBg = this.props?.theme?.v3?.body?.bot_message?.bg_color;
    const cardBgColor = botMsgBg && botMsgBg !== "#3F51B5" ? botMsgBg : "#EFF1F5";
    const botMsgColor = this.props?.theme?.v3?.body?.bot_message?.color;
    const textColor = botMsgColor && botMsgColor !== "#FFFFFF" ? botMsgColor : TEMPLATE_STYLE_VALUES.TEXT_COLOR || "#1D2939";
    const isBackgroundInverted = payload?.variation === "backgroundInverted";
    const isTextInverted = payload?.variation === "textInverted";
    const bodyBtn = this.props?.theme?.v3?.body?.buttons || this.props?.theme?.v3?.body?.button;
    const bodyBtnBg = bodyBtn?.bg_color || bodyBtn?.bgColor;
    const bodyBtnColor = bodyBtn?.color || bodyBtn?.textColor;
    let buttonBgColor = bodyBtnBg || btheme.ACTIVE_BG_COLOR || bbtheme.BUBBLE_RIGHT_BG_COLOR || "#205493";
    let buttonBorderColor = bodyBtnBg || btheme.ACTIVE_BG_COLOR || bbtheme.BUBBLE_LEFT_BG_COLOR || "#205493";
    let buttonTextColor = bodyBtnColor || btheme.ACTIVE_TXT_COLOR || bbtheme.BUBBLE_RIGHT_TEXT_COLOR || Color_default.white;
    if (isBackgroundInverted) {
      buttonBgColor = bodyBtnBg || bbtheme.BUBBLE_RIGHT_BG_COLOR;
      buttonTextColor = bodyBtnColor || bbtheme.BUBBLE_RIGHT_TEXT_COLOR;
      buttonBorderColor = bodyBtnBg || bbtheme.BUBBLE_RIGHT_BG_COLOR;
    } else if (isTextInverted) {
      buttonBgColor = Color_default.white;
      buttonTextColor = bodyBtnBg || bbtheme.BUBBLE_RIGHT_BG_COLOR;
      buttonBorderColor = bodyBtnBg || bbtheme.BUBBLE_LEFT_BG_COLOR;
    }
    const themeSeparator = this.props?.theme?.v3?.body?.agent_message?.separator;
    const isValidSeparatorColor = typeof themeSeparator === "string" && themeSeparator.trim() !== "" && themeSeparator !== "line" && themeSeparator !== "2" && (themeSeparator.startsWith("#") || themeSeparator.startsWith("rgb") || themeSeparator.startsWith("hsl"));
    const dividerColor = isValidSeparatorColor ? themeSeparator : "#E5E7EB";
    const templateType = rawPayload?.template_type || payload?.template_type || TEMPLATE_TYPES.PDF_DOWNLOAD_TEMPLATE;
    const cardWidth = Math.min(getWindowWidth() * 0.82, 380);
    return /* @__PURE__ */ React79.createElement(
      View66,
      {
        pointerEvents: this.state.isLoading ? "none" : "auto",
        style: [
          styles61.mainContainer,
          {
            width: cardWidth,
            backgroundColor: cardBgColor
          }
        ]
      },
      this.state.isLoading && /* @__PURE__ */ React79.createElement(View66, { style: styles61.overlayLoader, pointerEvents: "auto" }, /* @__PURE__ */ React79.createElement(View66, { style: styles61.loaderBox }, /* @__PURE__ */ React79.createElement(ArcSpinnerLoader_default, { size: 42, strokeWidth: 3.8, color: buttonBgColor }))),
      headerMsg ? /* @__PURE__ */ React79.createElement(
        Text49,
        {
          style: [
            styles61.headerText,
            {
              color: textColor,
              fontFamily
            },
            fontSizeStyle
          ]
        },
        headerMsg
      ) : null,
      buttons.length > 0 ? /* @__PURE__ */ React79.createElement(View66, { style: styles61.buttonsContainer }, buttons.map(
        (btn, index) => this.renderButton(
          btn,
          index,
          buttons.length,
          buttonBgColor,
          buttonBorderColor,
          buttonTextColor,
          textColor,
          fontFamily,
          fontSizeStyle,
          templateType
        )
      )) : null,
      footerMsg ? /* @__PURE__ */ React79.createElement(View66, { style: styles61.footerContainer }, /* @__PURE__ */ React79.createElement(View66, { style: [styles61.divider, { backgroundColor: dividerColor }] }), /* @__PURE__ */ React79.createElement(
        Text49,
        {
          style: [
            styles61.footerText,
            {
              color: textColor,
              fontFamily
            },
            fontSizeStyle
          ]
        },
        footerMsg
      )) : null
    );
  }
};
var styles61 = StyleSheet59.create({
  mainContainer: {
    borderRadius: 14,
    padding: 14,
    marginVertical: 4,
    marginLeft: 0,
    marginRight: 0,
    position: "relative",
    overflow: "hidden"
  },
  overlayLoader: {
    ...StyleSheet59.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.75)",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999
  },
  loaderBox: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  headerText: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    lineHeight: 20,
    marginBottom: 14
  },
  buttonsContainer: {
    width: "100%"
  },
  buttonItemContainer: {
    width: "100%",
    marginBottom: 14
  },
  lastButtonItemContainer: {
    marginBottom: 6
  },
  buttonTitle: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "500",
    lineHeight: 20,
    marginBottom: 8
  },
  button: {
    width: "100%",
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 0,
    paddingHorizontal: 8
  },
  buttonText: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 20,
    textAlign: "center"
  },
  footerContainer: {
    width: "100%",
    marginTop: 6
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: "#E5E7EB",
    marginTop: 6,
    marginBottom: 12
  },
  footerText: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    lineHeight: 20
  }
});

// bot-sdk/templates/PdfDataResponseTemplate.tsx
init_esm_shims();
import * as React80 from "react";
import { NativeModules, Platform as Platform13, Share } from "react-native";
import Toast3 from "react-native-toast-message";
var processedKeys = /* @__PURE__ */ new Set();
var cachedRNFS = null;
var cachedFileViewer = null;
var cachedBlobUtil = null;
var getNativeFileModules = () => {
  if (!cachedRNFS) {
    try {
      const nm = NativeModules;
      if (nm && (nm.RNFSManager || Platform13.OS === "android")) {
        const mod = __require("react-native-fs");
        cachedRNFS = mod?.default || mod;
      }
    } catch (e) {
    }
  }
  if (!cachedBlobUtil) {
    try {
      const nm = NativeModules;
      if (nm && nm.ReactNativeBlobUtil) {
        const mod = __require("react-native-blob-util");
        cachedBlobUtil = mod?.default || mod;
      }
    } catch (e) {
    }
  }
  if (!cachedFileViewer) {
    try {
      const nm = NativeModules;
      if (nm && nm.RNFileViewer) {
        const mod = __require("react-native-file-viewer");
        cachedFileViewer = mod?.default || mod;
      }
    } catch (e) {
    }
  }
  return {
    RNFS: cachedRNFS,
    RNBlobUtil: cachedBlobUtil,
    FileViewer: cachedFileViewer
  };
};
var getDocumentDirectory = () => {
  const { RNFS: RNFS5, RNBlobUtil: RNBlobUtil2 } = getNativeFileModules();
  if (RNFS5 && RNFS5.DocumentDirectoryPath) {
    return RNFS5.DocumentDirectoryPath;
  }
  if (RNBlobUtil2 && RNBlobUtil2.fs?.dirs?.DocumentDir) {
    return RNBlobUtil2.fs.dirs.DocumentDir;
  }
  return null;
};
var writeBase64ToFile = async (filePath, base64Data) => {
  const { RNFS: RNFS5, RNBlobUtil: RNBlobUtil2 } = getNativeFileModules();
  if (RNFS5 && typeof RNFS5.writeFile === "function") {
    await RNFS5.writeFile(filePath, base64Data, "base64");
    return true;
  }
  if (RNBlobUtil2 && RNBlobUtil2.fs && typeof RNBlobUtil2.fs.writeFile === "function") {
    await RNBlobUtil2.fs.writeFile(filePath, base64Data, "base64");
    return true;
  }
  console.warn(
    "PdfDataResponseTemplate: Neither react-native-fs nor react-native-blob-util is available to write file"
  );
  return false;
};
var openOrSharePdf = async (filePath, fileName) => {
  const { FileViewer: FileViewer2 } = getNativeFileModules();
  if (FileViewer2 && typeof FileViewer2.open === "function") {
    try {
      await FileViewer2.open(filePath, {
        showOpenWithDialog: true,
        showAppsSuggestions: true
      });
      console.log("PdfDataResponseTemplate: PDF opened with FileViewer");
      return;
    } catch (openErr) {
      console.log(
        "PdfDataResponseTemplate: FileViewer.open error, falling back to Share:",
        openErr
      );
    }
  }
  try {
    const fileUri = Platform13.OS === "android" && !filePath.startsWith("file://") ? `file://${filePath}` : filePath;
    await Share.share(
      Platform13.OS === "ios" ? {
        url: fileUri,
        title: fileName
      } : {
        title: fileName,
        message: `PDF Downloaded: ${fileName}`,
        url: fileUri
      },
      {
        dialogTitle: `Open ${fileName}`
      }
    );
  } catch (shareErr) {
    console.log("PdfDataResponseTemplate: Share fallback error:", shareErr);
  }
};
function cleanBase64(raw) {
  if (!raw || typeof raw !== "string") {
    return "";
  }
  let cleaned = raw.trim();
  if (cleaned.includes("base64,")) {
    cleaned = cleaned.split("base64,")[1] || cleaned;
  }
  return cleaned.replace(/[\r\n\s]+/g, "");
}
function formatFileName(rawName) {
  let name = (rawName || "downloaded_document").trim();
  name = name.replace(/[/\\?%*:|"<>]/g, "_");
  if (!name.toLowerCase().endsWith(".pdf")) {
    name += ".pdf";
  }
  return name;
}
function extractPdfCards(payload) {
  if (!payload) {
    return [];
  }
  let data = payload;
  if (data?.payload && (data.payload.pdfData || data.payload.cards || data.payload.PDFData)) {
    data = data.payload;
  }
  let rawCards = [];
  if (Array.isArray(data?.pdfData?.body?.cards)) {
    rawCards = data.pdfData.body.cards;
  } else if (data?.pdfData?.body?.cards && typeof data.pdfData.body.cards === "object") {
    rawCards = [data.pdfData.body.cards];
  } else if (Array.isArray(data?.body?.cards)) {
    rawCards = data.body.cards;
  } else if (data?.body?.cards && typeof data.body.cards === "object") {
    rawCards = [data.body.cards];
  } else if (Array.isArray(data?.pdfData?.cards)) {
    rawCards = data.pdfData.cards;
  } else if (Array.isArray(data?.cards)) {
    rawCards = data.cards;
  } else if (data?.cards && typeof data.cards === "object") {
    rawCards = [data.cards];
  } else if (data?.PDFData || data?.pdfData?.PDFData) {
    const rawPdf = data?.PDFData || data?.pdfData?.PDFData;
    if (typeof rawPdf === "string") {
      rawCards = [
        {
          PDFData: rawPdf,
          fileName: data?.fileName || data?.pdfData?.fileName || "document"
        }
      ];
    }
  }
  const result = [];
  for (const card of rawCards) {
    if (!card)
      continue;
    const pdf = card.PDFData || card.pdfData || card.pdf_data || card.data || card.fileData;
    const name = card.fileName || card.filename || card.FileName || card.name || "document";
    if (typeof pdf === "string" && pdf.trim().length > 0) {
      result.push({
        PDFData: pdf.trim(),
        fileName: String(name).trim()
      });
    }
  }
  return result;
}
var downloadPdfDataResponse = async (payload, messageId, isHistory) => {
  if (isHistory === true || payload?.isHistory === true || payload?.isFromHistory === true || payload?.payload?.isHistory === true) {
    console.log("PdfDataResponseTemplate: Skipping download on history");
    hidePdfDownloadLoader(false);
    return [];
  }
  const cards = extractPdfCards(payload);
  if (!cards || cards.length === 0) {
    console.warn("PdfDataResponseTemplate: No PDF cards found in payload");
    hidePdfDownloadLoader(false);
    return [];
  }
  const destDir = getDocumentDirectory();
  if (!destDir) {
    console.warn("PdfDataResponseTemplate: No document directory available");
    hidePdfDownloadLoader(false);
    return [];
  }
  const savedPaths = [];
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const fileName = formatFileName(card.fileName);
    const base64Data = cleanBase64(card.PDFData);
    if (!base64Data) {
      continue;
    }
    const dedupKey = messageId ? `${messageId}_${fileName}_${i}` : `${fileName}_${base64Data.slice(0, 40)}`;
    if (processedKeys.has(dedupKey)) {
      console.log(
        "PdfDataResponseTemplate: File already processed, skipping duplicate:",
        fileName
      );
      continue;
    }
    processedKeys.add(dedupKey);
    try {
      const filePath = `${destDir}/${fileName}`;
      console.log("PdfDataResponseTemplate: Saving PDF file to:", filePath);
      const success = await writeBase64ToFile(filePath, base64Data);
      if (!success) {
        continue;
      }
      savedPaths.push(filePath);
      try {
        Toast3.show({
          type: "success",
          text1: "PDF Downloaded",
          text2: fileName
        });
      } catch (toastErr) {
      }
      await openOrSharePdf(filePath, fileName);
    } catch (error) {
      console.error("PdfDataResponseTemplate: Error writing PDF file:", error);
      try {
        Toast3.show({
          type: "error",
          text1: "Download Failed",
          text2: fileName
        });
      } catch (tErr) {
      }
    }
  }
  if (savedPaths.length > 0) {
    hidePdfDownloadLoader(true);
  } else {
    hidePdfDownloadLoader(false);
  }
  return savedPaths;
};
var PdfDataResponseTemplate = class extends React80.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasProcessed: false
    };
  }
  componentDidMount() {
  }
  componentDidUpdate() {
  }
  render() {
    return null;
  }
};

// bot-sdk/templates/InternalAppNavigationTemplate.tsx
init_esm_shims();
import * as React81 from "react";
init_Color();
import {
  StyleSheet as StyleSheet60,
  Text as Text50,
  TouchableOpacity as TouchableOpacity39,
  View as View67
} from "react-native";
import ParsedText3 from "react-native-parsed-text";
init_Constant();
init_helpers();
var InternalAppNavigationTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    const initialDisabled = /* @__PURE__ */ new Set();
    let buttons = props?.payload?.buttons || [];
    if (!buttons || buttons.length === 0) {
      const textToParse = props?.payload?.title || props?.payload?.text || props?.payload?.heading || (typeof props?.payload === "string" ? props.payload : null);
      if (typeof textToParse === "string" && textToParse.includes("$navigationStart$") && textToParse.includes("$navigationEnd$")) {
        const parsed = parseInternalAppNavigationText(textToParse);
        if (parsed?.buttons) {
          buttons = parsed.buttons;
        }
      }
    }
    buttons.forEach((btn, idx) => {
      if (btn?.disabled || btn?.isDownloaded) {
        initialDisabled.add(idx);
      }
    });
    this.state = {
      disabledIndices: initialDisabled,
      clickedIndices: /* @__PURE__ */ new Set()
    };
  }
  isViewDisable = () => {
    return false;
  };
  renderButton = (btn, index, totalButtons, buttonBgColor, buttonBorderColor, buttonTextColor, isTextInverted, fontFamily, fontSizeStyle, templateType) => {
    const isLastButton = index === totalButtons - 1;
    const buttonTitle = btn?.title || "";
    const isButtonDisabled = btn?.disabled === true || btn?.isDownloaded === true || this.state.disabledIndices?.has(index);
    const currentBgColor = isButtonDisabled ? "#DDDDDD" : buttonBgColor;
    const currentBorderColor = isButtonDisabled ? "#DDDDDD" : buttonBorderColor;
    const currentTextColor = isButtonDisabled ? "#7D7D7D" : buttonTextColor;
    return /* @__PURE__ */ React81.createElement(
      View67,
      {
        key: `internal_nav_btn_${index}`,
        style: [
          styles62.buttonItemContainer,
          !isLastButton && styles62.buttonSpacing
        ]
      },
      /* @__PURE__ */ React81.createElement(
        TouchableOpacity39,
        {
          disabled: isButtonDisabled,
          activeOpacity: 0.7,
          style: [
            styles62.button,
            {
              backgroundColor: currentBgColor,
              borderColor: currentBorderColor,
              borderWidth: isTextInverted || isButtonDisabled ? 1 : 0
            }
          ],
          onPress: () => {
            if (isButtonDisabled) {
              return;
            }
            const clickHandler = this.props.onListItemClick || this.props.payload?.onListItemClick;
            if (clickHandler) {
              clickHandler(
                templateType || TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE,
                btn
              );
            }
          }
        },
        /* @__PURE__ */ React81.createElement(
          Text50,
          {
            style: [
              styles62.buttonText,
              {
                color: currentTextColor,
                fontFamily,
                fontSize: 14
              }
            ]
          },
          buttonTitle
        )
      )
    );
  };
  render() {
    const rawPayload = this.props?.payload;
    if (!rawPayload) {
      return null;
    }
    const payload = rawPayload?.payload && typeof rawPayload.payload === "object" && !rawPayload.buttons ? rawPayload.payload : rawPayload;
    let title = payload?.title || payload?.text || payload?.heading || "";
    let buttons = payload?.buttons || [];
    if ((!buttons || buttons.length === 0) && typeof title === "string" && title.includes("$navigationStart$") && title.includes("$navigationEnd$")) {
      const parsed = parseInternalAppNavigationText(title);
      if (parsed) {
        title = parsed.title;
        buttons = parsed.buttons;
      }
    }
    const theme = this.props?.theme || this.context;
    const btheme = getButtonTheme(theme);
    const bbtheme = getBubbleTheme(theme);
    const fontFamily = theme?.v3?.body?.font?.family || TEMPLATE_STYLE_VALUES.FONT_FAMILY || "Inter";
    const fontSizeStyle = botStyles[theme?.v3?.body?.font?.size || "medium"]?.size || botStyles.medium.size;
    const cardBgColor = bbtheme?.BUBBLE_LEFT_BG_COLOR;
    const textColor = bbtheme?.BUBBLE_LEFT_TEXT_COLOR;
    const bodyBtn = theme?.v3?.body?.buttons || theme?.v3?.body?.button;
    const bodyBtnBg = bodyBtn?.bg_color || bodyBtn?.bgColor || btheme.ACTIVE_BG_COLOR;
    const bodyBtnColor = bodyBtn?.color || bodyBtn?.textColor || btheme.ACTIVE_TXT_COLOR;
    const linkColor = bodyBtn?.border_color || bodyBtn?.borderColor || bodyBtnBg || "#002259";
    const isBackgroundInverted = payload?.variation === "backgroundInverted";
    const isTextInverted = payload?.variation === "textInverted";
    let buttonBgColor = bodyBtnBg || "#1B365D";
    let buttonBorderColor = bodyBtnBg || "#1B365D";
    let buttonTextColor = bodyBtnColor || "#FFFFFF";
    if (isTextInverted) {
      buttonBgColor = Color_default.white;
      buttonBorderColor = bodyBtnBg || "#1B365D";
      buttonTextColor = bodyBtnBg || "#1B365D";
    } else if (isBackgroundInverted) {
      buttonBgColor = bodyBtnBg || bbtheme.BUBBLE_RIGHT_BG_COLOR;
      buttonBorderColor = bodyBtnBg || bbtheme.BUBBLE_RIGHT_BG_COLOR;
      buttonTextColor = bodyBtnColor || bbtheme.BUBBLE_RIGHT_TEXT_COLOR;
    }
    const templateType = rawPayload?.template_type || payload?.template_type || TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE;
    const cardWidth = Math.min(getWindowWidth() * 0.82, 380);
    const bubbleRadiusStyle = leftBubbleStyles[theme?.v3?.body?.bubble_style || "balloon"]?.bubble_style || {
      borderRadius: 8
    };
    const formattedTitle = typeof title === "string" ? sanitizeHtmlToPlainText(title) : title ? String(title) : "";
    return /* @__PURE__ */ React81.createElement(
      View67,
      {
        pointerEvents: "auto",
        style: [
          styles62.mainContainer,
          bubbleRadiusStyle,
          {
            width: cardWidth,
            backgroundColor: cardBgColor
          }
        ]
      },
      formattedTitle ? /* @__PURE__ */ React81.createElement(
        ParsedText3,
        {
          style: [
            styles62.titleText,
            {
              color: textColor,
              fontFamily,
              fontSize: 14,
              fontWeight: "400",
              fontStyle: "normal",
              lineHeight: 20,
              marginBottom: buttons.length > 0 ? 16 : 0
            }
          ],
          parse: getParseList(theme, linkColor)
        },
        formattedTitle
      ) : null,
      buttons.length > 0 ? /* @__PURE__ */ React81.createElement(View67, { style: styles62.buttonsContainer }, buttons.map(
        (btn, index) => this.renderButton(
          btn,
          index,
          buttons.length,
          buttonBgColor,
          buttonBorderColor,
          buttonTextColor,
          isTextInverted,
          fontFamily,
          fontSizeStyle,
          templateType
        )
      )) : null
    );
  }
};
var styles62 = StyleSheet60.create({
  mainContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    marginLeft: 0,
    marginRight: 0
  },
  titleText: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20,
    marginTop: 0,
    marginBottom: 16,
    marginLeft: 0,
    marginRight: 0
  },
  buttonsContainer: {
    width: "100%",
    flexDirection: "column"
  },
  buttonItemContainer: {
    width: "100%"
  },
  buttonSpacing: {
    paddingBottom: 12
  },
  button: {
    width: "100%",
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center"
  },
  buttonText: {
    fontSize: 14,
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    fontWeight: "600",
    textAlign: "center"
  }
});

// bot-sdk/templates/DisplayClaimsTemplate.tsx
init_esm_shims();
import * as React83 from "react";
init_Constant();
import {
  Clipboard,
  StyleSheet as StyleSheet62,
  Text as Text52,
  TouchableOpacity as TouchableOpacity40,
  View as View69
} from "react-native";
import Svg13, { Path as Path11 } from "react-native-svg";
import KoreBotClient from "rn-kore-bot-socket-lib-v79";

// bot-sdk/chat/components/Time.tsx
init_esm_shims();
init_Color();
init_helpers();
import * as React82 from "react";
import { StyleSheet as StyleSheet61, Text as Text51, View as View68 } from "react-native";
import dayjs8 from "dayjs";
import "dayjs/locale/en";
import "dayjs/locale/en";
import advancedFormat4 from "dayjs/plugin/advancedFormat";
import customParseFormat4 from "dayjs/plugin/customParseFormat";
dayjs8.extend(advancedFormat4);
dayjs8.extend(customParseFormat4);
var containerStyle = {
  //marginLeft: 5,
  // marginRight: 10,
  marginBottom: 5,
  backgroundColor: "transparent"
};
var textStyle2 = {
  fontSize: normalize(10),
  backgroundColor: "transparent",
  textAlign: "right",
  marginTop: 5,
  opacity: 0.8
};
var styles63 = {
  main_con: {
    flexDirection: "row",
    backgroundColor: "transparent",
    minHeight: normalize(20),
    justifyContent: "center",
    alignItems: "center"
  },
  left: StyleSheet61.create({
    container: {
      ...containerStyle,
      marginTop: 1
    },
    text: {
      color: Color_default.timeTextColor,
      ...textStyle2
    }
  }),
  center: StyleSheet61.create({
    container: {
      ...containerStyle
    },
    text: {
      color: Color_default.timeTextColor,
      ...textStyle2
    }
  }),
  right: StyleSheet61.create({
    container: {
      ...containerStyle,
      marginTop: 0
    },
    text: {
      // color: Color.white,
      ...textStyle2
    }
  })
};
var Time = class extends BaseView_default {
  static contextType = ThemeContext;
  // private actionSheet: any;
  constructor(props) {
    super(props);
  }
  static defaultProps;
  // call this function, passing-in your date
  dateToFromNowDaily = (myDate) => {
    const now = dayjs8();
    const date = dayjs8(myDate);
    const diffInDays = date.diff(now, "day");
    const timeStr = date.format("hh:mm");
    const ampm = date.format("A") === "PM" ? "p.m." : "a.m.";
    if (diffInDays === -1) {
      return `${timeStr} ${ampm} Yesterday`;
    } else if (diffInDays === 0) {
      return `${timeStr} ${ampm} Today`;
    } else if (diffInDays === 1) {
      return `${timeStr} ${ampm} Tomorrow`;
    } else if (diffInDays < -1 && diffInDays >= -7) {
      return `${timeStr} ${ampm} ` + date.format("dddd");
    } else if (diffInDays > 1 && diffInDays <= 7) {
      return `${timeStr} ${ampm} ` + date.format("dddd");
    } else {
      return `${timeStr} ${ampm} ` + date.format("MM/DD/YYYY");
    }
  };
  render() {
    const { position, createdOn } = this.props;
    if (createdOn && position) {
      return /* @__PURE__ */ React82.createElement(View68, { style: { backgroundColor: "transparent" } }, /* @__PURE__ */ React82.createElement(
        Text51,
        {
          style: [
            {
              fontSize: 13,
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: 19.5,
              color: this.props?.textColor || this.props?.theme?.v3?.body?.time_stamp?.color || "#6B7280",
              fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
            }
          ]
        },
        this.dateToFromNowDaily(createdOn)
      ));
    }
    return /* @__PURE__ */ React82.createElement(React82.Fragment, null);
  }
};

// bot-sdk/templates/DisplayClaimsTemplate.tsx
var formatCamelCaseToLabel = (key) => {
  if (!key || typeof key !== "string") {
    return "";
  }
  const spaced = key.replace(/([A-Z])/g, " $1").replace(/[_\-]+/g, " ").toLowerCase().trim();
  return spaced ? spaced.charAt(0).toUpperCase() + spaced.slice(1) : "";
};
var getBrandingButtonColor = (theme) => {
  const STATIC_COLOR = "#2574BB";
  const bodyBtn = theme?.v3?.body?.buttons || theme?.v3?.body?.button || theme?.body?.buttons;
  const btnBg = bodyBtn?.bg_color || bodyBtn?.bgColor;
  if (btnBg && typeof btnBg === "string" && btnBg.trim().length > 0) {
    return btnBg.trim();
  }
  return STATIC_COLOR;
};
var CopyIcon = ({
  size = 12,
  color = "#2574BB"
}) => /* @__PURE__ */ React83.createElement(Svg13, { width: size, height: size, viewBox: "0 0 24 24", fill: "none" }, /* @__PURE__ */ React83.createElement(
  Path11,
  {
    d: "M8 4V16C8 17.1 8.9 18 10 18H18C19.1 18 20 17.1 20 16V4C20 2.9 19.1 2 18 2H10C8.9 2 8 2.9 8 4Z",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }
), /* @__PURE__ */ React83.createElement(
  Path11,
  {
    d: "M16 18V20C16 21.1 15.1 22 14 22H6C4.9 22 4 21.1 4 20V8C4 6.9 4.9 6 6 6H8",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }
));
var RightArrowIcon = ({
  size = 18,
  color = "#2574BB"
}) => /* @__PURE__ */ React83.createElement(Svg13, { width: size, height: size, viewBox: "0 0 24 24", fill: "none" }, /* @__PURE__ */ React83.createElement(
  Path11,
  {
    d: "M9 18L15 12L9 6",
    stroke: color,
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }
));
var DisplayClaimsTemplate = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      copiedClaimNumber: null
    };
  }
  handleCopyClaimNumber = (claimNumber) => {
    const cleanNumber = claimNumber.replace(/^#/, "").trim();
    if (!cleanNumber) {
      return;
    }
    try {
      if (Clipboard && typeof Clipboard.setString === "function") {
        Clipboard.setString(cleanNumber);
      }
    } catch (e) {
      try {
        const RNCClipboard = __require("@react-native-clipboard/clipboard");
        const clip = RNCClipboard?.default || RNCClipboard;
        clip?.setString?.(cleanNumber);
      } catch (err) {
        console.warn("Clipboard copy error:", err);
      }
    }
    this.setState({ copiedClaimNumber: cleanNumber });
    setTimeout(() => {
      this.setState(
        (prevState) => prevState.copiedClaimNumber === cleanNumber ? { copiedClaimNumber: null } : null
      );
    }, 2e3);
  };
  handleCardAction = (item, templateType) => {
    const rawClaimNum = String(item?.claimNumber || "").trim();
    const cleanClaimNum = rawClaimNum.replace(/^#/, "").trim();
    const msgToSend = `More details for ${cleanClaimNum}`;
    if (this.props.onListItemClick) {
      this.props.onListItemClick(
        templateType || TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS,
        {
          ...item,
          payload: msgToSend,
          claimNumber: cleanClaimNum
        }
      );
    } else {
      try {
        KoreBotClient.getInstance()?.sendMessage(
          msgToSend,
          msgToSend
        );
      } catch (e) {
        console.log("Error sending claimNumber via WebSocket:", e);
      }
    }
  };
  getStatusBadgeStyle = (statusStr) => {
    const status = (statusStr || "").trim().toLowerCase();
    if (status === "completed" || status === "finalised" || status === "finalized" || status === "paid") {
      return {
        badgeContainer: {
          backgroundColor: "#0D4877",
          borderColor: "#0D4877",
          borderWidth: 1
        },
        badgeText: {
          color: "#FFFFFF"
        }
      };
    }
    if (status === "denied") {
      return {
        badgeContainer: {
          backgroundColor: "#FFECEC",
          borderColor: "#FFECEC",
          borderWidth: 1
        },
        badgeText: {
          color: "#AD2929"
        }
      };
    }
    return {
      badgeContainer: {
        backgroundColor: "#F4F2F0",
        borderColor: "#DDD",
        borderWidth: 1
      },
      badgeText: {
        color: "#282828"
      }
    };
  };
  renderCard = (item, index, totalCards, moreDetailBtnName, templateType, fontFamily, brandingBtnColor, botMsgColor = "#282828") => {
    const isLastCard = index === totalCards - 1;
    const activeBtnColor = brandingBtnColor || "#2574BB";
    const rawClaimNum = String(item?.claimNumber || "").trim();
    const displayClaimNum = rawClaimNum.startsWith("#") ? rawClaimNum : `#${rawClaimNum}`;
    const claimStatusText = item?.claimStatus ? item.claimStatus.charAt(0).toUpperCase() + item.claimStatus.slice(1) : "";
    const badgeStyle = this.getStatusBadgeStyle(item?.claimStatus);
    const dateKey = "dateOfService";
    const dateValue = item?.dateOfService || "";
    const memberKey = "memberName" in item ? "memberName" : "patientName" in item ? "patientName" : "memberName";
    const memberValue = item?.memberName || item?.patientName || "";
    const oweKey = "whatYouOwe" in item ? "whatYouOwe" : "totalMemberLiability" in item ? "totalMemberLiability" : "whatYouOwe";
    const oweValue = item?.whatYouOwe || item?.totalMemberLiability || "";
    const chargedKey = "totalCharged";
    const chargedValue = item?.totalCharged || "";
    return /* @__PURE__ */ React83.createElement(
      View69,
      {
        key: `claim-card-${index}`,
        style: [styles64.card, isLastCard && styles64.lastCard]
      },
      /* @__PURE__ */ React83.createElement(View69, { style: styles64.headerRow }, /* @__PURE__ */ React83.createElement(View69, { style: [styles64.badge, badgeStyle.badgeContainer] }, /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.badgeText,
            badgeStyle.badgeText,
            fontFamily ? { fontFamily } : null
          ]
        },
        claimStatusText
      )), /* @__PURE__ */ React83.createElement(View69, { style: styles64.claimNumberContainer }, /* @__PURE__ */ React83.createElement(
        TouchableOpacity40,
        {
          activeOpacity: 0.7,
          hitSlop: { top: 8, bottom: 8, left: 8, right: 8 },
          style: styles64.copyButton,
          accessibilityRole: "button",
          accessibilityLabel: `Copy claim number ${rawClaimNum}`,
          onPress: () => this.handleCopyClaimNumber(rawClaimNum)
        },
        /* @__PURE__ */ React83.createElement(CopyIcon, { size: 12, color: activeBtnColor })
      ), /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.claimNumberText,
            fontFamily ? { fontFamily } : null
          ]
        },
        displayClaimNum
      ))),
      item?.providerName ? /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.providerName,
            { color: botMsgColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        item.providerName
      ) : null,
      /* @__PURE__ */ React83.createElement(View69, { style: styles64.gridContainer }, /* @__PURE__ */ React83.createElement(View69, { style: styles64.gridRow }, /* @__PURE__ */ React83.createElement(View69, { style: styles64.gridColumnLeft }, /* @__PURE__ */ React83.createElement(Text52, { style: [styles64.gridLabel, fontFamily ? { fontFamily } : null] }, `${formatCamelCaseToLabel(dateKey)}:`), /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.gridValueMedium,
            { color: botMsgColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        dateValue
      )), /* @__PURE__ */ React83.createElement(View69, { style: styles64.gridColumnRight }, /* @__PURE__ */ React83.createElement(Text52, { style: [styles64.gridLabel, fontFamily ? { fontFamily } : null] }, `${formatCamelCaseToLabel(memberKey)}:`), /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.gridValueMedium,
            { color: botMsgColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        memberValue
      ))), /* @__PURE__ */ React83.createElement(View69, { style: [styles64.gridRow, styles64.lastGridRow] }, /* @__PURE__ */ React83.createElement(View69, { style: styles64.gridColumnLeft }, /* @__PURE__ */ React83.createElement(Text52, { style: [styles64.gridLabel, fontFamily ? { fontFamily } : null] }, `${formatCamelCaseToLabel(oweKey)}:`), /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.gridValueBold,
            { color: botMsgColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        oweValue
      )), /* @__PURE__ */ React83.createElement(View69, { style: styles64.gridColumnRight }, /* @__PURE__ */ React83.createElement(Text52, { style: [styles64.gridLabel, fontFamily ? { fontFamily } : null] }, `${formatCamelCaseToLabel(chargedKey)}:`), /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.gridValueBold,
            { color: botMsgColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        chargedValue
      )))),
      /* @__PURE__ */ React83.createElement(
        TouchableOpacity40,
        {
          activeOpacity: 0.7,
          style: styles64.actionButton,
          accessibilityRole: "button",
          accessibilityLabel: moreDetailBtnName,
          onPress: () => this.handleCardAction(item, templateType)
        },
        /* @__PURE__ */ React83.createElement(
          Text52,
          {
            style: [
              styles64.actionButtonText,
              { color: activeBtnColor },
              fontFamily ? { fontFamily } : null
            ]
          },
          moreDetailBtnName
        ),
        /* @__PURE__ */ React83.createElement(RightArrowIcon, { size: 18, color: activeBtnColor })
      )
    );
  };
  render() {
    let rawPayload = this.props?.payload;
    if (typeof rawPayload === "string") {
      try {
        rawPayload = JSON.parse(rawPayload);
      } catch (e) {
      }
    }
    let payload = rawPayload?.payload && typeof rawPayload.payload === "object" ? rawPayload.payload : rawPayload;
    if (typeof payload === "string") {
      try {
        payload = JSON.parse(payload);
      } catch (e) {
      }
    }
    const headerMsg = payload?.header_msg || payload?.headerMsg;
    const footerMsg = payload?.footer_msg || payload?.footerMsg;
    const moreDetailBtnName = payload?.moreDetailBtnName || "More details";
    let rawButtons = payload?.buttons;
    if (typeof rawButtons === "string") {
      try {
        rawButtons = JSON.parse(rawButtons);
      } catch (e) {
      }
    }
    const buttons = Array.isArray(rawButtons) ? rawButtons : [];
    const templateType = rawPayload?.template_type || payload?.template_type || TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS;
    const activeTheme = this.props?.theme || this.context;
    const fontFamily = activeTheme?.v3?.body?.font?.family || TEMPLATE_STYLE_VALUES.FONT_FAMILY;
    const brandingBtnColor = getBrandingButtonColor(activeTheme);
    const botMsgBg = this.props?.theme?.v3?.body?.bot_message?.bg_color || this.props?.theme?.body?.bot_message?.bg_color || this.props?.theme?.body?.botMessage?.bgColor;
    const cardBgColor = botMsgBg && botMsgBg !== "#3F51B5" ? botMsgBg : "#EFF1F5";
    const botMsgColor = this.props?.theme?.v3?.body?.bot_message?.color || this.props?.theme?.body?.bot_message?.color || this.props?.theme?.body?.botMessage?.color || "#282828";
    const headerTextColor = botMsgColor;
    const cardWidth = Math.min(getWindowWidth() * 0.85, 380);
    return /* @__PURE__ */ React83.createElement(View69, { style: { width: cardWidth } }, /* @__PURE__ */ React83.createElement(
      View69,
      {
        style: [
          styles64.mainContainer,
          {
            width: cardWidth,
            backgroundColor: cardBgColor
          }
        ]
      },
      headerMsg ? /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.headerText,
            { color: headerTextColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        headerMsg
      ) : null,
      buttons.map(
        (item, index) => this.renderCard(
          item,
          index,
          buttons.length,
          moreDetailBtnName,
          templateType,
          fontFamily,
          brandingBtnColor,
          botMsgColor
        )
      )
    ), footerMsg && typeof footerMsg === "string" && footerMsg.trim().length > 0 ? this.renderFooterMessage(
      footerMsg.trim(),
      fontFamily,
      cardBgColor,
      headerTextColor
    ) : null);
  }
  renderFooterMessage = (footerMsg, fontFamily, cardBgColor, textColor) => {
    const theme = this.props?.theme;
    const botName = KoreBotClient.getInstance()?.getBotName?.() || "Digital Advocate";
    const primaryTextColor = theme?.v3?.general?.colors?.primary_text || "#111827";
    const createdOn = this.props.currentMessage?.createdOn || this.props.currentMessage?.created_at || this.props.currentMessage?.timeMillis || (/* @__PURE__ */ new Date()).toISOString();
    return /* @__PURE__ */ React83.createElement(View69, { style: styles64.footerMessageWrapper }, /* @__PURE__ */ React83.createElement(View69, { style: styles64.botHeaderRow }, /* @__PURE__ */ React83.createElement(
      Text52,
      {
        style: [
          styles64.botNameText,
          { color: primaryTextColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      botName
    ), /* @__PURE__ */ React83.createElement(
      Time,
      {
        createdOn,
        position: "left",
        theme
      }
    )), /* @__PURE__ */ React83.createElement(
      View69,
      {
        style: [
          styles64.footerBubble,
          {
            backgroundColor: cardBgColor
          }
        ]
      },
      /* @__PURE__ */ React83.createElement(
        Text52,
        {
          style: [
            styles64.footerText,
            { color: textColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        footerMsg.replace(/<br\s*\/?>/gi, "\n")
      )
    ));
  };
};
var styles64 = StyleSheet62.create({
  mainContainer: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 2,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    position: "relative",
    overflow: "hidden"
  },
  headerText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#282828",
    marginBottom: 12
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 16,
    marginBottom: 12,
    width: "100%"
  },
  lastCard: {
    marginBottom: 0
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8
  },
  badge: {
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 9999,
    alignItems: "center",
    justifyContent: "center"
  },
  badgeText: {
    fontSize: 11,
    fontStyle: "normal",
    fontWeight: "600",
    lineHeight: 16.5
  },
  claimNumberContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  copyButton: {
    width: 12,
    height: 12,
    marginRight: 4,
    justifyContent: "center",
    alignItems: "center"
  },
  claimNumberText: {
    fontSize: 12,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 16,
    color: "#666666"
  },
  providerName: {
    marginBottom: 8,
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 20,
    color: "#282828"
  },
  gridContainer: {
    width: "100%"
  },
  gridRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8
  },
  lastGridRow: {
    marginBottom: 8
  },
  gridColumnLeft: {
    flex: 1,
    paddingRight: 8
  },
  gridColumnRight: {
    flex: 1,
    paddingLeft: 8
  },
  gridLabel: {
    fontSize: 12,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 16,
    color: "#666666",
    marginBottom: 2
  },
  gridValueMedium: {
    fontSize: 12,
    fontStyle: "normal",
    fontWeight: "500",
    lineHeight: 16,
    color: "#282828"
  },
  gridValueBold: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 16,
    color: "#282828"
  },
  actionButton: {
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    marginTop: 8,
    marginBottom: 8,
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%"
  },
  actionButtonText: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20
  },
  footerMessageWrapper: {
    marginTop: 16,
    alignItems: "flex-start",
    width: "100%"
  },
  botHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 6
  },
  botNameText: {
    fontSize: 13,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 19.5,
    marginRight: 6
  },
  footerBubble: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 2,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
    maxWidth: "100%"
  },
  footerText: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20
  }
});

// bot-sdk/templates/ClaimMoreDetailsTemplate.tsx
init_esm_shims();
import * as React84 from "react";
init_Constant();
import {
  StyleSheet as StyleSheet63,
  Text as Text53,
  TouchableOpacity as TouchableOpacity41,
  View as View70
} from "react-native";
import KoreBotClient2 from "rn-kore-bot-socket-lib-v79";
var ClaimMoreDetailsTemplate = class extends BaseView_default {
  getStatusBadgeStyle = (statusStr) => {
    const status = (statusStr || "").trim().toLowerCase();
    if (status === "completed" || status === "finalised" || status === "finalized" || status === "paid") {
      return {
        container: {
          backgroundColor: "#0D4877",
          borderColor: "#0D4877",
          borderWidth: 1
        },
        text: {
          color: "#FFFFFF"
        }
      };
    }
    if (status === "pending" || status === "suspended") {
      return {
        container: {
          backgroundColor: "#F4F2F0",
          borderColor: "#DDD",
          borderWidth: 1
        },
        text: {
          color: "#282828"
        }
      };
    }
    if (status === "denied") {
      return {
        container: {
          backgroundColor: "#FFECEC",
          borderColor: "#E53A3A",
          borderWidth: 1
        },
        text: {
          color: "#AD2929"
        }
      };
    }
    return {
      container: {
        backgroundColor: "#F4F2F0",
        borderColor: "#DDD",
        borderWidth: 1
      },
      text: {
        color: "#282828"
      }
    };
  };
  parseClaimField = (item) => {
    if (!item || typeof item !== "object") {
      return null;
    }
    if (item.key && item.value !== void 0) {
      return { key: String(item.key).trim(), value: String(item.value).trim() };
    }
    if (item.title && item.value !== void 0) {
      return { key: String(item.title).trim(), value: String(item.value).trim() };
    }
    if (item.label && item.value !== void 0) {
      return { key: String(item.label).trim(), value: String(item.value).trim() };
    }
    const entries = Object.entries(item);
    if (entries.length > 0) {
      const [k, v] = entries[0];
      return { key: String(k).trim(), value: String(v ?? "").trim() };
    }
    return null;
  };
  handleLinkPress = (linkUrl, linkTitle, templateType) => {
    if (!linkUrl) {
      return;
    }
    if (this.props.onListItemClick) {
      this.props.onListItemClick(
        templateType || TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE,
        {
          url: linkUrl,
          title: linkTitle,
          payload: linkUrl,
          navigationUrl: linkUrl,
          route: linkUrl,
          routeName: linkUrl,
          LinkUrl: linkUrl,
          linkUrl
        }
      );
    } else if (this.props?.navigation?.navigate) {
      this.props.navigation.navigate(linkUrl, {
        url: linkUrl,
        title: linkTitle
      });
    } else if (linkUrl.startsWith("http://") || linkUrl.startsWith("https://")) {
      handleExternalLinkPress(linkUrl, {
        title: linkTitle,
        source: "claim_more_details"
      });
    }
  };
  renderFooterMessage = (footerMsg, fontFamily, footerBgColor, textColor) => {
    const theme = this.props?.theme;
    const botName = KoreBotClient2.getInstance()?.getBotName?.() || "Digital Advocate";
    const primaryTextColor = theme?.v3?.general?.colors?.primary_text || "#111827";
    const createdOn = this.props.currentMessage?.createdOn || this.props.currentMessage?.created_at || this.props.currentMessage?.timeMillis || (/* @__PURE__ */ new Date()).toISOString();
    return /* @__PURE__ */ React84.createElement(View70, { style: styles65.footerMessageWrapper }, /* @__PURE__ */ React84.createElement(View70, { style: styles65.botHeaderRow }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.botNameText,
          { color: primaryTextColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      botName
    ), /* @__PURE__ */ React84.createElement(
      Time,
      {
        createdOn,
        position: "left",
        theme
      }
    )), /* @__PURE__ */ React84.createElement(
      View70,
      {
        style: [
          styles65.footerBubble,
          {
            backgroundColor: footerBgColor
          }
        ]
      },
      /* @__PURE__ */ React84.createElement(
        Text53,
        {
          style: [
            styles65.footerText,
            { color: textColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        footerMsg.replace(/<br\s*\/?>/gi, "\n")
      )
    ));
  };
  render() {
    let rawPayload = this.props?.payload;
    if (typeof rawPayload === "string") {
      try {
        rawPayload = JSON.parse(rawPayload);
      } catch (e) {
      }
    }
    let payload = rawPayload?.payload && typeof rawPayload.payload === "object" ? rawPayload.payload : rawPayload;
    if (typeof payload === "string") {
      try {
        payload = JSON.parse(payload);
      } catch (e) {
      }
    }
    const moreDetailData = payload?.moreDetailData || payload;
    const claimsHeaders = moreDetailData?.claims_headers || {};
    const footerMsg = payload?.footer_msg || payload?.footerMsg;
    const templateType = rawPayload?.template_type || payload?.template_type || TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE;
    const activeTheme = this.props?.theme || this.context;
    const fontFamily = activeTheme?.v3?.body?.font?.family || TEMPLATE_STYLE_VALUES.FONT_FAMILY;
    const brandingBtnColor = getBrandingButtonColor(activeTheme);
    const botMsgColor = activeTheme?.v3?.body?.bot_message?.color || activeTheme?.body?.bot_message?.color || activeTheme?.body?.botMessage?.color;
    const textColor = botMsgColor && botMsgColor !== "#FFFFFF" ? botMsgColor : TEMPLATE_STYLE_VALUES.TEXT_COLOR || "#282828";
    const botMsgBg = activeTheme?.v3?.body?.bot_message?.bg_color || activeTheme?.body?.bot_message?.bg_color || activeTheme?.body?.botMessage?.bgColor;
    const footerBgColor = botMsgBg && botMsgBg !== "#3F51B5" ? botMsgBg : "#EFF1F5";
    const item1 = claimsHeaders?.item1 || {};
    const claimTitle = item1?.title || "Claim";
    const claimValue = item1?.value || "";
    const claimHeaderDisplay = claimValue && claimValue.startsWith("#") ? `${claimTitle} ${claimValue}` : claimValue ? `${claimTitle} #${claimValue}` : claimTitle;
    const item3 = claimsHeaders?.item3 || {};
    const statusKey = item3?.title ? `${item3.title}:` : "Status:";
    const statusValue = item3?.value || "";
    const statusBadgeStyle = this.getStatusBadgeStyle(statusValue);
    const item2 = claimsHeaders?.item2 || {};
    const memberKey = item2?.title ? `${item2.title}:` : "Member Name:";
    const memberValue = item2?.value || "";
    let rawClaims = moreDetailData?.claims;
    if (typeof rawClaims === "string") {
      try {
        rawClaims = JSON.parse(rawClaims);
      } catch (e) {
      }
    }
    const allClaimItems = Array.isArray(rawClaims) ? rawClaims.map(this.parseClaimField).filter((it) => it !== null) : [];
    const providerItem = allClaimItems.find(
      (it) => it.key.toLowerCase().includes("provider")
    );
    const providerKey = providerItem?.key ? providerItem.key.endsWith(":") ? providerItem.key : `${providerItem.key}:` : "Provider Name:";
    const providerValue = providerItem?.value || "";
    const serviceDateItem = allClaimItems.find((it) => {
      const k = it.key.toLowerCase();
      return k.includes("date of service") || k.includes("service date") || k.includes("service") && k.includes("date");
    });
    const serviceDateKey = serviceDateItem?.key ? serviceDateItem.key.endsWith(":") ? serviceDateItem.key : `${serviceDateItem.key}:` : "Date of service:";
    const serviceDateValue = serviceDateItem?.value || moreDetailData?.["Date of service"] || moreDetailData?.dateOfService || payload?.["Date of service"] || payload?.dateOfService || "";
    const finalizedDateItem = allClaimItems.find(
      (it) => it.key.toLowerCase().includes("finaliz") || it.key.toLowerCase().includes("finalis")
    );
    const finalizedKey = finalizedDateItem?.key ? finalizedDateItem.key.endsWith(":") ? finalizedDateItem.key : `${finalizedDateItem.key}:` : "Claim Finalized Date:";
    const finalizedValue = finalizedDateItem?.value || "";
    const processingMsgItem = allClaimItems.find((it) => {
      const k = it.key.toLowerCase();
      return k.includes("processing message") || k.replace(/[\s_-]+/g, "").includes("processingmessage");
    });
    const processingMessage = processingMsgItem?.value || moreDetailData?.["Processing message"] || moreDetailData?.processingMessage || moreDetailData?.["Processing Message"] || payload?.["Processing message"] || payload?.processingMessage || "";
    const denialReasonItem = allClaimItems.find((it) => {
      const k = it.key.toLowerCase();
      return k.includes("denial reason") || k.includes("denial") || k.replace(/[\s_-]+/g, "").includes("denialreason");
    });
    const denialReasonKey = denialReasonItem?.key ? denialReasonItem.key.replace(/:$/, "").trim() : "Denial Reason";
    const denialReasonValue = denialReasonItem?.value || moreDetailData?.["Denial Reason"] || moreDetailData?.denialReason || payload?.["Denial Reason"] || payload?.denialReason || "";
    const linkTitle = moreDetailData?.Linktitle || "";
    const linkUrl = moreDetailData?.LinkUrl || "";
    const gridItems = allClaimItems.filter(
      (it) => it !== providerItem && it !== serviceDateItem && it !== finalizedDateItem && it !== processingMsgItem && it !== denialReasonItem && !it.key.toLowerCase().includes("linktitle") && !it.key.toLowerCase().includes("linkurl")
    );
    const gridRows = [];
    for (let i = 0; i < gridItems.length; i += 2) {
      gridRows.push(gridItems.slice(i, i + 2));
    }
    const cardWidth = Math.min(getWindowWidth() * 0.85, 380);
    return /* @__PURE__ */ React84.createElement(View70, { style: { width: cardWidth } }, /* @__PURE__ */ React84.createElement(View70, { style: styles65.cardContainer }, /* @__PURE__ */ React84.createElement(View70, { style: styles65.section }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.claimHeaderTitle,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      claimHeaderDisplay
    ), statusValue ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.statusRow }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.statusKey,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      statusKey
    ), /* @__PURE__ */ React84.createElement(
      View70,
      {
        style: [
          styles65.statusBadge,
          statusBadgeStyle.container
        ]
      },
      /* @__PURE__ */ React84.createElement(
        Text53,
        {
          style: [
            styles65.statusBadgeText,
            statusBadgeStyle.text,
            fontFamily ? { fontFamily } : null
          ]
        },
        statusValue
      )
    )) : null), /* @__PURE__ */ React84.createElement(View70, { style: styles65.divider }), /* @__PURE__ */ React84.createElement(View70, { style: styles65.section }, memberValue ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.fieldGroup }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.fieldLabel,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      memberKey
    ), /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.fieldValue,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      memberValue
    )) : null, providerValue ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.fieldGroup }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.fieldLabel,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      providerKey
    ), /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.fieldValue,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      providerValue
    )) : null, serviceDateValue ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.fieldGroup }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.fieldLabel,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      serviceDateKey
    ), /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.serviceDateValue,
          fontFamily ? { fontFamily } : null
        ]
      },
      serviceDateValue
    )) : null), /* @__PURE__ */ React84.createElement(View70, { style: styles65.divider }), gridRows.length > 0 || processingMessage ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.section }, gridRows.map((row, rIdx) => /* @__PURE__ */ React84.createElement(View70, { key: `grid_row_${rIdx}`, style: styles65.gridRow }, /* @__PURE__ */ React84.createElement(View70, { style: styles65.gridColLeft }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.gridLabel,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      row[0]?.key ? `${row[0].key}:` : ""
    ), /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.gridValue,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      row[0]?.value || ""
    )), /* @__PURE__ */ React84.createElement(View70, { style: styles65.gridColRight }, row[1] ? /* @__PURE__ */ React84.createElement(React84.Fragment, null, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.gridLabel,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      row[1]?.key ? `${row[1].key}:` : ""
    ), /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.gridValue,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      row[1]?.value || ""
    )) : null))), processingMessage ? /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.processingMessageText,
          fontFamily ? { fontFamily } : null
        ]
      },
      processingMessage
    ) : null) : null, finalizedValue || denialReasonValue ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.divider }) : null, /* @__PURE__ */ React84.createElement(View70, { style: styles65.section }, finalizedValue ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.fieldGroup }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.fieldLabel,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      finalizedKey
    ), /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.fieldValue,
          { color: textColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      finalizedValue
    )) : null, denialReasonValue ? /* @__PURE__ */ React84.createElement(View70, { style: styles65.denialReasonContainer }, /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.denialReasonKey,
          fontFamily ? { fontFamily } : null
        ]
      },
      denialReasonKey
    ), /* @__PURE__ */ React84.createElement(
      Text53,
      {
        style: [
          styles65.denialReasonValue,
          fontFamily ? { fontFamily } : null
        ]
      },
      denialReasonValue
    )) : null, linkTitle ? /* @__PURE__ */ React84.createElement(
      TouchableOpacity41,
      {
        activeOpacity: 0.7,
        onPress: () => this.handleLinkPress(linkUrl, linkTitle, templateType)
      },
      /* @__PURE__ */ React84.createElement(
        Text53,
        {
          style: [
            styles65.actionLink,
            {
              color: brandingBtnColor,
              textDecorationColor: brandingBtnColor
            },
            fontFamily ? { fontFamily } : null
          ]
        },
        linkTitle
      )
    ) : null)), footerMsg && typeof footerMsg === "string" && footerMsg.trim().length > 0 ? this.renderFooterMessage(
      footerMsg.trim(),
      fontFamily,
      footerBgColor,
      textColor
    ) : null);
  }
};
var styles65 = StyleSheet63.create({
  cardContainer: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DDD",
    backgroundColor: "#FFFFFF",
    width: "100%",
    marginVertical: 4
  },
  section: {
    marginBottom: 0
  },
  claimHeaderTitle: {
    fontSize: 20,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 26,
    marginBottom: 8
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12
  },
  statusKey: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 20,
    marginRight: 8
  },
  statusBadge: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 9999,
    alignSelf: "center"
  },
  statusBadgeText: {
    fontSize: 11,
    fontStyle: "normal",
    fontWeight: "600",
    lineHeight: 16.5
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginBottom: 12
  },
  fieldGroup: {
    marginBottom: 12
  },
  fieldLabel: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 20,
    marginBottom: 2
  },
  fieldValue: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20
  },
  serviceDateValue: {
    color: "#333333",
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20
  },
  gridRow: {
    flexDirection: "row",
    marginBottom: 12
  },
  gridColLeft: {
    flex: 1,
    paddingRight: 8
  },
  gridColRight: {
    flex: 1,
    paddingLeft: 8
  },
  gridLabel: {
    fontSize: 12,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 16,
    marginBottom: 2
  },
  gridValue: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20
  },
  processingMessageText: {
    color: "#333333",
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20,
    marginTop: 4,
    marginBottom: 12
  },
  denialReasonContainer: {
    backgroundColor: "#FFECEC",
    padding: 12,
    borderRadius: 8,
    marginTop: 4,
    marginBottom: 12
  },
  denialReasonKey: {
    color: "#AD2929",
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 20,
    marginBottom: 4
  },
  denialReasonValue: {
    color: "#333333",
    fontSize: 12,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 17
  },
  actionLink: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20,
    textDecorationLine: "underline",
    textDecorationColor: "#2574BB",
    marginTop: 4
  },
  footerMessageWrapper: {
    marginTop: 16,
    alignItems: "flex-start",
    width: "100%"
  },
  botHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: 6
  },
  botNameText: {
    fontSize: 13,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 19.5,
    marginRight: 6
  },
  footerBubble: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 2,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
    maxWidth: "100%"
  },
  footerText: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 20
  }
});

// bot-sdk/templates/LiveAgentTemplate.tsx
init_esm_shims();
import * as React85 from "react";
import { StyleSheet as StyleSheet64, Text as Text54, View as View71 } from "react-native";
init_helpers();
var LiveAgentTemplate = class extends BaseView_default {
  static contextType = ThemeContext;
  render() {
    const { payload, currentMessage } = this.props;
    const theme = this.props?.theme || this.context;
    if (isHiddenLiveAgentMessage(currentMessage) || isHiddenLiveAgentMessage(payload)) {
      return null;
    }
    const liveAgentInfo = extractLiveAgentInfo(currentMessage || payload);
    const rawText = liveAgentInfo?.text || payload?.text || payload?.payload?.text || currentMessage?.message?.[0]?.component?.payload?.text || "";
    const displayText = sanitizeHtmlToPlainText(rawText);
    if (!displayText) {
      return null;
    }
    const fontFamily = theme?.v3?.body?.font?.family || TEMPLATE_STYLE_VALUES.FONT_FAMILY || "Inter";
    const createdOn = currentMessage?.createdOn || currentMessage?.created_at || currentMessage?.timeMillis || payload?.createdOn || currentMessage?.message?.[0]?.component?.payload?.createdOn || currentMessage?.message?.[0]?.createdOn || (/* @__PURE__ */ new Date()).toISOString();
    const isSystemSender = liveAgentInfo?.senderType === "system";
    return /* @__PURE__ */ React85.createElement(View71, { style: [styles66.container, isSystemSender && styles66.systemContainer] }, /* @__PURE__ */ React85.createElement(View71, { style: styles66.iconContainer }, /* @__PURE__ */ React85.createElement(LiveAgentHeadsetIcon, { width: 18, height: 20, color: "#333333" })), /* @__PURE__ */ React85.createElement(View71, { style: styles66.textContainer }, /* @__PURE__ */ React85.createElement(
      Text54,
      {
        style: [
          styles66.messageText,
          { fontFamily }
        ]
      },
      displayText
    )), /* @__PURE__ */ React85.createElement(View71, { style: styles66.timestampContainer }, /* @__PURE__ */ React85.createElement(
      Time,
      {
        createdOn,
        position: "center",
        theme,
        textColor: "#666666"
      }
    )));
  }
};
var styles66 = StyleSheet64.create({
  container: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center"
  },
  systemContainer: {
    marginTop: 32
  },
  iconContainer: {
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 9,
    backgroundColor: "#F7F7F7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8
  },
  textContainer: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#F7F7F7",
    borderRadius: 18,
    marginBottom: 8,
    maxWidth: Math.min(getWindowWidth() * 0.85, 360),
    alignItems: "center",
    justifyContent: "center"
  },
  messageText: {
    fontSize: 14,
    fontStyle: "normal",
    fontWeight: "500",
    lineHeight: 20,
    color: "#333333",
    textAlign: "center"
  },
  timestampContainer: {
    alignItems: "center",
    justifyContent: "center"
  }
});

// bot-sdk/templates/BotTemplate.tsx
init_helpers();
var BotTemplate = class extends React86.Component {
  static defaultProps;
  renderBubbleViews = (templateType, payload, theme, onListItemClick, onSeeMoreClick) => {
    if (onListItemClick) {
      payload = {
        ...payload,
        onListItemClick: (type, data, isFromSeeMore = false) => {
          if (onSeeMoreClick && isFromSeeMore) {
            onSeeMoreClick(type, data);
          } else if (onListItemClick) {
            onListItemClick(type, data, isFromSeeMore);
          }
        }
      };
    }
    let resolvedType = (templateType || "").trim();
    if (!resolvedType || resolvedType === "other" || resolvedType === TEMPLATE_TYPES.OTHER || resolvedType === "template") {
      let parsedPayload = payload;
      if (typeof payload === "string") {
        try {
          parsedPayload = JSON.parse(payload);
        } catch (e) {
        }
      }
      const extracted = parsedPayload?.template_type || parsedPayload?.payload?.template_type || parsedPayload?.type || this.props.currentMessage?.message?.[0]?.component?.payload?.template_type || this.props.currentMessage?.message?.[0]?.component?.payload?.payload?.template_type || this.props.currentMessage?.message?.[0]?.component?.template_type || this.props.currentMessage?.message?.[0]?.template_type;
      if (extracted && typeof extracted === "string") {
        resolvedType = extracted.trim();
      }
    }
    switch (resolvedType) {
      case TEMPLATE_TYPES.TEXT:
        return this.renderMessageText(payload, theme, templateType);
      case TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE:
      case TEMPLATE_TYPES.SYSTEM_TEMPLATE:
      case "system": {
        const liveAgentInfo = extractLiveAgentInfo(
          this.props.currentMessage || payload
        );
        if (liveAgentInfo?.senderType === "user") {
          return this.renderMessageText(payload, theme, templateType);
        }
        return /* @__PURE__ */ React86.createElement(
          LiveAgentTemplate,
          {
            payload,
            theme,
            currentMessage: this.props.currentMessage,
            onListItemClick: this.props.onListItemClick
          }
        );
      }
      case TEMPLATE_TYPES.BUTTON:
        return /* @__PURE__ */ React86.createElement(Button2, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.CARD_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(CardTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.LIST_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(ListTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.IMAGE_MESSAGE:
        return /* @__PURE__ */ React86.createElement(ImageTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.TABLE_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(TableTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.QUICK_REPLIES:
        return this.renderBotText(payload, templateType, theme);
      case TEMPLATE_TYPES.ERROR_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(ErrorTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.CAROUSEL_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(CarouselTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.ADVANCED_LIST_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(AdvancedListTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.MINI_TABLE_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(MiniTableTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.BAR_CHART_TEMPLATE:
        if (payload?.stacked) {
          return /* @__PURE__ */ React86.createElement(StackBarChartTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
        }
        return /* @__PURE__ */ React86.createElement(BarChartTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.PIE_CHART_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(PieChartTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.LINE_CHART_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(LineChartTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.DATE_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(DateTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.DATE_RANGE_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(DateTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.TABLE_LIST_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(TableListTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.ADVANCED_MULTI_SELECT_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(AdvanceMultiSelectTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.MULTI_SELECT_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(MultiSelectTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.RADIO_OPTION_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(RadioOptionTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.LIST_VIEW_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(ListViewTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.DROPDOWN_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(DropdownTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.FEEDBACK_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(FeedbackTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.FORM_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(FormTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.CLOCK_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(ClockTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.LISTWIDGET_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(ListWidgetTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.AUDIO_MESSAGE:
        return /* @__PURE__ */ React86.createElement(AudioTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.VIDEO_MESSAGE:
        return /* @__PURE__ */ React86.createElement(VideoTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(Attachements, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.ARTICLE_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(ArticleTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.ANSWER_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(AnswerTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.OTP_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(OTPTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.RESET_PIN_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(ResetPinTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.LINK_MESSAGE:
        return /* @__PURE__ */ React86.createElement(LinkTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.DIGITALFORM_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(DigitalFormTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.PDF_DOWNLOAD_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(PdfDownloadTemplate, { payload, theme, onListItemClick: this.props.onListItemClick });
      case TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE:
        let navPayload = payload;
        if (!navPayload?.buttons || navPayload.buttons.length === 0) {
          const rawText = navPayload?.title || navPayload?.text || navPayload?.heading || (typeof navPayload === "string" ? navPayload : null);
          if (typeof rawText === "string" && rawText.includes("$navigationStart$") && rawText.includes("$navigationEnd$")) {
            const parsed = parseInternalAppNavigationText(rawText);
            if (parsed) {
              navPayload = { ...navPayload, ...parsed };
            }
          }
        }
        return /* @__PURE__ */ React86.createElement(
          InternalAppNavigationTemplate,
          {
            payload: {
              ...typeof navPayload === "object" ? navPayload : {},
              onListItemClick: this.props.onListItemClick
            },
            theme,
            currentMessage: this.props.currentMessage,
            onListItemClick: this.props.onListItemClick
          }
        );
      case TEMPLATE_TYPES.PDF_DATA_RESPONSE:
        return /* @__PURE__ */ React86.createElement(
          PdfDataResponseTemplate,
          {
            payload,
            theme,
            currentMessage: this.props.currentMessage,
            onListItemClick: this.props.onListItemClick
          }
        );
      case TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS:
        return /* @__PURE__ */ React86.createElement(
          DisplayClaimsTemplate,
          {
            payload,
            theme,
            currentMessage: this.props.currentMessage,
            onListItemClick: this.props.onListItemClick
          }
        );
      case TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE:
        return /* @__PURE__ */ React86.createElement(
          ClaimMoreDetailsTemplate,
          {
            payload,
            theme,
            currentMessage: this.props.currentMessage,
            onListItemClick: this.props.onListItemClick
          }
        );
      case TEMPLATE_TYPES.AGENT_START_TYPING:
      case TEMPLATE_TYPES.AGENT_STOP_TYPING:
        return null;
    }
    if (resolvedType === TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS || payload?.template_type === TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS || payload?.payload?.template_type === TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS) {
      return /* @__PURE__ */ React86.createElement(
        DisplayClaimsTemplate,
        {
          payload,
          theme,
          currentMessage: this.props.currentMessage,
          onListItemClick: this.props.onListItemClick
        }
      );
    }
    if (resolvedType === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE || payload?.template_type === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE || payload?.payload?.template_type === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE) {
      return /* @__PURE__ */ React86.createElement(
        ClaimMoreDetailsTemplate,
        {
          payload,
          theme,
          currentMessage: this.props.currentMessage,
          onListItemClick: this.props.onListItemClick
        }
      );
    }
    return this.renderMessageText(
      {
        text: "I can't help with that. However, I can help you with ID cards and claims. What would you like to do?"
      },
      theme,
      TEMPLATE_TYPES.TEXT
    );
  };
  renderMessageText = (payload, theme, template_type) => {
    if (payload) {
      const text = payload?.text || payload?.payload?.text || (typeof payload === "string" ? payload : null);
      if (typeof text === "string" && text.includes("$navigationStart$") && text.includes("$navigationEnd$")) {
        const parsed = parseInternalAppNavigationText(text);
        if (parsed) {
          const navPayload = {
            ...typeof payload === "object" ? payload : {},
            ...parsed,
            onListItemClick: this.props.onListItemClick
          };
          return /* @__PURE__ */ React86.createElement(
            InternalAppNavigationTemplate,
            {
              payload: navPayload,
              theme,
              currentMessage: this.props.currentMessage,
              onListItemClick: this.props.onListItemClick
            }
          );
        }
      }
      const { ...messageTextProps } = this.props;
      if (this.props.renderMessageText) {
        return this.props.renderMessageText(messageTextProps);
      }
      return /* @__PURE__ */ React86.createElement(
        MessageText_default,
        {
          ...messageTextProps?.messageTextProps,
          payload,
          containerStyle: this.props.textContainerStyle,
          theme,
          template_type
        }
      );
    }
    return null;
  };
  renderBotText = (payload, template_type, theme) => {
    let text = null;
    if (payload) {
      text = payload?.text;
      text = text ? text : payload?.payload?.text;
      text = text ? text : payload?.text?.text;
      if (template_type && template_type !== TEMPLATE_TYPES.QUICK_REPLIES) {
        text = text ? text : payload;
      }
    }
    if (text && typeof text === "object") {
      let newText = text;
      text = newText?.text;
    }
    if (!text) {
      return null;
    }
    if (typeof text !== "string") {
      console.log("value is not a string type   : ", text);
      return /* @__PURE__ */ React86.createElement(React86.Fragment, null);
    }
    return /* @__PURE__ */ React86.createElement(
      BotText,
      {
        text,
        isFilterApply: true,
        theme
      }
    );
  };
  render() {
    return this.renderBubbleViews(
      this.props.templateType,
      this.props.payload,
      this.props.theme,
      this.props.onListItemClick,
      this.props.onSeeMoreClick
    );
  }
};

// bot-sdk/templates/CustomTemplate.tsx
init_esm_shims();
var CustomTemplate = class extends BaseView_default {
  static contextType = ThemeContext;
  static propTypes;
  constructor(props) {
    super(props);
  }
};
var CustomTemplate_default = CustomTemplate;

// bot-sdk/chat/KoreChat.tsx
init_esm_shims();
import * as React114 from "react";
import {
  Platform as Platform22,
  StyleSheet as StyleSheet87,
  View as View97,
  SafeAreaView as SafeAreaView2,
  Linking as Linking5,
  ActivityIndicator as ActivityIndicator6,
  Text as Text73,
  TouchableOpacity as TouchableOpacity50,
  Modal as Modal9,
  ScrollView as ScrollView5,
  Keyboard as Keyboard9,
  KeyboardAvoidingView,
  Dimensions as Dimensions36,
  StatusBar as StatusBar3,
  BackHandler as BackHandler2,
  TouchableWithoutFeedback as TouchableWithoutFeedback3,
  LayoutAnimation as LayoutAnimation2,
  UIManager as UIManager2
} from "react-native";

// bot-sdk/utils/uuid.ts
init_esm_shims();
var UUID = class {
  /**
   * Generate a version 4 UUID string
   * Format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
   * where x is any hexadecimal digit and y is one of 8, 9, A, or B
   * @returns {string} UUID v4 string
   */
  static v4() {
    if (typeof globalThis !== "undefined" && globalThis.crypto && globalThis.crypto.getRandomValues) {
      const buffer = new Uint8Array(16);
      globalThis.crypto.getRandomValues(buffer);
      buffer[6] = buffer[6] & 15 | 64;
      buffer[8] = buffer[8] & 63 | 128;
      const hexArray = Array.from(buffer, (byte) => byte.toString(16).padStart(2, "0"));
      return [
        hexArray.slice(0, 4).join(""),
        hexArray.slice(4, 6).join(""),
        hexArray.slice(6, 8).join(""),
        hexArray.slice(8, 10).join(""),
        hexArray.slice(10, 16).join("")
      ].join("-");
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === "x" ? r : r & 3 | 8;
      return v.toString(16);
    });
  }
};
var uuid_default = UUID;

// bot-sdk/chat/KoreChat.tsx
import dayjs9 from "dayjs";
import localizedFormat from "dayjs/plugin/localizedFormat";
import {
  SafeAreaInsetsContext,
  initialWindowMetrics
} from "react-native-safe-area-context";

// bot-sdk/chat/components/InputToolbar.tsx
init_esm_shims();
import * as React92 from "react";
import {
  Platform as Platform17,
  StyleSheet as StyleSheet70,
  Text as Text58,
  TouchableOpacity as TouchableOpacity44,
  View as View77,
  LayoutAnimation,
  UIManager
} from "react-native";

// bot-sdk/chat/components/Composer.tsx
init_esm_shims();
init_Constant();
init_Color();
init_helpers();
import React87, { useRef as useRef4, useState as useState5, useEffect as useEffect3, useCallback } from "react";
import {
  StyleSheet as StyleSheet65,
  TextInput as TextInput7,
  View as View72,
  TouchableOpacity as TouchableOpacity42,
  Animated as Animated6,
  Easing as Easing2,
  Platform as Platform14
} from "react-native";
function Composer({
  composerHeight = MIN_COMPOSER_HEIGHT,
  disableComposer = false,
  keyboardAppearance = "default",
  multiline = true,
  onInputSizeChanged = () => {
  },
  onTextChanged = () => {
  },
  placeholder: placeholder2 = DEFAULT_PLACEHOLDER,
  placeholderTextColor = Color_default.defaultColor,
  text = "",
  textInputAutoFocus = false,
  textInputProps = {},
  theme,
  onSpeakerClicked = () => {
  },
  isTTSenable = false,
  sendButtonBgColor
}) {
  const MIN_HEIGHT = 38;
  const MAX_HEIGHT = 98;
  const LINE_HEIGHT = 20;
  const dimensionsRef = useRef4(
    void 0
  );
  const [isTTS, setTTS] = useState5(false);
  const [isFocused, setIsFocused] = useState5(false);
  const [inputText, setInputText] = useState5(text || "");
  const inputTextRef = useRef4(text || "");
  const textInputRef = useRef4(null);
  const [containerWidth, setContainerWidth] = useState5(0);
  const [lineCount, setLineCount] = useState5(1);
  const lineCountRef = useRef4(1);
  lineCountRef.current = lineCount;
  const animatedHeight = useRef4(new Animated6.Value(MIN_HEIGHT)).current;
  useEffect3(() => {
    setTTS(isTTSenable);
  }, [isTTSenable]);
  useEffect3(() => {
    if (textInputAutoFocus) {
      setIsFocused(true);
    }
  }, [textInputAutoFocus]);
  const determineInputSizeChange = useCallback(
    (dimensions) => {
      if (!dimensions) {
        return;
      }
      if (!dimensionsRef || !dimensionsRef.current || dimensionsRef.current && (dimensionsRef.current.width !== dimensions.width || dimensionsRef.current.height !== dimensions.height)) {
        dimensionsRef.current = dimensions;
        onInputSizeChanged(dimensions);
      }
    },
    [onInputSizeChanged]
  );
  const updateLineCountAndHeight = useCallback(
    (newLineCount) => {
      const clampedLines = Math.max(1, Math.min(newLineCount, 5));
      if (clampedLines === lineCountRef.current) {
        return;
      }
      lineCountRef.current = clampedLines;
      setLineCount(clampedLines);
      const targetHeight = Math.min(
        MAX_HEIGHT,
        MIN_HEIGHT + (Math.min(clampedLines, 4) - 1) * LINE_HEIGHT
      );
      Animated6.timing(animatedHeight, {
        toValue: targetHeight,
        duration: 150,
        easing: Easing2.ease,
        useNativeDriver: false
      }).start();
      determineInputSizeChange({
        width: dimensionsRef.current?.width || 0,
        height: targetHeight
      });
    },
    [animatedHeight, determineInputSizeChange]
  );
  const calculateLines = useCallback(
    (val, width8) => {
      if (!val || val.trim().length === 0) {
        return 1;
      }
      const speakerOffset = theme?.v3?.footer?.buttons?.speaker?.show ? 35 : 0;
      const usableWidth = width8 > 0 ? width8 - 24 - speakerOffset : 280;
      const charsPerLine = Math.max(24, Math.floor(usableWidth / 7.5));
      const paragraphs = val.split("\n");
      let totalLines = 0;
      for (const p of paragraphs) {
        if (p.length === 0) {
          totalLines += 1;
        } else {
          totalLines += Math.max(1, Math.ceil(p.length / charsPerLine));
        }
      }
      return Math.max(1, totalLines);
    },
    [theme]
  );
  useEffect3(() => {
    const currentVal = text || "";
    inputTextRef.current = currentVal;
    setInputText(currentVal);
    if (!currentVal || currentVal.trim().length === 0) {
      textInputRef.current?.clear?.();
      if (lineCountRef.current !== 1) {
        updateLineCountAndHeight(1);
      }
    } else {
      const calculated = calculateLines(currentVal, containerWidth);
      if (calculated !== lineCountRef.current) {
        updateLineCountAndHeight(calculated);
      }
    }
  }, [text, containerWidth, calculateLines, updateLineCountAndHeight]);
  const handleContentSizeChange = useCallback(
    (e) => {
      const contentHeight = e.nativeEvent.contentSize?.height;
      if (!contentHeight || contentHeight <= 0)
        return;
      if (!inputTextRef.current || inputTextRef.current.trim().length === 0) {
        if (lineCountRef.current !== 1) {
          updateLineCountAndHeight(1);
        }
        return;
      }
      let detectedLines = 1;
      if (contentHeight > 100) {
        detectedLines = 5;
      } else if (contentHeight > 80) {
        detectedLines = 4;
      } else if (contentHeight > 60) {
        detectedLines = 3;
      } else if (contentHeight > 40) {
        detectedLines = 2;
      } else {
        detectedLines = 1;
      }
      const estLines = calculateLines(inputTextRef.current, containerWidth);
      const finalLines = Math.max(detectedLines, estLines);
      if (finalLines !== lineCountRef.current) {
        updateLineCountAndHeight(finalLines);
      }
    },
    [calculateLines, containerWidth, updateLineCountAndHeight]
  );
  const handleChangeText = (newText) => {
    inputTextRef.current = newText;
    setInputText(newText);
    if (!isFocused) {
      setIsFocused(true);
    }
    if (!newText || newText.trim().length === 0) {
      if (lineCountRef.current !== 1) {
        updateLineCountAndHeight(1);
      }
    } else {
      const calculated = calculateLines(newText, containerWidth);
      if (calculated !== lineCountRef.current) {
        updateLineCountAndHeight(calculated);
      }
    }
    onTextChanged(newText);
  };
  const inputBoxBgColor = theme?.v3?.footer?.compose_bar?.bg_color || "#F3F4F6";
  const buttonBgColor = sendButtonBgColor || theme?.v3?.body?.buttons?.bg_color || theme?.v3?.body?.button?.bg_color || theme?.v3?.footer?.buttons?.send?.bg_color || theme?.v3?.general?.buttons?.bg_color || theme?.v3?.general?.colors?.primary || theme?.v3?.general?.primaryColor || theme?.v3?.body?.user_message?.bg_color || "#1B365D";
  const outLineColor = isFocused ? buttonBgColor : inputBoxBgColor;
  const currentBorderWidth = 2;
  const textColor = invertColor(inputBoxBgColor, true);
  return /* @__PURE__ */ React87.createElement(
    View72,
    {
      style: {
        justifyContent: "flex-end",
        backgroundColor: Color_default.transparent,
        flex: 1
      }
    },
    /* @__PURE__ */ React87.createElement(
      Animated6.View,
      {
        onLayout: (e) => {
          const w = e.nativeEvent.layout.width;
          if (w > 0 && Math.abs(w - containerWidth) > 5) {
            setContainerWidth(w);
          }
        },
        onTouchStart: () => {
          setIsFocused(true);
          if (!textInputRef.current?.isFocused?.()) {
            textInputRef.current?.focus?.();
          }
        },
        style: {
          height: animatedHeight,
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "flex-start",
          flex: 1,
          borderWidth: currentBorderWidth,
          borderColor: outLineColor,
          borderStyle: "solid",
          borderRadius: 8,
          backgroundColor: inputBoxBgColor,
          minHeight: MIN_HEIGHT,
          maxHeight: MAX_HEIGHT
        }
      },
      /* @__PURE__ */ React87.createElement(
        TextInput7,
        {
          testID: placeholder2,
          accessible: true,
          accessibilityLabel: placeholder2,
          placeholder: theme?.v3?.footer?.compose_bar?.placeholder || placeholder2,
          placeholderTextColor: "#9CA3AF",
          selectionColor: textColor,
          multiline,
          scrollEnabled: Platform14.OS === "ios" ? true : lineCount >= 4,
          maxLength: MAX_INPUT_TEXT_LENGTH,
          editable: !disableComposer,
          onContentSizeChange: handleContentSizeChange,
          onChangeText: handleChangeText,
          style: [
            styles67.textInput,
            {
              width: "100%",
              flex: 1,
              flexShrink: 1,
              minHeight: MIN_HEIGHT,
              paddingTop: lineCount > 1 ? 9 : Platform14.OS === "ios" ? 9.5 : 8,
              paddingBottom: lineCount > 1 ? 9 : Platform14.OS === "ios" ? 6 : 8,
              paddingHorizontal: 12,
              fontSize: 14,
              lineHeight: lineCount > 1 ? 21 : Platform14.OS === "android" ? 21 : void 0,
              fontStyle: "normal",
              fontWeight: "400",
              color: textColor,
              fontFamily: theme?.v3?.body?.font?.family || "Inter",
              alignSelf: "stretch",
              textAlignVertical: lineCount > 1 ? "top" : "center",
              includeFontPadding: false
            }
          ],
          autoFocus: textInputAutoFocus,
          value: text || "",
          enablesReturnKeyAutomatically: true,
          underlineColorAndroid: "transparent",
          keyboardAppearance,
          ...textInputProps,
          ref: (ref) => {
            textInputRef.current = ref;
            if (typeof textInputProps?.ref === "function") {
              textInputProps.ref(ref);
            } else if (textInputProps?.ref) {
              textInputProps.ref.current = ref;
            }
          },
          onFocus: (e) => {
            setIsFocused(true);
            textInputProps?.onFocus?.(e);
          },
          onBlur: (e) => {
            setIsFocused(false);
            textInputProps?.onBlur?.(e);
          }
        }
      ),
      theme?.v3?.footer?.buttons?.speaker?.show && /* @__PURE__ */ React87.createElement(
        TouchableOpacity42,
        {
          onPress: () => {
            const spacker = !isTTS;
            setTTS(spacker);
            onSpeakerClicked(spacker);
          },
          style: {
            padding: 10,
            backgroundColor: Color_default.transparent,
            alignItems: "center",
            justifyContent: "center",
            alignSelf: "flex-end"
          }
        },
        /* @__PURE__ */ React87.createElement(
          SvgIcon,
          {
            name: isTTS ? "SpeakerIcon" : "SpeakerOffIcon",
            width: normalize(18),
            height: normalize(18),
            color: textColor
          }
        )
      )
    )
  );
}
var styles67 = StyleSheet65.create({
  emoji_main: {
    justifyContent: "center",
    alignItems: "center",
    paddingEnd: 5,
    paddingStart: 10,
    paddingTop: 5,
    paddingBottom: 5,
    margin: 2
  },
  card_main: {
    backgroundColor: "#FAFAFA"
  },
  textInput: {
    flex: 1,
    flexShrink: 1,
    minHeight: 38,
    fontSize: 14,
    lineHeight: 21,
    fontStyle: "normal",
    fontWeight: "400",
    paddingHorizontal: 12,
    paddingTop: 9,
    paddingBottom: 9,
    alignSelf: "stretch",
    textAlignVertical: "center",
    includeFontPadding: false,
    color: Color_default.text_color
  }
});

// bot-sdk/chat/components/Send.tsx
init_esm_shims();
init_Color();
init_helpers();
import * as React88 from "react";
import { Component as Component24 } from "react";
import {
  StyleSheet as StyleSheet66,
  Text as Text56,
  TouchableOpacity as TouchableOpacity43,
  View as View73,
  Keyboard as Keyboard5
} from "react-native";
var styles68 = StyleSheet66.create({
  container: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
    marginStart: 0
  },
  text: {
    color: Color_default.defaultBlue,
    fontWeight: "600",
    fontSize: normalize(17),
    backgroundColor: Color_default.backgroundTransparent,
    marginBottom: 12,
    marginLeft: 10,
    marginRight: 15
  }
});
var Send = class extends Component24 {
  static defaultProps;
  constructor(props) {
    super(props);
  }
  handleOnPress = () => {
    Keyboard5.dismiss();
    const { text, onSend } = this.props;
    if (text && text?.trim?.()?.length > 0) {
      onSend?.({ text: text.trim() }, true);
    } else if (this.props.isMediaAddedToSend) {
      onSend?.({ text: "" }, true);
    }
  };
  render() {
    const {
      text,
      // containerStyle,
      children,
      textStyle: textStyle3,
      label = "Send",
      alwaysShowSend = true,
      disabled = false,
      sendButtonProps
    } = this.props;
    if (alwaysShowSend || text && text.trim().length > 0) {
      return /* @__PURE__ */ React88.createElement(
        TouchableOpacity43,
        {
          testID: "send",
          accessible: true,
          accessibilityLabel: "send",
          style: [styles68.container],
          onPress: this.handleOnPress,
          accessibilityRole: "button",
          disabled,
          ...sendButtonProps
        },
        /* @__PURE__ */ React88.createElement(View73, null, children || /* @__PURE__ */ React88.createElement(Text56, { style: [styles68.text, textStyle3] }, label))
      );
    }
    return /* @__PURE__ */ React88.createElement(View73, null);
  }
};

// bot-sdk/chat/components/InputToolbar.tsx
init_Color();
init_helpers();

// bot-sdk/animation/FadeInToBottom.tsx
init_esm_shims();
import React89, { Component as Component25 } from "react";
import { Animated as Animated7, StyleSheet as StyleSheet67 } from "react-native";
var FadeInToBottom = class extends Component25 {
  fadeAnim = new Animated7.Value(0);
  translateAnim = new Animated7.Value(100);
  // Initial position is off-screen
  animation;
  constructor(props) {
    super(props);
    this.state = {
      animation: null,
      isApplyAnim: false
    };
  }
  componentDidMount() {
    if (this.props.getRef) {
      this.props.getRef(this);
    }
    const { duration = 500 } = this.props;
    this.animation = Animated7.parallel([
      Animated7.timing(this.fadeAnim, {
        toValue: 1,
        duration,
        useNativeDriver: true
      }),
      Animated7.timing(this.translateAnim, {
        toValue: 0,
        // Adjust this value to control how far the element moves down
        duration,
        useNativeDriver: true
      })
    ]);
  }
  startAnimation = () => {
    this.setState({ animation: this.animation, isApplyAnim: true }, () => {
      if (this.state.animation) {
        this.state.animation.start();
      }
    });
  };
  render() {
    if (!this.state.isApplyAnim) {
      return this.props.children;
    }
    return /* @__PURE__ */ React89.createElement(
      Animated7.View,
      {
        style: [
          styles69.container,
          {
            opacity: this.fadeAnim,
            transform: [{ translateY: this.translateAnim }]
          }
        ]
      },
      this.props.children
    );
  }
};
var styles69 = StyleSheet67.create({
  container: {
    //flex: 1,
    // position: 'absolute',
    //bottom: 0,
    // left: 0,
    // right: 0,
    // top: 0,
  }
});
var FadeInToBottom_default = FadeInToBottom;

// bot-sdk/animation/FadeInToTop.tsx
init_esm_shims();
import React90, { Component as Component26 } from "react";
import { Animated as Animated8, StyleSheet as StyleSheet68 } from "react-native";
var FadeInToTop = class extends Component26 {
  fadeAnim = new Animated8.Value(0);
  translateAnim = new Animated8.Value(200);
  // Initial position is off-screen
  componentDidMount() {
    const { duration = 500 } = this.props;
    const animation = Animated8.parallel([
      Animated8.timing(this.translateAnim, {
        toValue: 0,
        // Adjust this value to control how far the element moves up
        duration,
        useNativeDriver: true
      }),
      Animated8.timing(this.fadeAnim, {
        toValue: 1,
        duration,
        useNativeDriver: true
      })
    ]);
    this.setState({ animation }, () => {
      if (this.state.animation) {
        this.state.animation.start();
      }
    });
  }
  render() {
    return /* @__PURE__ */ React90.createElement(
      Animated8.View,
      {
        style: [
          styles70.container,
          {
            opacity: this.fadeAnim,
            transform: [{ translateY: this.translateAnim }]
          }
        ]
      },
      this.props.children
    );
  }
};
var styles70 = StyleSheet68.create({
  container: {
    flex: 1
    // position: 'absolute',
    // //top: 0,
    // left: 0,
    // right: 0,
    // bottom: 0,
  }
});
var FadeInToTop_default = FadeInToTop;

// bot-sdk/components/WaveFormView.tsx
init_esm_shims();
import React91, { Component as Component27 } from "react";
import { View as View76, Animated as Animated9, Easing as Easing3, StyleSheet as StyleSheet69 } from "react-native";
var dotAnimations = Array.from({ length: 4 }).map(() => new Animated9.Value(1));
var keyframes1 = [0, 1, 0.8, 0.5, 0, 0.5, 0.8, 1, 0];
var keyframes3 = [0, 1, 0.5, 0.2, 0, 0.2, 0.5, 0.8, 1, 0];
var keyFramesList = [keyframes3, keyframes1];
var AnimatedSoundBars = ({ barColor = "white" }) => {
  const loopAnimation = (node, index) => {
    const loop = Animated9.sequence(
      keyFramesList[index % keyFramesList.length].map((toValue) => {
        return Animated9.timing(node, {
          toValue,
          easing: Easing3.ease,
          useNativeDriver: true
        });
      })
    );
    return loop;
  };
  const loadAnimation = (nodes) => Animated9.loop(Animated9.stagger(200, nodes.map(loopAnimation)))?.start?.();
  React91.useEffect(() => {
    setTimeout(() => {
      loadAnimation(dotAnimations);
    }, 1);
  }, []);
  return /* @__PURE__ */ React91.createElement(View76, { style: styles71.row }, dotAnimations.map((animation, index) => {
    return /* @__PURE__ */ React91.createElement(
      Animated9.View,
      {
        key: `${index}`,
        style: [
          styles71.bar,
          { backgroundColor: barColor },
          {
            transform: [
              {
                scale: animation
              }
            ]
          }
        ]
      }
    );
  }));
};
var WaveFormView = class extends Component27 {
  render() {
    return /* @__PURE__ */ React91.createElement(AnimatedSoundBars, { barColor: this.props.barColor || "white" });
  }
};
var styles71 = StyleSheet69.create({
  row: {
    // flex: 1,
    flexDirection: "row",
    justifyContent: "center"
  },
  bar: {
    height: 17,
    width: 3,
    borderRadius: 20,
    marginHorizontal: 1.5
  }
});

// bot-sdk/utils/VoiceRecorder.tsx
init_esm_shims();

// bot-sdk/utils/CustomVoiceRecognition.tsx
init_esm_shims();
import { NativeModules as NativeModules2, NativeEventEmitter, Platform as Platform15 } from "react-native";
var { VoiceRecognitionModule } = NativeModules2;
var CustomVoiceRecognition = class {
  eventEmitter = null;
  listeners = {};
  isInitialized = false;
  constructor() {
    this.initializeEventEmitter();
  }
  initializeEventEmitter() {
    try {
      if (Platform15.OS === "android" && VoiceRecognitionModule) {
        this.eventEmitter = new NativeEventEmitter(VoiceRecognitionModule);
        this.isInitialized = true;
        console.log("[CustomVoiceRecognition] Initialized successfully");
      } else {
        console.warn("[CustomVoiceRecognition] Module not available or not on Android");
      }
    } catch (error) {
      console.error("[CustomVoiceRecognition] Initialization failed:", error);
    }
  }
  isAvailable() {
    return new Promise((resolve) => {
      if (!this.isInitialized || !VoiceRecognitionModule) {
        console.warn("[CustomVoiceRecognition] Module not initialized");
        resolve(false);
        return;
      }
      VoiceRecognitionModule.isAvailable().then((available) => {
        console.log("[CustomVoiceRecognition] Availability check result:", available);
        resolve(available);
      }).catch((error) => {
        console.error("[CustomVoiceRecognition] Availability check failed:", error);
        resolve(false);
      });
    });
  }
  start(language = "en-US", options = {}) {
    return new Promise((resolve, reject) => {
      if (!this.isInitialized || !VoiceRecognitionModule) {
        reject(new Error("Voice recognition module not initialized"));
        return;
      }
      console.log("[CustomVoiceRecognition] Starting voice recognition...");
      VoiceRecognitionModule.startListening().then((result) => {
        console.log("[CustomVoiceRecognition] Started successfully:", result);
        resolve(result);
      }).catch((error) => {
        console.error("[CustomVoiceRecognition] Start failed:", error);
        reject(error);
      });
    });
  }
  stop() {
    return new Promise((resolve, reject) => {
      if (!this.isInitialized || !VoiceRecognitionModule) {
        reject(new Error("Voice recognition module not initialized"));
        return;
      }
      console.log("[CustomVoiceRecognition] Stopping voice recognition...");
      VoiceRecognitionModule.stopListening().then((result) => {
        console.log("[CustomVoiceRecognition] Stopped successfully:", result);
        resolve(result);
      }).catch((error) => {
        console.error("[CustomVoiceRecognition] Stop failed:", error);
        reject(error);
      });
    });
  }
  cancel() {
    return new Promise((resolve, reject) => {
      if (!this.isInitialized || !VoiceRecognitionModule) {
        reject(new Error("Voice recognition module not initialized"));
        return;
      }
      console.log("[CustomVoiceRecognition] Cancelling voice recognition...");
      VoiceRecognitionModule.cancelListening().then((result) => {
        console.log("[CustomVoiceRecognition] Cancelled successfully:", result);
        resolve(result);
      }).catch((error) => {
        console.error("[CustomVoiceRecognition] Cancel failed:", error);
        reject(error);
      });
    });
  }
  destroy() {
    return new Promise((resolve, reject) => {
      if (!this.isInitialized || !VoiceRecognitionModule) {
        resolve("Module not initialized");
        return;
      }
      console.log("[CustomVoiceRecognition] Destroying voice recognition...");
      this.removeAllListeners();
      VoiceRecognitionModule.destroy().then((result) => {
        console.log("[CustomVoiceRecognition] Destroyed successfully:", result);
        this.isInitialized = false;
        resolve(result);
      }).catch((error) => {
        console.error("[CustomVoiceRecognition] Destroy failed:", error);
        reject(error);
      });
    });
  }
  setEventListeners(events) {
    if (!this.eventEmitter) {
      console.warn("[CustomVoiceRecognition] Event emitter not available");
      return;
    }
    this.removeAllListeners();
    if (events.onSpeechStart) {
      this.listeners.onSpeechStart = this.eventEmitter.addListener("onSpeechStart", events.onSpeechStart);
    }
    if (events.onSpeechRecognized) {
      this.listeners.onSpeechRecognized = this.eventEmitter.addListener("onSpeechRecognized", events.onSpeechRecognized);
    }
    if (events.onSpeechEnd) {
      this.listeners.onSpeechEnd = this.eventEmitter.addListener("onSpeechEnd", events.onSpeechEnd);
    }
    if (events.onSpeechError) {
      this.listeners.onSpeechError = this.eventEmitter.addListener("onSpeechError", events.onSpeechError);
    }
    if (events.onSpeechResults) {
      this.listeners.onSpeechResults = this.eventEmitter.addListener("onSpeechResults", events.onSpeechResults);
    }
    if (events.onSpeechPartialResults) {
      this.listeners.onSpeechPartialResults = this.eventEmitter.addListener("onSpeechPartialResults", events.onSpeechPartialResults);
    }
    if (events.onSpeechVolumeChanged) {
      this.listeners.onSpeechVolumeChanged = this.eventEmitter.addListener("onSpeechVolumeChanged", events.onSpeechVolumeChanged);
    }
    console.log("[CustomVoiceRecognition] Event listeners set up");
  }
  removeAllListeners() {
    Object.keys(this.listeners).forEach((key) => {
      if (this.listeners[key] && typeof this.listeners[key].remove === "function") {
        this.listeners[key].remove();
      }
    });
    this.listeners = {};
    console.log("[CustomVoiceRecognition] All listeners removed");
  }
  getModuleInfo() {
    return {
      available: !!VoiceRecognitionModule,
      initialized: this.isInitialized,
      platform: Platform15.OS
    };
  }
};
var customVoiceRecognition = new CustomVoiceRecognition();
var CustomVoiceRecognition_default = customVoiceRecognition;

// bot-sdk/utils/VoiceRecorder.tsx
import { Platform as Platform16 } from "react-native";
var Voice = null;
var Permissions = null;
var modulesInitialized = false;
var loadNativeModules2 = () => {
  if (Voice && Permissions && modulesInitialized) {
    return { Voice, Permissions };
  }
  Voice = null;
  Permissions = null;
  try {
    if (Platform16.OS === "android") {
      try {
        const customVoiceInfo = CustomVoiceRecognition_default.getModuleInfo();
        if (customVoiceInfo.available && customVoiceInfo.initialized) {
          Voice = CustomVoiceRecognition_default;
        } else {
          console.error("[VoiceRecorder] CustomVoiceRecognition not available on Android");
          Voice = null;
        }
      } catch (androidError) {
        console.error("[VoiceRecorder] CustomVoiceRecognition error:", androidError.message || androidError);
        Voice = null;
      }
    } else if (Platform16.OS === "ios") {
      try {
        const VoiceModule = __require("@react-native-voice/voice");
        Voice = VoiceModule?.default || VoiceModule;
        if (!Voice) {
          console.error("[VoiceRecorder] Failed to load @react-native-voice/voice for iOS");
          Voice = null;
        }
      } catch (iosError) {
        console.error("[VoiceRecorder] iOS voice module error:", iosError.message || iosError);
        Voice = null;
      }
    } else {
      console.error("[VoiceRecorder] \u274C Unsupported platform:", Platform16.OS);
      Voice = null;
    }
    try {
      const permissionsModule = __require("react-native-permissions");
      if (!permissionsModule) {
        console.error("[VoiceRecorder] Permissions module failed to load");
        return { Voice: null, Permissions: null };
      }
      Permissions = {
        check: permissionsModule.check,
        request: permissionsModule.request,
        PERMISSIONS: permissionsModule.PERMISSIONS,
        RESULTS: permissionsModule.RESULTS
      };
      const requiredMethods = ["check", "request", "PERMISSIONS", "RESULTS"];
      const missingMethods = requiredMethods.filter((method) => !Permissions[method]);
      if (missingMethods.length > 0) {
        console.error("[VoiceRecorder] Permissions module missing required properties:", missingMethods);
        Permissions = null;
        return { Voice: null, Permissions: null };
      }
    } catch (permissionsError) {
      console.error("[VoiceRecorder] \u274C react-native-permissions error:", permissionsError.message || permissionsError);
      Permissions = null;
      return { Voice: null, Permissions: null };
    }
    const finalResult = { Voice, Permissions };
    const isSuccess = !!(Voice && Permissions);
    if (isSuccess) {
      modulesInitialized = true;
    }
    return finalResult;
  } catch (error) {
    console.warn("[VoiceRecorder] Voice or Permissions module not available:", error);
    Voice = null;
    Permissions = null;
    return { Voice: null, Permissions: null };
  }
};
var DELAY_TIME = 8;
var VoiceHelper = class {
  timer = void 0;
  counter = 0;
  isModulesLoaded = false;
  Voice = null;
  Permissions = null;
  isVoiceRecognitionAvailable = false;
  hasTestedAvailability = false;
  isAndroid = false;
  isIOS = false;
  constructor(onSpeechStart, onSpeechRecognized, onSpeechEnd, onSpeechError, onSpeechResults, onSpeechPartialResults, onSpeechVolumeChanged) {
    this.initializeNativeModules();
    if (this.Voice && this.isModulesLoaded) {
      try {
        if (this.isAndroid && this.Voice === CustomVoiceRecognition_default) {
          console.log("[VoiceRecorder] Setting up CustomVoiceRecognition listeners for Android");
          this.Voice.setEventListeners({
            onSpeechStart,
            onSpeechRecognized,
            onSpeechEnd,
            onSpeechError,
            onSpeechResults,
            onSpeechPartialResults,
            onSpeechVolumeChanged
          });
        } else if (this.isIOS) {
          console.log("[VoiceRecorder] Setting up @react-native-voice/voice listeners for iOS");
          this.Voice.onSpeechStart = onSpeechStart;
          this.Voice.onSpeechRecognized = onSpeechRecognized;
          this.Voice.onSpeechEnd = onSpeechEnd;
          this.Voice.onSpeechError = onSpeechError;
          this.Voice.onSpeechResults = onSpeechResults;
          this.Voice.onSpeechPartialResults = onSpeechPartialResults;
          this.Voice.onSpeechVolumeChanged = onSpeechVolumeChanged;
        } else {
          console.warn("[VoiceRecorder] Unknown voice module type");
        }
      } catch (error) {
        console.warn("[VoiceRecorder] Failed to set up voice listeners:", error);
      }
    }
    this.timer = void 0;
    this.counter = 0;
  }
  initializeNativeModules() {
    try {
      this.isAndroid = Platform16.OS === "android";
      this.isIOS = Platform16.OS === "ios";
      const modules = loadNativeModules2();
      this.Voice = modules.Voice;
      this.Permissions = modules.Permissions;
      this.isModulesLoaded = !!(this.Voice && this.Permissions);
      if (!this.isModulesLoaded) {
        console.error("[VoiceRecorder] Failed to load voice recognition modules");
        if (!this.Voice) {
          console.error("[VoiceRecorder] Voice module not available");
        }
        if (!this.Permissions) {
          console.error("[VoiceRecorder] Permissions module not available");
        }
      }
    } catch (error) {
      console.error("[VoiceRecorder] \u274C Failed to initialize native modules:", error.message || error);
      this.isModulesLoaded = false;
      this.Voice = null;
      this.Permissions = null;
    }
  }
  setTimer = () => {
    this.timer = setInterval(() => {
      if (this.counter >= DELAY_TIME) {
        this.stopRecognizing();
        clearInterval(this.timer);
        this.timer = void 0;
      }
      this.counter++;
    }, 500);
  };
  async requestMicrophonePermission() {
    if (!this.isModulesLoaded || !this.Permissions) {
      console.warn("Permissions module not available");
      return false;
    }
    const permission = this.isIOS ? this.Permissions.PERMISSIONS.IOS.MICROPHONE : this.Permissions.PERMISSIONS.ANDROID.RECORD_AUDIO;
    try {
      if (!this.Permissions) {
        console.warn("Permissions module became unavailable during execution");
        return false;
      }
      const result = await this.Permissions.check(permission);
      if (result === this.Permissions.RESULTS.GRANTED) {
        return true;
      } else {
        const requestResult = await this.Permissions.request(permission);
        return requestResult === this.Permissions.RESULTS.GRANTED;
      }
    } catch (error) {
      console.error("Error requesting microphone permission", error);
      return false;
    }
  }
  resetCounter = () => {
    this.counter = 0;
  };
  async testSpeechRecognitionAvailability() {
    if (this.hasTestedAvailability) {
      return this.isVoiceRecognitionAvailable;
    }
    console.log(`[VoiceRecorder] Testing speech recognition availability on ${this.isIOS ? "iOS" : "Android"}`);
    try {
      if (!this.Voice || !this.isModulesLoaded) {
        console.warn("[VoiceRecorder] Voice module or permissions not loaded");
        this.isVoiceRecognitionAvailable = false;
        this.hasTestedAvailability = true;
        return false;
      }
      const hasPermission = await this.requestMicrophonePermission();
      if (!hasPermission) {
        console.warn("[VoiceRecorder] Microphone permission not granted");
        this.isVoiceRecognitionAvailable = false;
        this.hasTestedAvailability = true;
        return false;
      }
      try {
        const hasRequiredMethods = typeof this.Voice.start === "function" && typeof this.Voice.stop === "function" && typeof this.Voice.cancel === "function";
        if (!hasRequiredMethods) {
          throw new Error("Voice module missing required methods");
        }
        if (this.isAndroid && this.Voice === CustomVoiceRecognition_default) {
          console.log("[VoiceRecorder] Android: Checking CustomVoiceRecognition availability");
          try {
            const isAvailable = await this.Voice.isAvailable();
            console.log("[VoiceRecorder] CustomVoiceRecognition available:", isAvailable);
            if (!isAvailable) {
              console.warn("[VoiceRecorder] CustomVoiceRecognition reported as unavailable, but proceeding anyway");
            }
          } catch (availabilityError) {
            console.warn("[VoiceRecorder] CustomVoiceRecognition availability check failed, assuming available:", availabilityError);
          }
        } else if (this.isIOS) {
          console.log("[VoiceRecorder] iOS: Checking @react-native-voice/voice availability");
          if (typeof this.Voice.isAvailable === "function") {
            const isAvailable = await this.Voice.isAvailable();
            console.log("[VoiceRecorder] @react-native-voice/voice available:", isAvailable);
            if (!isAvailable) {
              throw new Error("@react-native-voice/voice not available on iOS device");
            }
          } else {
            console.log("[VoiceRecorder] iOS: isAvailable method not found, assuming available");
          }
        } else {
          console.warn("[VoiceRecorder] Unknown platform or voice module configuration");
        }
        this.isVoiceRecognitionAvailable = true;
        this.hasTestedAvailability = true;
        console.log("[VoiceRecorder] Speech recognition availability test passed");
        return true;
      } catch (methodError) {
        console.warn("[VoiceRecorder] Voice availability check failed:", methodError instanceof Error ? methodError.message : String(methodError));
        this.isVoiceRecognitionAvailable = false;
        this.hasTestedAvailability = true;
        return false;
      }
    } catch (error) {
      console.error("[VoiceRecorder] Voice recognition setup failed:", error instanceof Error ? error.message : String(error));
      this.isVoiceRecognitionAvailable = false;
      this.hasTestedAvailability = true;
      return false;
    }
  }
  isVoiceRecognitionSupported() {
    return this.isVoiceRecognitionAvailable;
  }
  resetAvailabilityTest() {
    this.hasTestedAvailability = false;
    this.isVoiceRecognitionAvailable = false;
  }
  getVoiceRecognitionStatus() {
    if (!this.isModulesLoaded) {
      return { available: false, reason: "Voice recognition modules not loaded" };
    }
    if (!this.Voice) {
      return { available: false, reason: "Voice module not available" };
    }
    if (!this.Permissions) {
      return { available: false, reason: "Permissions module not available" };
    }
    if (!this.isVoiceRecognitionAvailable) {
      return { available: false, reason: "Voice recognition not available on this device" };
    }
    return { available: true };
  }
  async debugVoiceRecognition() {
    console.log("[VoiceRecorder] === VOICE RECOGNITION DEBUG INFO ===");
    console.log(`[VoiceRecorder] Platform: ${this.isIOS ? "iOS" : "Android"}`);
    console.log(`[VoiceRecorder] Modules loaded: ${this.isModulesLoaded}`);
    console.log(`[VoiceRecorder] Voice module available: ${!!this.Voice}`);
    console.log(`[VoiceRecorder] Permissions module available: ${!!this.Permissions}`);
    console.log(`[VoiceRecorder] Has tested availability: ${this.hasTestedAvailability}`);
    console.log(`[VoiceRecorder] Voice recognition available: ${this.isVoiceRecognitionAvailable}`);
    if (this.Voice) {
      console.log(`[VoiceRecorder] Voice methods available:`);
      console.log(`  - start: ${typeof this.Voice.start}`);
      console.log(`  - stop: ${typeof this.Voice.stop}`);
      console.log(`  - cancel: ${typeof this.Voice.cancel}`);
      console.log(`  - isAvailable: ${typeof this.Voice.isAvailable}`);
      try {
        const isAvailable = await this.Voice.isAvailable();
        console.log(`[VoiceRecorder] Voice.isAvailable() result: ${isAvailable}`);
      } catch (error) {
        console.log(`[VoiceRecorder] Voice.isAvailable() error: ${error}`);
      }
    }
    if (this.Permissions && !this.isIOS) {
      try {
        const permission = this.Permissions.PERMISSIONS.ANDROID.RECORD_AUDIO;
        const result = await this.Permissions.check(permission);
        console.log(`[VoiceRecorder] Android RECORD_AUDIO permission: ${result}`);
      } catch (error) {
        console.log(`[VoiceRecorder] Android permission check error: ${error}`);
      }
    }
    console.log("[VoiceRecorder] === END DEBUG INFO ===");
  }
  resetVoiceState = async () => {
    try {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = void 0;
      }
      this.counter = 0;
      if (this.Voice && this.isVoiceRecognitionAvailable) {
        try {
          await this.Voice.cancel();
        } catch (error) {
          console.warn("Failed to cancel voice recognition during reset:", error instanceof Error ? error.message : String(error));
        }
      }
    } catch (error) {
      console.error("Voice state reset failed:", error instanceof Error ? error.message : String(error));
    }
  };
  startRecognizing = async () => {
    console.log(`[VoiceRecorder] Starting voice recognition on ${this.isIOS ? "iOS" : "Android"}`);
    const isAvailable = await this.testSpeechRecognitionAvailability();
    if (!isAvailable) {
      console.warn("[VoiceRecorder] Voice recognition not available");
      try {
        if (this.isAndroid && this.Voice === CustomVoiceRecognition_default) {
          console.warn("[VoiceRecorder] CustomVoiceRecognition not available");
        } else if (this.isIOS && this.Voice && this.Voice.onSpeechError) {
          if (typeof this.Voice.onSpeechError === "function") {
            this.Voice.onSpeechError({
              error: { message: "Speech recognition not available on this device" }
            });
          }
        }
      } catch (error) {
        console.error("[VoiceRecorder] Failed to call speech error handler:", error instanceof Error ? error.message : String(error));
      }
      return;
    }
    try {
      let voiceOptions;
      if (this.isIOS) {
        voiceOptions = {
          "ios_category": "playback",
          "ios_mode": "measurement",
          "ios_options": [
            "defaultToSpeaker",
            "allowBluetooth"
          ],
          "continuous": true,
          "interimResults": true,
          "partialResults": true,
          "maxAlternatives": 5,
          "showPartial": true
        };
      } else {
        voiceOptions = {
          EXTRA_LANGUAGE_MODEL: "LANGUAGE_MODEL_FREE_FORM",
          EXTRA_CALLING_PACKAGE: "com.rnkorebotsdk",
          EXTRA_PARTIAL_RESULTS: true,
          EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS: 1500,
          EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS: 1500,
          EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS: 1500,
          EXTRA_MAX_RESULTS: 5,
          EXTRA_WEB_SEARCH_ONLY: false
        };
      }
      console.log(`[VoiceRecorder] Starting with options:`, voiceOptions);
      if (this.isAndroid && this.Voice === CustomVoiceRecognition_default) {
        try {
          const isServiceAvailable = await this.Voice.isAvailable();
          console.log(`[VoiceRecorder] CustomVoiceRecognition service available:`, isServiceAvailable);
          if (!isServiceAvailable) {
            throw new Error("CustomVoiceRecognition service not available");
          }
        } catch (serviceError) {
          console.warn("[VoiceRecorder] CustomVoiceRecognition service check failed, proceeding anyway:", serviceError);
        }
      } else if (this.isIOS) {
        console.log("[VoiceRecorder] iOS: Using @react-native-voice/voice");
      }
      await this.Voice.start("en-US", voiceOptions);
      console.log("[VoiceRecorder] Voice recognition started successfully");
      if (this.isIOS) {
        if (!this.timer) {
          this.setTimer();
        }
      }
    } catch (error) {
      console.error("[VoiceRecorder] Voice recognition failed to start:", error);
      this.isVoiceRecognitionAvailable = false;
      let errorMessage = "Voice recognition failed to start";
      if (error instanceof Error) {
        errorMessage += `: ${error.message}`;
        if (this.isAndroid) {
          if (error.message.includes("RecognitionService") || error.message.includes("initialize")) {
            errorMessage = "Android speech recognition service not found. Please ensure Google app or speech services are installed.";
          } else if (error.message.includes("permission")) {
            errorMessage = "Microphone permission denied. Please grant microphone access in Settings.";
          } else if (error.message.includes("network") || error.message.includes("connection")) {
            errorMessage = "Network connection required for speech recognition. Please check your internet connection.";
          }
        }
      }
      try {
        if (this.isAndroid && this.Voice === CustomVoiceRecognition_default) {
          console.warn("[VoiceRecorder] CustomVoiceRecognition error:", errorMessage);
        } else if (this.isIOS && this.Voice && this.Voice.onSpeechError) {
          if (typeof this.Voice.onSpeechError === "function") {
            this.Voice.onSpeechError({
              error: { message: errorMessage }
            });
          }
        }
      } catch (errorHandlerError) {
        console.error("[VoiceRecorder] Failed to call speech error handler:", errorHandlerError instanceof Error ? errorHandlerError.message : String(errorHandlerError));
      }
    }
  };
  stopRecognizing = async () => {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = void 0;
    }
    if (!this.isVoiceRecognitionAvailable || !this.Voice) {
      return;
    }
    try {
      await this.Voice.stop();
    } catch (e) {
      console.error("Error stopping voice recognition:", e instanceof Error ? e.message : String(e));
      try {
        await this.Voice.cancel();
        console.log("Voice recognition cancelled after stop failure");
      } catch (cancelError) {
        console.error("Failed to cancel voice recognition:", cancelError instanceof Error ? cancelError.message : String(cancelError));
      }
    }
  };
  cancelRecognizing = async () => {
    if (!this.isVoiceRecognitionAvailable || !this.Voice) {
      console.warn("Voice recognition not available for canceling");
      return;
    }
    try {
      await this.Voice.cancel();
    } catch (e) {
      console.error("Error canceling voice recognition:", e instanceof Error ? e.message : String(e));
    }
  };
  destroyRecognizer = async () => {
    if (!this.Voice) {
      return;
    }
    try {
      await this.Voice.destroy();
      this.Voice.removeAllListeners();
    } catch (e) {
      console.error("Error destroying voice recognizer:", e instanceof Error ? e.message : String(e));
    }
  };
};
var VoiceRecorder_default = VoiceHelper;

// bot-sdk/chat/components/InputToolbar.tsx
init_PlatformCheck();
var RECORD_STATE = {
  onSpeechStart: "onSpeechStart",
  onSpeechRecognized: "onSpeechRecognized",
  onSpeechEnd: "onSpeechEnd",
  onSpeechError: "onSpeechError",
  onSpeechStop: "onSpeechStop"
};
var styles72 = StyleSheet70.create({
  handle_container: {
    alignItems: "center",
    height: 26,
    justifyContent: "center"
  },
  handle: {
    width: 64,
    height: 5.8,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 0.45,
    borderColor: "black",
    justifyContent: "center"
  },
  pop_sub: {
    marginTop: 5,
    flexDirection: "column",
    minWidth: normalize(80)
  },
  pop_main: {
    position: "absolute",
    end: 0,
    justifyContent: "center",
    paddingLeft: 15,
    paddingTop: 5,
    paddingEnd: 10,
    paddingBottom: 5,
    marginEnd: 5,
    zIndex: 1
  },
  dropdown_main: {
    alignItems: "center",
    justifyContent: "center"
  },
  stt_title: {
    color: "#697586",
    fontSize: normalize(14),
    backgroundColor: Color_default.transparent,
    marginTop: 10,
    textAlign: "left"
  },
  stt_mic_main: {
    alignItems: "center",
    justifyContent: "center"
  },
  stt_sub2: {
    width: normalize(45),
    minHeight: normalize(45),
    borderRadius: 25,
    backgroundColor: Color_default.bot_blue,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: -28
  },
  stt_sub: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  stt_main: {
    alignItems: "center",
    justifyContent: "center"
  },
  send_container1: {
    backgroundColor: "#1B365D",
    borderRadius: 8,
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end"
  },
  goTextStyle: {
    color: "#ffffff",
    fontSize: normalize(12),
    fontWeight: "500",
    fontStyle: "normal",
    fontFamily: "Inter"
  },
  send_container: {
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end"
  },
  send_main_container: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 0,
    backgroundColor: Color_default.red
  },
  container: {
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10
  },
  primary: {
    flexDirection: "row",
    alignItems: "center"
  },
  disclaimerText: {
    fontSize: 11,
    fontWeight: "400",
    textAlign: "center",
    color: "#666666",
    marginTop: 8
  },
  accessory: {
    height: 44
  }
});
var InputToolbar = class extends React92.Component {
  static contextType = ThemeContext;
  voiceHelper = null;
  constructor(props) {
    super(props);
  }
  componentDidMount() {
    if (this.isVoiceEnabled()) {
      this.initVoiceHelper();
    }
  }
  componentDidUpdate(prevProps) {
    if (this.props.composerHeight && this.props.composerHeight !== prevProps.composerHeight && this.state.composerHeight !== this.props.composerHeight) {
      if (Platform17.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation.configureNext({
        duration: 150,
        update: {
          type: LayoutAnimation.Types.easeInEaseOut
        }
      });
      this.setState({ composerHeight: this.props.composerHeight });
    }
    if (this.props.isMediaAddedToSend && !prevProps.isMediaAddedToSend && this.state.isSTTViewShow) {
      this.setState(
        {
          isRecordingstart: false,
          isSTTViewShow: false,
          recordState: RECORD_STATE.onSpeechStop
        },
        () => {
          this.stopRecognizing();
          this.fadeInToBottomRef?.startAnimation?.();
        }
      );
    }
  }
  isVoiceEnabled = () => {
    const theme = this.context;
    return theme?.v3?.footer?.buttons?.microphone?.show !== false;
  };
  initVoiceHelper = () => {
    if (!this.voiceHelper) {
      this.voiceHelper = new VoiceRecorder_default(
        this.onSpeechStart,
        this.onSpeechRecognized,
        this.onSpeechEnd,
        this.onSpeechError,
        this.onSpeechResults,
        this.onSpeechPartialResults,
        this.onSpeechVolumeChanged
      );
    }
  };
  getVoiceHelper = () => {
    if (this.isVoiceEnabled()) {
      this.initVoiceHelper();
    }
    return this.voiceHelper;
  };
  state = {
    position: "absolute",
    isSTTViewShow: false,
    showMenuPopover: false,
    showAttachedPopover: false,
    isRecordingstart: false,
    recordState: RECORD_STATE.onSpeechStop,
    STT_value: "",
    composerHeight: 38
  };
  fadeInToBottomRef;
  renderSuggestionsView() {
    if (this.props.renderSuggestionsView) {
      return this.props.renderSuggestionsView(this.props);
    }
    return null;
  }
  renderMediaView() {
    if (this.props.renderMediaView) {
      return this.props.renderMediaView(this.props);
    }
    return null;
  }
  renderActions = () => {
    const { ...props } = this.props;
    if (this.props.renderActions) {
      return this.props.renderActions(props);
    } else if (this.props.onPressActionButton) {
      return this.props.onPressActionButton(props);
    }
    return this._renderActions(props);
  };
  _renderActions = (_props) => {
    const theme = this.context;
    return /* @__PURE__ */ React92.createElement(View77, { style: { flexDirection: "row" } }, theme?.v3?.footer?.buttons?.menu?.show && /* @__PURE__ */ React92.createElement(
      TouchableOpacity44,
      {
        onPress: () => {
          if (this.props.onMenuItemClick) {
            this.props.onMenuItemClick?.(
              theme?.v3?.footer?.buttons?.menu?.actions
            );
          }
        },
        style: { padding: 5, marginLeft: 5 }
      },
      /* @__PURE__ */ React92.createElement(
        SvgIcon,
        {
          name: "MenuIcon",
          width: normalize(22),
          height: normalize(22),
          color: theme?.v3?.footer?.buttons?.menu?.icon_color || theme?.v3?.footer?.icons_color || "#697586"
        }
      )
    ), theme?.v3?.footer?.buttons?.attachment?.show && /* @__PURE__ */ React92.createElement(
      TouchableOpacity44,
      {
        onPress: () => {
          if (this.props.onAttachedItemClick) {
            this.props.onAttachedItemClick?.();
          }
        },
        style: { padding: 5 }
      },
      /* @__PURE__ */ React92.createElement(
        SvgIcon,
        {
          name: "AttachmentIcon",
          width: normalize(22),
          height: normalize(22),
          color: theme?.v3?.footer?.buttons?.attachment?.icon_color || theme?.v3?.footer?.icons_color || "#697586"
        }
      )
    ));
  };
  renderSend() {
    if (this.props.renderSend) {
      return this.props.renderSend(this.props);
    }
    return this._renderSend(this.props);
  }
  getSendButtonBgColor = (theme) => {
    const bodyBtn = theme?.v3?.body?.buttons || theme?.v3?.body?.button;
    return bodyBtn?.bg_color || bodyBtn?.bgColor || theme?.v3?.footer?.buttons?.send?.bg_color || "#1B365D";
  };
  getSendButtonTextColor = (theme) => {
    const bodyBtn = theme?.v3?.body?.buttons || theme?.v3?.body?.button;
    return bodyBtn?.color || bodyBtn?.textColor || theme?.v3?.footer?.buttons?.send?.color || "#FFFFFF";
  };
  _renderSend = (props) => {
    const theme = this.context;
    const isMicVisible = theme?.v3?.footer?.buttons?.microphone?.show === true && !this.props?.alwaysShowSend && !props?.alwaysShowSend;
    const sendButtonBgColor = this.getSendButtonBgColor(theme);
    return /* @__PURE__ */ React92.createElement(Send, { ...props, alwaysShowSend: true, disabled: false }, isMicVisible ? /* @__PURE__ */ React92.createElement(
      View77,
      {
        pointerEvents: this.props.isMediaLoading ? "none" : "auto",
        style: [styles72.send_container]
      },
      /* @__PURE__ */ React92.createElement(
        TouchableOpacity44,
        {
          onPress: () => {
            this.handleVoiceTextSwitch();
          }
        },
        /* @__PURE__ */ React92.createElement(
          SvgIcon,
          {
            name: this.state.isSTTViewShow ? "KeyboardIcon" : "MicIcon",
            width: 14,
            height: 14,
            color: theme?.v3?.footer?.buttons?.attachment?.icon_color || theme?.v3?.footer?.icons_color || "#697586"
          }
        )
      )
    ) : /* @__PURE__ */ React92.createElement(
      View77,
      {
        pointerEvents: "auto",
        style: [
          styles72.send_container1,
          {
            backgroundColor: sendButtonBgColor,
            width: 38,
            height: 38,
            borderRadius: 8
          }
        ]
      },
      /* @__PURE__ */ React92.createElement(
        SvgIcon,
        {
          name: "SendIcon",
          width: 14,
          height: 14,
          color: this.getSendButtonTextColor(theme)
        }
      )
    ));
  };
  handleInputSizeChanged = (dimensions) => {
    if (this.state.composerHeight !== dimensions.height) {
      if (Platform17.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation.configureNext({
        duration: 150,
        update: {
          type: LayoutAnimation.Types.easeInEaseOut
        }
      });
      this.setState({ composerHeight: dimensions.height });
    }
    if (this.props.onInputSizeChanged) {
      this.props.onInputSizeChanged(dimensions);
    }
  };
  renderComposer() {
    if (this.props.renderComposer) {
      return this.props.renderComposer(this.props);
    }
    const theme = this.context;
    const sendButtonBgColor = this.getSendButtonBgColor(theme);
    const currentComposerHeight = this.state.composerHeight || this.props.composerHeight || 38;
    return /* @__PURE__ */ React92.createElement(
      View77,
      {
        style: {
          flex: 1,
          marginRight: 8,
          justifyContent: "flex-end",
          minHeight: currentComposerHeight
        }
      },
      /* @__PURE__ */ React92.createElement(
        FadeInToBottom_default,
        {
          getRef: (ref) => {
            this.fadeInToBottomRef = ref;
          }
        },
        /* @__PURE__ */ React92.createElement(
          Composer,
          {
            theme,
            sendButtonBgColor,
            ...this.props,
            onInputSizeChanged: this.handleInputSizeChanged
          }
        )
      )
    );
  }
  onSpeechStart = () => {
    this.setState({
      isRecordingstart: true,
      recordState: RECORD_STATE.onSpeechStart
    });
  };
  onSpeechRecognized = () => {
    this.setState({ recordState: RECORD_STATE.onSpeechRecognized });
  };
  onSpeechEnd = () => {
    this.setState({
      isRecordingstart: false,
      recordState: this.state.STT_value?.length > 0 ? RECORD_STATE.onSpeechEnd : RECORD_STATE.onSpeechStop
    });
  };
  onSpeechError = async (e) => {
    this.setState({
      isRecordingstart: false,
      recordState: this.state.STT_value?.length > 0 ? RECORD_STATE.onSpeechEnd : RECORD_STATE.onSpeechStop
    });
    console.log("onSpeechError --->:", e?.error);
    try {
      await this.voiceHelper?.resetVoiceState();
    } catch (resetError) {
      console.warn("Failed to reset voice state after error:", String(resetError));
    }
  };
  onSpeechResults = (e) => {
    if (isIOS) {
      this.onSpeechResultsIos(e);
    } else {
      if (e?.value?.length > 0) {
        this.props?.onSTTValue?.(e.value[0]);
      }
      this.setState({
        isRecordingstart: false,
        recordState: RECORD_STATE.onSpeechEnd,
        STT_value: e.value?.[0]
      });
      this.stopRecognizing();
    }
  };
  onSpeechResultsIos = (e) => {
    this.setState({
      STT_value: e.value?.[0]
    });
  };
  onSpeechPartialResults = (e) => {
    this.voiceHelper?.resetCounter();
    if (e?.value?.length > 0) {
      if (Platform17.OS !== "android")
        this.props?.onSTTValue?.(e.value[0]);
      else
        this.props?.onSTTValue?.(e.value[0] + " ...");
    }
  };
  onSpeechVolumeChanged = (_e) => {
  };
  handleVoiceTextSwitch = () => {
    if (!this.isVoiceEnabled()) {
      return;
    }
    const newSTTViewState = !this.state.isSTTViewShow;
    this.setState(
      {
        isSTTViewShow: newSTTViewState,
        recordState: RECORD_STATE.onSpeechStop,
        isRecordingstart: false
      },
      () => {
        if (!this.state.isSTTViewShow) {
          this.stopRecognizing();
          if (this.props.onSendSTTClick) {
            this.props.onSendSTTClick(true);
          }
        } else {
          this.voiceHelper?.resetVoiceState().catch(() => {
          });
        }
        setTimeout(() => {
          this.fadeInToBottomRef?.startAnimation?.();
        }, 50);
      }
    );
  };
  startRecognizing = async () => {
    const helper = this.getVoiceHelper();
    if (!helper) {
      return;
    }
    try {
      if (!isIOS) {
        await helper.debugVoiceRecognition();
      }
      await helper.resetVoiceState();
      setTimeout(() => {
        helper.startRecognizing();
      }, 100);
    } catch (error) {
      console.warn("Failed to reset voice state before start:", String(error));
      helper.startRecognizing();
    }
  };
  stopRecognizing = () => {
    this.voiceHelper?.stopRecognizing();
  };
  cancelRecognizing = () => {
    this.voiceHelper?.cancelRecognizing();
  };
  destroyRecognizer = () => {
    this.voiceHelper?.destroyRecognizer();
  };
  handleVoiceToTextSwitch = () => {
    this.setState(
      {
        isSTTViewShow: false,
        recordState: RECORD_STATE.onSpeechStop,
        isRecordingstart: false,
        STT_value: ""
      },
      () => {
        this.stopRecognizing();
        if (this.props.onSendSTTClick) {
          this.props.onSendSTTClick(true);
        }
        setTimeout(() => {
          this.fadeInToBottomRef?.startAnimation?.();
        }, 50);
      }
    );
  };
  renderSTTView() {
    const theme = this.context;
    return /* @__PURE__ */ React92.createElement(View77, { style: { flex: 1 } }, /* @__PURE__ */ React92.createElement(FadeInToTop_default, null, /* @__PURE__ */ React92.createElement(View77, { style: styles72.stt_sub }, /* @__PURE__ */ React92.createElement(View77, { style: styles72.stt_sub2 }, this.state.isRecordingstart ? /* @__PURE__ */ React92.createElement(WaveFormView, null) : /* @__PURE__ */ React92.createElement(
      TouchableOpacity44,
      {
        onPress: () => {
          if (this.state.recordState === RECORD_STATE.onSpeechEnd) {
            if (this.props.onSendSTTClick) {
              this.props.onSendSTTClick(false);
              this.setState(
                {
                  // isSTTViewShow: false,
                  recordState: RECORD_STATE.onSpeechStop,
                  STT_value: ""
                },
                () => {
                  if (!this.state.isSTTViewShow) {
                    if (this.props.onSendSTTClick) {
                      this.props.onSendSTTClick(true);
                    }
                  }
                  this.fadeInToBottomRef?.startAnimation?.();
                }
              );
            }
          } else {
            this.voiceHelper.startRecognizing();
          }
        },
        style: styles72.stt_mic_main
      },
      /* @__PURE__ */ React92.createElement(
        SvgIcon,
        {
          name: this.state.recordState === RECORD_STATE.onSpeechEnd ? "SendIcon" : "MicIcon",
          width: normalize(22),
          height: normalize(22),
          color: Color_default.white
        }
      )
    )), /* @__PURE__ */ React92.createElement(View77, { style: {} }, /* @__PURE__ */ React92.createElement(
      Text58,
      {
        style: [
          styles72.stt_title,
          {
            fontFamily: theme?.v3?.body?.font?.family || "Inter"
          }
        ]
      },
      this.getRecordTitle()
    ), this.state.recordState !== RECORD_STATE.onSpeechStop && /* @__PURE__ */ React92.createElement(
      TouchableOpacity44,
      {
        style: {
          backgroundColor: Color_default.transparent,
          justifyContent: "center",
          alignItems: "center",
          padding: 5
        },
        onPress: () => {
          this.setState(
            {
              isSTTViewShow: false,
              recordState: RECORD_STATE.onSpeechStop
            },
            () => {
              if (!this.state.isSTTViewShow) {
                if (this.props.onSendSTTClick) {
                  this.props.onSendSTTClick(true);
                }
              }
              this.fadeInToBottomRef?.startAnimation?.();
            }
          );
        }
      },
      /* @__PURE__ */ React92.createElement(
        Text58,
        {
          style: {
            color: "#4B4EDE",
            fontFamily: theme?.v3?.body?.font?.family || "Inter"
          }
        },
        "Cancel"
      )
    )))));
  }
  getRecordTitle() {
    switch (this.state.recordState) {
      case RECORD_STATE.onSpeechEnd:
        return "Tap to send";
      case RECORD_STATE.onSpeechStart:
      case RECORD_STATE.onSpeechRecognized:
        return "Listening... Tap to end";
      case RECORD_STATE.onSpeechStop:
        return "Tap microphone to speak";
    }
    return null;
  }
  renderQuickRepliesView(theme) {
    if (this.props.renderQuickRepliesView) {
      return this.props.renderQuickRepliesView({ ...this.props, theme });
    }
    return null;
  }
  renderAccessory() {
    if (this.props.renderAccessory) {
      return /* @__PURE__ */ React92.createElement(View77, { style: [styles72.accessory, this.props.accessoryStyle] }, this.props.renderAccessory(this.props));
    }
    return null;
  }
  renderSpeechToText() {
    if (this.props.renderSpeechToText) {
      return this.props.renderSpeechToText(this.props);
    }
    return null;
  }
  isShowActions = () => {
    if (this.state.recordState === RECORD_STATE.onSpeechRecognized) {
      return false;
    }
    if (this.state.recordState === RECORD_STATE.onSpeechStart) {
      return false;
    }
    if (this.state.recordState === RECORD_STATE.onSpeechEnd) {
      return false;
    }
    return true;
  };
  render() {
    const theme = this.context;
    const footerBgColor = theme?.v3?.footer?.bg_color || "#FFFFFF";
    const currentComposerHeight = this.state.composerHeight || this.props.composerHeight || 38;
    return /* @__PURE__ */ React92.createElement(
      View77,
      {
        style: [
          styles72.container,
          {
            backgroundColor: footerBgColor
          },
          this.props.containerStyle
        ]
      },
      /* @__PURE__ */ React92.createElement(View77, { style: { flexDirection: "column" } }, this.renderSuggestionsView(), this.renderMediaView(), this.renderQuickRepliesView(theme), /* @__PURE__ */ React92.createElement(
        View77,
        {
          style: [
            styles72.primary,
            {
              minHeight: currentComposerHeight,
              backgroundColor: "transparent"
            },
            this.props.primaryStyle
          ]
        },
        this.isShowActions() && this.renderActions(),
        theme?.v3?.footer?.buttons?.microphone?.show ? this.state.isSTTViewShow ? this.renderSTTView() : this.renderComposer() : this.renderComposer(),
        this.isShowActions() && this.renderSend()
      ), /* @__PURE__ */ React92.createElement(
        Text58,
        {
          style: [
            styles72.disclaimerText,
            {
              fontFamily: theme?.v3?.body?.font?.family || "Inter"
            }
          ]
        },
        "AI responses may occasionally be incorrect or outdated."
      )),
      this.renderAccessory(),
      this.renderSpeechToText()
    );
  }
};

// bot-sdk/chat/components/MessageContainer.tsx
init_esm_shims();
import * as React97 from "react";
import { PureComponent } from "react";
import {
  View as View81,
  StyleSheet as StyleSheet74,
  TouchableOpacity as TouchableOpacity45,
  Text as Text60,
  Platform as Platform19,
  FlatList as FlatList5,
  ActivityIndicator as ActivityIndicator5,
  Keyboard as Keyboard7
} from "react-native";

// bot-sdk/chat/components/Message.tsx
init_esm_shims();
import * as React96 from "react";
import { Image as Image19, View as View80, StyleSheet as StyleSheet73 } from "react-native";

// bot-sdk/chat/components/Avatar.tsx
init_esm_shims();
import React93, { Component as Component29 } from "react";
import { StyleSheet as StyleSheet71, View as View78 } from "react-native";
init_helpers();
var Avatar = class extends Component29 {
  constructor(props) {
    super(props);
  }
  static defaultProps = {
    renderAvatarOnTop: true,
    showAvatarForEveryMessage: false,
    position: "left",
    currentMessage: {
      user: null
    },
    previousMessage: {},
    nextMessage: {},
    containerStyle: {},
    imageStyle: {},
    onPressAvatar: () => {
    },
    onLongPressAvatar: () => {
    }
  };
  onLongPress = () => {
    this.props.onLongPressAvatar && this.props.onLongPressAvatar(this.props.currentMessage?.user);
  };
  renderAvatar() {
    if (this.props.renderAvatar) {
      const { ...avatarProps } = this.props;
      return this.props.renderAvatar(avatarProps);
    }
    if (this.props.currentMessage) {
      return /* @__PURE__ */ React93.createElement(
        UserAvatar,
        {
          avatarStyle: [
            styles73[this.props.position].image,
            this.props.imageStyle && this.props.imageStyle[this.props.position]
          ],
          textStyle: this.props.textStyle ? this.props.textStyle : {},
          user: this.props.currentMessage.user,
          onPress: () => this.props.onPressAvatar && this.props.onPressAvatar(this.props.currentMessage?.user),
          onLongPress: this.onLongPress
        }
      );
    }
    return null;
  }
  render() {
    const {
      renderAvatarOnTop,
      showAvatarForEveryMessage,
      containerStyle: containerStyle2,
      position,
      currentMessage,
      renderAvatar,
      previousMessage,
      nextMessage,
      imageStyle
    } = this.props;
    const messageToCompare = renderAvatarOnTop ? previousMessage : nextMessage;
    const computedStyle = renderAvatarOnTop ? "onTop" : "onBottom";
    if (renderAvatar === null) {
      return null;
    }
    if (!showAvatarForEveryMessage && currentMessage && messageToCompare && isSameUser(currentMessage, messageToCompare) && isSameDay(currentMessage, messageToCompare)) {
      return /* @__PURE__ */ React93.createElement(
        View78,
        {
          style: [
            styles73[position].container,
            styles73[position][computedStyle],
            containerStyle2 && containerStyle2[position]
          ]
        },
        renderAvatar ? /* @__PURE__ */ React93.createElement(
          View78,
          {
            style: [
              styles73[position].image,
              imageStyle && imageStyle[position]
            ]
          }
        ) : /* @__PURE__ */ React93.createElement(
          UserAvatar,
          {
            avatarStyle: [
              styles73[position].image,
              imageStyle && imageStyle[position]
            ]
          }
        )
      );
    }
    return /* @__PURE__ */ React93.createElement(
      View78,
      {
        style: [
          styles73[position].container,
          styles73[position][computedStyle],
          containerStyle2 && containerStyle2[position]
        ]
      },
      this.renderAvatar()
    );
  }
};
var styles73 = {
  left: StyleSheet71.create({
    container: {
      marginRight: 8
    },
    onTop: {
      alignSelf: "flex-start"
    },
    onBottom: {
      alignSelf: "flex-end"
    },
    image: {
      height: normalize(23),
      width: normalize(23),
      borderRadius: 18
    }
  }),
  center: StyleSheet71.create({
    container: {
      marginRight: 8
    },
    onTop: {
      alignSelf: "flex-start"
    },
    onBottom: {
      alignSelf: "flex-end"
    },
    image: {
      height: normalize(23),
      width: normalize(23),
      borderRadius: 18
    }
  }),
  right: StyleSheet71.create({
    container: {
      marginLeft: 8
    },
    onTop: {
      alignSelf: "flex-start"
    },
    onBottom: {
      alignSelf: "flex-end"
    },
    image: {
      height: normalize(23),
      width: normalize(23),
      borderRadius: 18
    }
  })
};

// bot-sdk/chat/components/Bubble.tsx
init_esm_shims();
import * as React95 from "react";
import {
  Text as Text59,
  StyleSheet as StyleSheet72,
  TouchableWithoutFeedback as TouchableWithoutFeedback2,
  View as View79,
  ToastAndroid,
  Platform as Platform18,
  Animated as Animated10,
  Keyboard as Keyboard6
} from "react-native";
init_Color();
init_helpers();

// bot-sdk/chat/BotChatContext.tsx
init_esm_shims();
import * as React94 from "react";
var BotChatContext = React94.createContext({
  getLocale: () => "en",
  actionSheet: () => ({
    showActionSheetWithOptions: () => {
    }
  })
});

// bot-sdk/chat/components/Bubble.tsx
init_Constant();
init_PlatformCheck();
import KoraBotClient from "rn-kore-bot-socket-lib-v79";
var Bubble = class extends React95.Component {
  static contextType = ThemeContext;
  actionSheet;
  static Bubble;
  constructor(props) {
    super(props);
    this.actionSheet = BotChatContext;
    this.state = {
      shakeAnim: new Animated10.Value(0),
      // Initial X position
      shakeInterpolate: new Animated10.Value(0)
    };
  }
  static defaultProps;
  componentDidMount() {
    this.setState({
      shakeInterpolate: this.state.shakeAnim.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, -10, 0]
        // Adjust the values for intensity
      })
    });
  }
  getTextComponent = () => {
    let message = this.props.currentMessage?.message?.[0]?.component?.payload?.text;
    if (!message) {
      message = this.props.currentMessage?.message?.[0]?.component?.payload;
    }
    if (message?.payload && message?.payload?.text) {
      return message?.payload?.text;
    }
    if (typeof message === "string") {
      return message;
    }
    return void 0;
  };
  shake = () => {
    this.state.shakeAnim.setValue(0);
    Animated10.sequence([
      Animated10.timing(this.state.shakeAnim, {
        toValue: 1,
        duration: 500,
        // Duration of the shake
        useNativeDriver: true
      })
    ]).start(() => {
      this.state.shakeAnim.setValue(0);
    });
  };
  onLongPress = (event, isRight) => {
    if (!isRight) {
      return;
    }
    let textComponent = this.getTextComponent();
    console.log("---->: onLongPress clicked <----:");
    if (!textComponent) {
      return;
    }
    try {
      this.shake();
    } catch (error) {
    }
    if (this.props.onLongPress) {
      this.props.onLongPress(this.context, textComponent);
    }
    if (isIOS) {
    } else {
      try {
        if (isAndroid) {
          const androidVersion = parseInt(Platform18.Version, 10);
          if (androidVersion < 33) {
            ToastAndroid.showWithGravity(
              "Copied",
              ToastAndroid.SHORT,
              ToastAndroid.BOTTOM
            );
          }
        }
      } catch (error) {
        console.log("CustomClipboard Error -->:", error);
      }
    }
  };
  styledBubbleToNext = () => {
    const { currentMessage, nextMessage, position, containerToNextStyle } = this.props;
    if (currentMessage && nextMessage && position && isSameUser(currentMessage, nextMessage) && isSameDay(currentMessage, nextMessage)) {
      return [
        styles74[position].containerToNext,
        containerToNextStyle && containerToNextStyle[position]
      ];
    }
    return null;
  };
  styledBubbleToPrevious = () => {
    const {
      currentMessage,
      previousMessage,
      position,
      containerToPreviousStyle
    } = this.props;
    if (currentMessage && previousMessage && position && isSameUser(currentMessage, previousMessage) && isSameDay(currentMessage, previousMessage)) {
      return [
        styles74[position].containerToPrevious,
        containerToPreviousStyle && containerToPreviousStyle[position]
      ];
    }
    return null;
  };
  renderBotText = (template_type) => {
    let text = null;
    if (this.props.currentMessage && this.props.currentMessage.message) {
      let message = this.props.currentMessage.message[0];
      text = message?.component?.payload?.text;
      text = text ? text : message?.component?.payload?.payload?.text;
      text = text ? text : message?.component?.payload?.text?.text;
      if (template_type && template_type !== TEMPLATE_TYPES.QUICK_REPLIES) {
        text = text ? text : message?.component?.payload;
      }
    }
    if (text && typeof text === "object") {
      let newText = text;
      text = newText?.text;
    }
    if (!text) {
      return null;
    }
    if (typeof text !== "string") {
      console.log("\u26A0\uFE0F  Bot text value is not a string type:", text);
      console.log("\u26A0\uFE0F  Type of text:", typeof text);
      console.log("\u26A0\uFE0F  Full message data:", JSON.stringify(this.props.currentMessage, null, 2));
      return /* @__PURE__ */ React95.createElement(React95.Fragment, null);
    }
    console.log("\u2705 Rendering bot text:", text);
    const theme = this.context;
    return /* @__PURE__ */ React95.createElement(
      BotText,
      {
        text,
        isFilterApply: true,
        theme
      }
    );
  };
  renderMessageText = () => {
    if (this.props.currentMessage) {
      const { containerStyle: containerStyle2, wrapperStyle, optionTitles, ...messageTextProps } = this.props;
      if (this.props.renderMessageText) {
        return this.props.renderMessageText(messageTextProps);
      }
      const theme = this.context;
      return /* @__PURE__ */ React95.createElement(MessageText_default, { ...messageTextProps, theme });
    }
    return null;
  };
  renderTicks = () => {
    return null;
  };
  renderBubbleViews = (templateType, payload, theme) => {
    const { containerStyle: containerStyle2, wrapperStyle, optionTitles, ...messageTextProps } = this.props;
    return /* @__PURE__ */ React95.createElement(
      BotTemplate,
      {
        templateType,
        payload,
        theme,
        currentMessage: this.props.currentMessage,
        messageTextProps,
        onListItemClick: this.props.onListItemClick
      }
    );
  };
  checkIsLastMessage = () => {
    const { nextMessage } = this.props;
    if (this.isHiddenDialog(nextMessage)) {
      return true;
    }
    if (this.isEndOfTask(nextMessage)) {
      return true;
    }
    if (this.isPdfDataResponse(nextMessage)) {
      return true;
    }
    return !nextMessage || Object.keys(nextMessage).length === 0 ? true : false;
  };
  isPdfDataResponse = (data) => {
    if (data && data.message && data.message[0] && data.message[0].component && data.message[0].component.type === "template" && data.message[0].component.payload) {
      let payload = data.message[0].component.payload;
      let templateType = payload.payload?.template_type || payload.template_type;
      if (TEMPLATE_TYPES.PDF_DATA_RESPONSE === templateType) {
        return true;
      }
    }
    return false;
  };
  isHiddenDialog = (data) => {
    if (shouldIgnoreChatMessage(data)) {
      return true;
    }
    if (data && data.message && data.message[0] && data.message[0].component && data.message[0].component.type === "template" && data.message[0].component.payload) {
      let payload = data.message[0].component.payload;
      if (payload.payload && payload.payload.template_type) {
        if (TEMPLATE_TYPES.HIDDEN_DIALOG === payload.payload.template_type || isAgentTypingTemplate(payload.payload.template_type)) {
          return true;
        }
      }
      if (isAgentTypingTemplate(payload.template_type)) {
        return true;
      }
    }
    return false;
  };
  isEndOfTask = (data) => {
    if (data && data.message && data.message[0] && data.message[0].component && data.message[0].component.payload) {
      let payload = data.message[0].component.payload;
      if (payload && payload.endOfTask) {
        return true;
      }
    }
    return false;
  };
  getPayload = (type) => {
    let payloadProps = {};
    const msg = Array.isArray(this.props?.currentMessage?.message) ? this.props?.currentMessage?.message?.[0] : this.props?.currentMessage?.message;
    if (type === TEMPLATE_TYPES.TEXT || type === TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE) {
      payloadProps = msg?.component;
    } else {
      let rawCompPayload = msg?.component?.payload;
      if (typeof rawCompPayload === "string") {
        try {
          rawCompPayload = JSON.parse(rawCompPayload);
        } catch (e) {
        }
      }
      payloadProps = rawCompPayload?.payload || rawCompPayload || msg?.component || msg;
    }
    if (typeof payloadProps === "string") {
      try {
        payloadProps = JSON.parse(payloadProps);
      } catch (e) {
      }
    }
    if (!payloadProps || typeof payloadProps !== "object") {
      payloadProps = {};
    }
    if (type === TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE || typeof payloadProps?.text === "string" && payloadProps.text.includes("$navigationStart$")) {
      const textToParse = payloadProps?.text || payloadProps?.title || payloadProps?.heading || msg?.component?.payload?.text || msg?.cInfo?.body;
      if (typeof textToParse === "string" && textToParse.includes("$navigationStart$") && textToParse.includes("$navigationEnd$")) {
        const parsed = parseInternalAppNavigationText(textToParse);
        if (parsed) {
          payloadProps = {
            ...payloadProps,
            ...parsed
          };
        }
      }
    }
    if (type === TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE || type === TEMPLATE_TYPES.SYSTEM_TEMPLATE) {
      const liveAgentInfo = extractLiveAgentInfo(this.props.currentMessage);
      if (liveAgentInfo) {
        payloadProps = {
          ...payloadProps,
          template_type: liveAgentInfo.templateType,
          text: liveAgentInfo.text || payloadProps?.text,
          sender: liveAgentInfo.sender || payloadProps?.sender,
          displayMessage: liveAgentInfo.displayMessage || payloadProps?.displayMessage
        };
      }
    }
    return {
      ...payloadProps,
      onListItemClick: this.props.onListItemClick,
      isLastMessage: this.checkIsLastMessage()
    };
  };
  renderBubbleContent = () => {
    let templateType = getTemplateType(this.props.currentMessage?.message);
    const theme = this.context;
    let payload = this.getPayload(templateType);
    if (this.props?.templateInjection) {
      let templateInjection = this.props?.templateInjection;
      let CustomView = templateInjection?.get?.(templateType);
      if (CustomView) {
        try {
          return /* @__PURE__ */ React95.createElement(
            CustomView,
            {
              payload,
              onListItemClick: this.props.onListItemClick,
              isLastMessage: this.checkIsLastMessage()
            }
          );
        } catch (error) {
          console.log("templateType :", templateType);
          console.log("CustomView  error:", error);
        }
      }
    }
    return /* @__PURE__ */ React95.createElement(View79, { style: { marginTop: normalize(0) } }, this.renderBubbleViews(templateType, payload, theme));
  };
  renderUsername = () => {
    return null;
  };
  renderTime = () => {
    let createdOn = this.props.currentMessage?.createdOn || this.props.currentMessage?.created_at || this.props.currentMessage?.timeMillis || this.props.currentMessage.message?.[0]?.component?.payload?.createdOn || this.props.currentMessage.message?.[0]?.createdOn || (/* @__PURE__ */ new Date()).toISOString();
    const {
      position = "left",
      containerStyle: containerStyle2,
      wrapperStyle,
      textStyle: textStyle3,
      ...timeProps
    } = this.props;
    if (this.props.renderTime) {
      return this.props.renderTime(timeProps);
    }
    const theme = this.context;
    const isUserMessage = this.props.currentMessage?.type === "user_message";
    const botName = KoraBotClient.getInstance().getBotName() || "Digital Advocate";
    const primaryTextColor = theme?.v3?.general?.colors?.primary_text || "#111827";
    const fontFamily = theme?.v3?.body?.font?.family || "Inter";
    if (isUserMessage) {
      return /* @__PURE__ */ React95.createElement(
        View79,
        {
          style: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end",
            marginBottom: 6
          }
        },
        /* @__PURE__ */ React95.createElement(
          Time,
          {
            createdOn,
            ...timeProps,
            position: "right",
            theme
          }
        ),
        /* @__PURE__ */ React95.createElement(
          Text59,
          {
            style: {
              fontSize: 13,
              fontStyle: "normal",
              fontWeight: "700",
              lineHeight: 19.5,
              color: primaryTextColor,
              fontFamily,
              marginLeft: 6,
              marginRight: 6
            }
          },
          "You"
        ),
        /* @__PURE__ */ React95.createElement(UserSilhouetteIcon, { width: 12, height: 12, color: primaryTextColor })
      );
    } else {
      const liveAgentInfo = extractLiveAgentInfo(this.props.currentMessage);
      const displayName = liveAgentInfo?.senderType === "user" && liveAgentInfo?.screenName || botName;
      return /* @__PURE__ */ React95.createElement(
        View79,
        {
          style: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
            marginBottom: 6
          }
        },
        /* @__PURE__ */ React95.createElement(
          Text59,
          {
            style: {
              fontSize: 13,
              fontStyle: "normal",
              fontWeight: "700",
              lineHeight: 19.5,
              color: primaryTextColor,
              fontFamily,
              marginRight: 6
            }
          },
          displayName
        ),
        /* @__PURE__ */ React95.createElement(
          Time,
          {
            createdOn,
            ...timeProps,
            position: "left",
            theme
          }
        )
      );
    }
  };
  isBotTextMessage = () => {
    const tType = getTemplateType(this.props.currentMessage?.message);
    const liveAgentInfo = extractLiveAgentInfo(this.props.currentMessage);
    return this.props.currentMessage?.type === "bot_response" && (tType === TEMPLATE_TYPES.TEXT || liveAgentInfo?.senderType === "user");
  };
  render() {
    let templateType = getTemplateType(this.props.currentMessage?.message);
    if (templateType === TEMPLATE_TYPES.PDF_DATA_RESPONSE) {
      return null;
    }
    if (shouldIgnoreChatMessage(this.props.currentMessage)) {
      return null;
    }
    const { position, containerStyle: containerStyle2, wrapperStyle, bottomContainerStyle } = this.props;
    const theme = this.context;
    const liveAgentInfo = extractLiveAgentInfo(this.props.currentMessage);
    const isLiveAgentSystem = liveAgentInfo?.senderType === "system" || position === "center";
    return /* @__PURE__ */ React95.createElement(
      View79,
      {
        style: [
          styles74[position].container,
          containerStyle2 && containerStyle2[position]
        ]
      },
      !isLiveAgentSystem && theme?.v3?.body?.time_stamp?.show !== false && theme?.v3?.body?.time_stamp?.position !== "bottom" && this.renderTime(),
      /* @__PURE__ */ React95.createElement(
        View79,
        {
          style: [
            styles74[position].wrapper,
            this.styledBubbleToNext(),
            this.styledBubbleToPrevious(),
            wrapperStyle && wrapperStyle[position]
          ]
        },
        /* @__PURE__ */ React95.createElement(
          TouchableWithoutFeedback2,
          {
            onPress: (event) => {
              Keyboard6.dismiss();
              this.props.onPress?.(this.props.currentMessage);
            },
            onLongPress: (event) => this.onLongPress(event, position === "right"),
            accessibilityRole: "text",
            ...this.props.touchableProps
          },
          /* @__PURE__ */ React95.createElement(
            Animated10.View,
            {
              style: [
                { transform: [{ translateX: this.state.shakeInterpolate }] }
              ]
            },
            this.renderBubbleContent(),
            /* @__PURE__ */ React95.createElement(
              View79,
              {
                style: [
                  styles74[position].bottom,
                  bottomContainerStyle && bottomContainerStyle[position]
                ]
              },
              this.renderUsername(),
              this.renderTicks()
            )
          )
        )
      ),
      !isLiveAgentSystem && theme?.v3?.body?.time_stamp?.show && theme?.v3?.body?.time_stamp?.position === "bottom" && this.isBotTextMessage() && this.renderTime()
    );
  }
};
var styles74 = {
  left: StyleSheet72.create({
    container: {
      flex: 1,
      alignItems: "flex-start"
    },
    wrapper: {
      marginLeft: 0
    },
    containerToNext: {
      borderBottomLeftRadius: 3
    },
    containerToPrevious: {
      borderTopLeftRadius: 3
    },
    bottom: {
      flexDirection: "row",
      justifyContent: "flex-start"
    }
  }),
  right: StyleSheet72.create({
    container: {
      flex: 1,
      alignItems: "flex-end"
    },
    wrapper: {
      marginRight: 0
    },
    containerToNext: {
      borderBottomRightRadius: 3
    },
    containerToPrevious: {
      borderTopRightRadius: 3
    },
    bottom: {
      flexDirection: "row",
      justifyContent: "flex-end"
    }
  }),
  content: StyleSheet72.create({
    tick: {
      fontSize: normalize(10),
      backgroundColor: Color_default.backgroundTransparent,
      color: Color_default.black
    },
    tickView: {
      flexDirection: "row",
      marginRight: 10
    },
    username: {
      top: -3,
      left: 0,
      fontSize: normalize(12),
      backgroundColor: "transparent",
      color: "#aaa"
    },
    usernameView: {
      flexDirection: "row",
      marginHorizontal: 10
    }
  }),
  center: StyleSheet72.create({
    containerToNext: {},
    containerToPrevious: {},
    container: {
      flex: 1,
      alignItems: "center"
    },
    wrapper: {
      width: "100%",
      alignItems: "center"
    },
    bottom: {}
  })
};
Bubble.defaultProps = {
  currentMessage: null
};

// bot-sdk/chat/components/Message.tsx
init_helpers();
init_Constant();
init_Color();
init_assets();
import AsyncStorage2 from "@react-native-async-storage/async-storage";
var TIMESTAMP_ROW_OFFSET = normalize(25);
var TIMESTAMP_OFFSET_TRIM = normalize(7);
var effectiveTimestampAvatarOffset = () => Math.max(0, TIMESTAMP_ROW_OFFSET - TIMESTAMP_OFFSET_TRIM);
var effectiveTimestampAvatarOffsetWhenTsBelow = () => TIMESTAMP_ROW_OFFSET;
var AVATAR_MARGIN_BOTTOM_TS_TOP_ICON_BOTTOM = normalize(6);
var styles75 = {
  bot_icon: {
    height: normalize(23),
    width: normalize(23),
    marginTop: 0
  },
  bot_icon_con2: {
    height: normalize(23),
    width: normalize(23),
    borderRadius: 100
  },
  bot_icon_con: {
    marginLeft: 0,
    marginEnd: 8
  },
  image: {
    height: normalize(25),
    width: normalize(25),
    resizeMode: "stretch",
    margin: 0
  },
  left: StyleSheet73.create({
    container: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "flex-start",
      marginLeft: 0,
      marginRight: 0
    }
  }),
  center: StyleSheet73.create({
    container: {
      flexDirection: "row",
      alignItems: "stretch",
      justifyContent: "center",
      marginLeft: 0,
      marginRight: 0
    }
  }),
  right: StyleSheet73.create({
    container: {
      flexDirection: "row",
      alignItems: "flex-end",
      justifyContent: "flex-end",
      marginLeft: 0,
      marginRight: 0
    }
  })
};
var Message = class extends React96.Component {
  botIconUrl = null;
  state = {
    imageLoadFailed: false
  };
  static defaultProps = {
    renderDay: null,
    position: "left",
    currentMessage: {},
    nextMessage: {},
    previousMessage: {},
    user: {},
    containerStyle: {},
    showUserAvatar: false,
    inverted: true,
    shouldUpdateMessage: null,
    onListItemClick: () => {
    },
    onSendText: () => {
    },
    renderAvatarOnTop: true,
    showAvatarForEveryMessage: false,
    onPressAvatar: () => {
    },
    onLongPressAvatar: () => {
    }
  };
  resolveRenderAvatarOnTop = () => {
    const themePos = this.props.theme?.v3?.body?.icon?.avatar_position;
    if (themePos === "top") {
      return true;
    }
    if (themePos === "bottom") {
      return false;
    }
    return this.props.renderAvatarOnTop ?? true;
  };
  getTimestampAvatarOffset = () => {
    const { theme, isDisplayTime } = this.props;
    const ts = theme?.v3?.body?.time_stamp;
    if (!ts?.show || !isDisplayTime) {
      return {};
    }
    const pos = ts.position ?? "bottom";
    const offsetTopCase = effectiveTimestampAvatarOffset();
    const offsetTsBelowBubble = effectiveTimestampAvatarOffsetWhenTsBelow();
    const iconBottom = !this.resolveRenderAvatarOnTop();
    if (pos === "top") {
      const style = { marginTop: offsetTopCase };
      if (iconBottom) {
        style.marginBottom = AVATAR_MARGIN_BOTTOM_TS_TOP_ICON_BOTTOM;
      }
      return style;
    }
    if (pos === "bottom") {
      return { marginBottom: offsetTsBelowBubble };
    }
    return {};
  };
  componentDidMount() {
    const iconUrl = this.props.currentMessage?.icon || this.props.fallbackBotIcon;
    if (iconUrl && this.botIconUrl !== iconUrl) {
      this.botIconUrl = iconUrl;
      AsyncStorage2.setItem(BOT_ICON_URL, iconUrl);
    }
  }
  componentDidUpdate(prevProps) {
    const prevIcon = prevProps.currentMessage?.icon || prevProps.fallbackBotIcon;
    const currIcon = this.props.currentMessage?.icon || this.props.fallbackBotIcon;
    if (currIcon && currIcon !== prevIcon) {
      this.botIconUrl = currIcon;
      this.setState({ imageLoadFailed: false });
      AsyncStorage2.setItem(BOT_ICON_URL, currIcon);
    }
  }
  setBotIconUrl = async (url) => {
    if (this.botIconUrl !== url) {
      this.botIconUrl = url;
      this.setState({ imageLoadFailed: false });
      AsyncStorage2.setItem(BOT_ICON_URL, url);
    }
  };
  renderDefaultBotAvatar = (avatarProps) => {
    const currentMessage = avatarProps.currentMessage || this.props.currentMessage;
    const iconUrl = currentMessage?.icon || this.props.fallbackBotIcon || null;
    return /* @__PURE__ */ React96.createElement(
      View80,
      {
        style: [
          styles75.bot_icon_con2,
          {
            backgroundColor: Color_default.transparent,
            alignItems: "center",
            justifyContent: "center"
          }
        ]
      },
      /* @__PURE__ */ React96.createElement(
        Image19,
        {
          source: this.state.imageLoadFailed || !iconUrl ? placeholder.default_bot_icon : {
            uri: iconUrl
          },
          resizeMode: "cover",
          style: [styles75.bot_icon, { alignSelf: "center" }],
          onError: () => {
            this.setState({ imageLoadFailed: true });
          }
        }
      )
    );
  };
  renderBotAvatarSlot() {
    const { currentMessage, theme, position } = this.props;
    if (position === "center" || currentMessage?.type !== "bot_response" || !theme?.v3?.body?.icon?.show) {
      return null;
    }
    if (!theme?.v3?.body?.icon?.bot_icon) {
      return null;
    }
    const newPosition = position ? position : "left";
    const customRender = this.props.renderAvatar;
    const renderFn = customRender != null ? customRender : this.renderDefaultBotAvatar;
    const containerOffset = this.getTimestampAvatarOffset();
    return /* @__PURE__ */ React96.createElement(
      Avatar,
      {
        renderAvatar: renderFn,
        renderAvatarOnTop: this.resolveRenderAvatarOnTop(),
        showAvatarForEveryMessage: this.props.showAvatarForEveryMessage,
        position: newPosition,
        currentMessage,
        previousMessage: this.props.previousMessage,
        nextMessage: this.props.nextMessage,
        onPressAvatar: this.props.onPressAvatar,
        onLongPressAvatar: this.props.onLongPressAvatar,
        containerStyle: {
          [newPosition]: [styles75.bot_icon_con, containerOffset]
        }
      }
    );
  }
  renderDay() {
    if (this.props.currentMessage && this.props.currentMessage.createdOn) {
      const { containerStyle: containerStyle2, ...props } = this.props;
      if (this.props.renderDay) {
        return this.props.renderDay(props);
      }
      return null;
    }
    return null;
  }
  renderBubble() {
    const { containerStyle: containerStyle2, ...props } = this.props;
    const newProps = {
      ...props,
      onListItemClick: this.props.onListItemClick,
      onSendText: this.props.onSendText
    };
    return /* @__PURE__ */ React96.createElement(Bubble, { ...newProps });
  }
  render() {
    const { currentMessage, nextMessage, position, containerStyle: containerStyle2 } = this.props;
    if (currentMessage) {
      const templateType = getTemplateType(currentMessage?.message);
      if (templateType === TEMPLATE_TYPES.PDF_DATA_RESPONSE) {
        return null;
      }
      if (shouldIgnoreChatMessage(currentMessage)) {
        return null;
      }
      const sameUser = isSameUser(currentMessage, nextMessage);
      const newPosition = position ? position : "left";
      return /* @__PURE__ */ React96.createElement(View80, { style: { marginBottom: 16 } }, /* @__PURE__ */ React96.createElement(View80, { style: { flexDirection: "column" } }, this.renderDay(), /* @__PURE__ */ React96.createElement(View80, { style: { flexDirection: "row" } }, this.renderBotAvatarSlot(), /* @__PURE__ */ React96.createElement(
        View80,
        {
          style: [
            styles75[newPosition].container,
            containerStyle2 && containerStyle2[position ? position : "left"],
            { flex: 1 }
          ]
        },
        this.renderBubble()
      ))));
    }
    return /* @__PURE__ */ React96.createElement(React96.Fragment, null);
  }
};

// bot-sdk/chat/components/MessageContainer.tsx
init_Color();
init_Constant();
import KoreBotClient3, { ApiService } from "rn-kore-bot-socket-lib-v79";
init_helpers();
var styles76 = StyleSheet74.create({
  container: {
    flex: 1
  },
  containerAlignTop: {
    flexDirection: "column",
    alignItems: "flex-end",
    justifyContent: "flex-end",
    flex: 1,
    backgroundColor: Color_default.white
  },
  history_container: {
    flex: 1,
    justifyContent: "center",
    // center vertically
    alignItems: "center"
    // center horizontally
  },
  heading: {
    fontSize: 14,
    fontWeight: "400",
    color: "#000"
  },
  card: {
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    margin: 5,
    maxWidth: "80%",
    alignItems: "center",
    justifyContent: "center"
  },
  shadowProp: {
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4
    // Android shadow
  },
  contentContainerStyle: {
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 16
  },
  emptyChatContainer: {
    flex: 1,
    transform: [{ scaleY: -1 }]
  },
  headerWrapper: {
    flex: 1
  },
  listStyle: {
    flex: 1
  },
  scrollToBottomStyle: {
    opacity: 0.8,
    position: "absolute",
    right: 10,
    bottom: 30,
    zIndex: 999,
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: Color_default.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Color_default.black,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 1
  }
});
var MessageContainer = class extends PureComponent {
  listLayoutHeight = 0;
  listContentHeight = 0;
  static contextType = ThemeContext;
  static defaultProps = {
    messages: [],
    isTyping: false,
    renderChatEmpty: null,
    renderFooter: null,
    renderMessage: null,
    onLoadEarlier: () => {
    },
    onQuickReply: () => {
    },
    inverted: false,
    loadEarlier: false,
    listViewProps: {},
    invertibleScrollViewProps: {},
    extraData: null,
    scrollToBottom: false,
    scrollToBottomOffset: 0,
    alignTop: false,
    scrollToBottomStyle: {},
    infiniteScroll: false,
    isLoadingEarlier: false,
    position: "right",
    onListItemClick: void 0
  };
  state = {
    showScrollBottom: false,
    hasMoreHististory: true,
    loadingHistory: false,
    isListScrollable: false
  };
  renderFooter = () => {
    if (this.props.renderFooter) {
      return this.props.renderFooter();
    }
    return null;
  };
  scrollTo(options) {
    if (this.props.forwardRef && this.props.forwardRef.current && options) {
      this.props.forwardRef.current.scrollToOffset(options);
    }
  }
  scrollToBottom = (animated) => {
    const { inverted } = this.props;
    if (inverted) {
      this.scrollTo({ offset: 0, animated });
    } else if (this.props.forwardRef && this.props.forwardRef.current) {
      this.props.forwardRef?.current?.scrollToEnd({ animated });
    }
  };
  handleOnScroll = (event) => {
    const {
      nativeEvent: {
        contentOffset: { y: contentOffsetY },
        contentSize: { height: contentSizeHeight },
        layoutMeasurement: { height: layoutMeasurementHeight }
      }
    } = event;
    const { scrollToBottomOffset } = this.props;
    if (this.props.onDragList) {
      this.props.onDragList();
    }
    if (this.props.inverted) {
      if (contentOffsetY > scrollToBottomOffset) {
        this.setState({ showScrollBottom: true });
      } else {
        this.setState({ showScrollBottom: false });
      }
    } else {
      if (contentOffsetY < scrollToBottomOffset && contentSizeHeight - layoutMeasurementHeight > scrollToBottomOffset) {
        this.setState({ showScrollBottom: true });
      } else {
        this.setState({ showScrollBottom: false });
      }
    }
  };
  /** Most recent bot_response in the list that has an icon (for streaming chunks that omit icon). */
  getFallbackBotIcon = (messages) => {
    if (!messages?.length)
      return null;
    for (let i = 0; i < messages.length; i++) {
      const m = messages[i];
      if (m?.type === "bot_response" && m?.icon)
        return m.icon;
    }
    return null;
  };
  renderRow = ({ item, index }) => {
    const { messages, inverted, ...restProps } = this.props;
    if (messages) {
      const previousMessage = (inverted ? messages[index + 1] : messages[index - 1]) || {};
      const nextMessage = (inverted ? messages[index - 1] : messages[index + 1]) || {};
      let position = this.props.position;
      let isDisplayTime = true;
      switch (item.type) {
        case "bot_response": {
          const liveAgentInfo = extractLiveAgentInfo(item);
          position = liveAgentInfo?.senderType === "system" ? "center" : "left";
          if (item.message && item.message[0] && item.message[0].component && item.message[0].component.payload && item.message[0].component.payload.type && item.message[0].component.type === "template" && item.message[0].component.payload.payload && item.message[0].component.payload.payload.template_type && item.message[0].component.payload.payload.template_type !== TEMPLATE_TYPES.START_TIMER && item.message[0].component.payload.payload.template_type !== TEMPLATE_TYPES.QUICK_REPLIES && item.message[0].component.payload.payload.template_type !== TEMPLATE_TYPES.LIVE_AGENT_TEMPLATE && item.message[0].component.payload.payload.template_type !== TEMPLATE_TYPES.SYSTEM_TEMPLATE) {
          }
          if (item?.message?.[0]?.component?.type === "template" && item?.message?.[0]?.component?.payload?.type === "image" && item.message[0].component.payload?.payload) {
            isDisplayTime = false;
          }
          break;
        }
        case "user_message":
          position = "right";
          break;
        default: {
          const liveAgentInfo = extractLiveAgentInfo(item);
          if (liveAgentInfo?.senderType === "system") {
            position = "center";
          } else if (liveAgentInfo?.senderType === "user") {
            position = "left";
          }
          break;
        }
      }
      let totalLength = messages ? messages.length : 0;
      item = {
        ...item,
        totalLength,
        itemIndex: index,
        position
      };
      const messageProps = {
        ...restProps,
        key: item._id,
        currentMessage: item,
        previousMessage,
        inverted,
        nextMessage,
        itemIndex: index,
        isFirstMsz: inverted ? totalLength - 1 === index : index === 0,
        position,
        onListItemClick: this.onListItemClick,
        onSendText: this.props.onSendText,
        isDisplayTime
      };
      if (this.props.renderMessage) {
        return this.props.renderMessage(messageProps);
      }
      const theme = this.context;
      return /* @__PURE__ */ React97.createElement(Message, { ...messageProps, theme });
    }
    return null;
  };
  onListItemClick = (template_type, item, isFromViewMore) => {
    if (this.props.onListItemClick) {
      const theme = this.context;
      this.props.onListItemClick(template_type, item, isFromViewMore, theme);
    }
  };
  renderChatEmpty = () => {
    if (this.props.renderChatEmpty) {
      return this.props.inverted ? /* @__PURE__ */ React97.createElement(View81, { style: styles76.emptyChatContainer }, this.props.renderChatEmpty()) : this.props.renderChatEmpty();
    }
    return /* @__PURE__ */ React97.createElement(View81, { style: styles76.container });
  };
  renderHeaderWrapper = () => {
    const loadEarlierContent = this.renderLoadEarlier();
    if (!loadEarlierContent) {
      return null;
    }
    return /* @__PURE__ */ React97.createElement(View81, { style: styles76.headerWrapper }, loadEarlierContent);
  };
  renderScrollBottomComponent() {
    const { scrollToBottomComponent } = this.props;
    if (scrollToBottomComponent) {
      return scrollToBottomComponent();
    }
    return /* @__PURE__ */ React97.createElement(Text60, null, "V");
  }
  renderScrollToBottomWrapper() {
    const propsStyle = this.props.scrollToBottomStyle || {};
    return /* @__PURE__ */ React97.createElement(View81, { style: [styles76.scrollToBottomStyle, propsStyle] }, /* @__PURE__ */ React97.createElement(
      TouchableOpacity45,
      {
        onPress: () => this.scrollToBottom(false),
        hitSlop: { top: 5, left: 5, right: 5, bottom: 5 }
      },
      this.renderScrollBottomComponent()
    ));
  }
  onLayoutList = (e) => {
    const height = e?.nativeEvent?.layout?.height;
    if (typeof height === "number" && height > 0 && height !== this.listLayoutHeight) {
      this.listLayoutHeight = height;
      requestAnimationFrame(() => {
        this.setState({ isListScrollable: this.isListScrollable() });
      });
    }
    if (!this.props.inverted && !!this.props.messages && this.props.messages?.length) {
      setTimeout(
        () => this.scrollToBottom && this.scrollToBottom(true),
        15 * (this.props.messages?.length || 1)
      );
    }
  };
  isListScrollable = () => {
    if (this.listLayoutHeight && this.listContentHeight) {
      const canScroll = this.listContentHeight > this.listLayoutHeight + 1;
      return canScroll;
    }
    return false;
  };
  onEndReached = (distanceFromEnd) => {
    const { loadEarlier, onLoadEarlier, infiniteScroll, isLoadingEarlier } = this.props;
    if (infiniteScroll && distanceFromEnd > 0 && distanceFromEnd <= 100 && loadEarlier && onLoadEarlier && !isLoadingEarlier && Platform19.OS !== "web") {
      onLoadEarlier();
    }
  };
  getItemId = (pattern) => {
    let _pattern = pattern || "xyxxyx";
    _pattern = _pattern.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === "x" ? r : r & 3 | 8;
      return v.toString(16);
    });
    return _pattern;
  };
  keyExtractor = (item) => {
    const itemId = item.timeMillis;
    item = {
      ...item,
      itemId
    };
    return item.itemId;
  };
  loadHistory = async () => {
    if (this.state.hasMoreHististory) {
      const apiService = new ApiService(
        this.props.botConfig.botUrl,
        KoreBotClient3.getInstance()
      );
      await apiService.getBotHistory(
        this.props.messages.length,
        10,
        this.props.botConfig,
        (response) => {
          this.setState({ loadingHistory: false });
          if (response == null) {
            console.log("BotHistory null");
            return;
          }
          this.setState({ hasMoreHististory: response.data.moreAvailable });
          this.props.onHistoryLoaded(response.data.botHistory);
        }
      );
    } else {
      await new Promise((res) => setTimeout(res, 1e3));
      this.setState({ loadingHistory: false });
    }
  };
  renderLoadEarlier = () => {
    if (this.props.renderLoadEarlier) {
      return this.props.renderLoadEarlier(this.props);
    }
    return null;
  };
  render() {
    const { inverted } = this.props;
    return /* @__PURE__ */ React97.createElement(
      View81,
      {
        style: [
          this.props.alignTop ? styles76.containerAlignTop : styles76.container,
          { backgroundColor: this.getBackgroundColor() }
        ],
        onTouchStart: () => {
          Keyboard7.dismiss();
        }
      },
      this.state.showScrollBottom && this.props.scrollToBottom ? this.renderScrollToBottomWrapper() : null,
      /* @__PURE__ */ React97.createElement(
        FlatList5,
        {
          ref: this.props.forwardRef,
          extraData: [this.props.extraData, this.props.isTyping],
          keyExtractor: this.keyExtractor,
          enableEmptySections: true,
          automaticallyAdjustContentInsets: false,
          inverted,
          showsVerticalScrollIndicator: false,
          data: this.props.messages,
          contentContainerStyle: [
            styles76.contentContainerStyle,
            this.props.listViewProps?.contentContainerStyle
          ],
          renderItem: this.renderRow,
          ...this.props.invertibleScrollViewProps,
          ListEmptyComponent: this.renderChatEmpty,
          ListFooterComponent: inverted ? this.renderHeaderWrapper : this.renderFooter,
          ListHeaderComponent: inverted ? this.renderFooter : this.renderHeaderWrapper,
          onScroll: this.handleOnScroll,
          scrollEventThrottle: 100,
          onLayout: this.onLayoutList,
          onEndReached: this.onEndReached,
          onEndReachedThreshold: 0.1,
          ...this.props.listViewProps,
          nestedScrollEnabled: true,
          scrollEnabled: true,
          keyboardShouldPersistTaps: "handled",
          keyboardDismissMode: "on-drag",
          estimatedItemSize: 100,
          contentInsetAdjustmentBehavior: "scrollableAxes",
          scrollIndicatorInsets: { top: 0, left: 20, bottom: 0, right: 0 },
          onContentSizeChange: (w, h) => {
            if (typeof h === "number" && h > 0 && h !== this.listContentHeight) {
              this.listContentHeight = h;
              requestAnimationFrame(() => {
                this.setState({ isListScrollable: this.isListScrollable() });
              });
            }
          }
        }
      ),
      this.state.loadingHistory ? /* @__PURE__ */ React97.createElement(
        ActivityIndicator5,
        {
          size: "large",
          style: { flex: 1, width: getWindowWidth(), position: "absolute" }
        }
      ) : /* @__PURE__ */ React97.createElement(React97.Fragment, null)
    );
  }
  getBackgroundColor = () => {
    const theme = this.context;
    if (theme?.v3?.body?.background?.type === "color") {
      return theme?.v3?.body?.background?.color || "#FFFFFF";
    }
    return "#FFFFFF";
  };
};

// bot-sdk/chat/KoreChat.tsx
import NetInfo from "@react-native-community/netinfo";
init_Constant();
import KoreBotClient6, {
  RTM_EVENT as RTM_EVENT2,
  APP_STATE as APP_STATE2,
  ActiveThemeAPI,
  ApiService as ApiService3
} from "rn-kore-bot-socket-lib-v79";

// bot-sdk/utils/patchKoreBotClient.ts
init_esm_shims();
import { Platform as Platform20 } from "react-native";
import KoreBotClient4, {
  RTM_EVENT,
  APP_STATE,
  ApiService as ApiService2
} from "rn-kore-bot-socket-lib-v79";
function applyKoreBotClientPatches() {
  try {
    const clientInstance = KoreBotClient4.getInstance();
    const proto = Object.getPrototypeOf(clientInstance);
    if (!proto || proto.__hasJwtPatchV2) {
      return;
    }
    proto.__hasJwtPatchV2 = true;
    const ensureBotInfo = (client, config) => {
      const cfg = config || client?.botConfig;
      if (!cfg)
        return;
      const botName = cfg.botName || "";
      const botId = cfg.botId || "";
      const identity = cfg.identity || client.userInfo?.identity || "";
      const userName = cfg.userName || "";
      const userCustomData = cfg.customData || cfg.botCustomData || client.customData || {};
      const mergedCustomData = {
        ...typeof userCustomData === "object" && !Array.isArray(userCustomData) ? userCustomData : {},
        ...identity ? { identity } : {},
        ...userName ? { userName } : {}
      };
      if (!client.botCustomData) {
        client.botCustomData = /* @__PURE__ */ new Map();
      }
      if (client.botCustomData?.set) {
        for (const [key, value] of Object.entries(mergedCustomData)) {
          client.botCustomData.set(key, value);
        }
      }
      client.customData = mergedCustomData;
      client.botUrl = cfg.botUrl || client.botUrl || "";
      client.botInfo = {
        chatBot: botName,
        taskBotId: botId,
        botName,
        botId,
        name: botName,
        _id: botId,
        customData: mergedCustomData,
        channelClient: Platform20.OS
      };
      if (typeof client.initialize === "function") {
        client.initialize(client.botInfo, client.botCustomData);
      }
    };
    proto.initializeBotClient = function(config, isFirstTime) {
      if (!config) {
        throw new Error("BotConfigModel object cannot be null");
      }
      const botName = config.botName;
      const botId = config.botId;
      const hasDynamicToken = typeof config.getJwtToken === "function" || config.getJwtToken && typeof config.getJwtToken.then === "function";
      const hasStaticToken = typeof config.jwtToken === "string" && config.jwtToken.length > 0 || typeof config.getJwtToken === "string" && config.getJwtToken.length > 0;
      if (hasDynamicToken || hasStaticToken) {
        if (!botId || !config.botUrl || !botName) {
          throw new Error(
            "BotConfigModel requires botName, botId, and botUrl when jwtToken or getJwtToken is provided"
          );
        }
      } else {
        if (!botId || !config.clientId || !config.clientSecret || !config.botUrl || !config.identity || !config.value_aud) {
          throw new Error("BotConfigModel object has some values are missing");
        }
      }
      this.botConfig = config;
      ensureBotInfo(this, config);
      this.connectToBot(config, isFirstTime);
    };
    const originalCreateJwtToken = proto.createJwtToken;
    proto.createJwtToken = async function(config, isFirstTime = true) {
      if (!this.botConfig && config) {
        this.botConfig = config;
      }
      if (!this.botConfig)
        return;
      ensureBotInfo(this, config || this.botConfig);
      const hasDynamicResolver = typeof this.botConfig?.getJwtToken === "function";
      const hasDirectToken = typeof this.botConfig?.jwtToken === "string" && this.botConfig.jwtToken.length > 0;
      const hasPromiseToken = this.botConfig?.getJwtToken && typeof this.botConfig.getJwtToken.then === "function" || this.botConfig?.jwtToken && typeof this.botConfig.jwtToken.then === "function";
      const hasStringGetJwtToken = typeof this.botConfig?.getJwtToken === "string" && this.botConfig.getJwtToken.length > 0;
      if (hasDynamicResolver || hasDirectToken || hasPromiseToken || hasStringGetJwtToken) {
        try {
          if (hasDynamicResolver) {
            this.jwtToken = await this.botConfig.getJwtToken();
          } else if (hasPromiseToken) {
            this.jwtToken = await (this.botConfig.getJwtToken || this.botConfig.jwtToken);
          } else if (hasDirectToken) {
            this.jwtToken = this.botConfig.jwtToken;
          } else {
            this.jwtToken = this.botConfig.getJwtToken;
          }
          if (!this.jwtToken || typeof this.jwtToken !== "string") {
            throw new Error("Invalid JWT token returned: expected non-empty string");
          }
          if (!this.botConfig?.isWebHook) {
            await this.connectWithJwToken(this.jwtToken, !isFirstTime);
          } else {
            this.getWebhookMeta(this.botConfig, isFirstTime);
          }
          return;
        } catch (err) {
          this.emit(RTM_EVENT.ERROR, {
            message: "Failed to get JWT token: " + (err?.message || err),
            isBack: false
          });
          return;
        }
      }
      return originalCreateJwtToken.call(this, config, isFirstTime);
    };
    proto.connectWithJwToken = async function(jwtToken, isReconnectionAttempt) {
      if (this.isConnecting) {
        return false;
      }
      this.jwtToken = jwtToken;
      ensureBotInfo(this);
      const apiService = new ApiService2(this.botConfig?.botUrl + "", this);
      await apiService.getJwtGrant(
        jwtToken,
        isReconnectionAttempt,
        () => {
          this.emit(RTM_EVENT.CONNECTING);
        },
        async (response) => {
          this.userInfo = response.userInfo;
          this.authorization = response.authorization;
          this.emit(RTM_EVENT.ON_JWT_TOKEN_AUTHORIZED);
          if (this.appState === APP_STATE.ACTIVE) {
            await this.initSocketConnection(isReconnectionAttempt);
          }
        },
        (error) => {
          this.emit(RTM_EVENT.ERROR, {
            message: "JWT Grant Authorization Failed: " + (error?.message || error || "Please verify bot configuration and JWT token"),
            isBack: false
          });
        }
      );
      return true;
    };
    proto.setCustomData = function(customData) {
      if (!customData || typeof customData !== "object")
        return;
      const existing = this.botInfo?.customData || this.customData || {};
      const updated = { ...existing, ...customData };
      this.customData = updated;
      if (!this.botInfo) {
        this.botInfo = {};
      }
      this.botInfo.customData = updated;
      if (!this.botCustomData) {
        this.botCustomData = /* @__PURE__ */ new Map();
      }
      if (this.botCustomData?.set) {
        for (const [k, v] of Object.entries(updated)) {
          this.botCustomData.set(k, v);
        }
      }
    };
    proto.getCustomData = function() {
      return this.botInfo?.customData || this.customData || {};
    };
    const originalSend = proto.send;
    proto.send = function(message) {
      if (message) {
        const customData = this.botInfo?.customData || this.customData || this.botConfig?.customData;
        if (customData && typeof customData === "object") {
          if (this.botInfo) {
            this.botInfo.customData = {
              ...this.botInfo.customData || {},
              ...customData
            };
          }
          if (message.botInfo) {
            message.botInfo.customData = {
              ...message.botInfo.customData || {},
              ...customData
            };
          }
          if (message.message) {
            message.message.customData = {
              ...message.message.customData || {},
              ...customData
            };
          }
        }
        if (message.type !== "ping") {
          console.log("\u{1F4E4} [WebSocket Sent]:", JSON.stringify(message, null, 2));
        }
      }
      return originalSend.call(this, message);
    };
    const originalOnMessage = proto.onMessage;
    proto.onMessage = function(messageData, isJsonObj = false) {
      try {
        const parsed = isJsonObj ? messageData : JSON.parse(messageData);
        if (parsed?.type !== "pong") {
          console.log("\u{1F4E5} [WebSocket Received]:", JSON.stringify(parsed, null, 2));
        }
      } catch (e) {
      }
      return originalOnMessage.call(this, messageData, isJsonObj);
    };
    let cachedMessagesList = [];
    let isClientMinimized = false;
    const sessionResetListeners = /* @__PURE__ */ new Set();
    proto.setCachedMessages = function(messages) {
      cachedMessagesList = Array.isArray(messages) ? [...messages] : [];
    };
    proto.getCachedMessages = function() {
      return cachedMessagesList;
    };
    proto.clearCachedMessages = function() {
      cachedMessagesList = [];
    };
    proto.setMinimized = function(minimized) {
      isClientMinimized = !!minimized;
    };
    proto.isMinimized = function() {
      return isClientMinimized;
    };
    proto.onSessionReset = function(listener) {
      if (typeof listener === "function") {
        sessionResetListeners.add(listener);
      }
      return () => {
        sessionResetListeners.delete(listener);
      };
    };
    proto.clearMinimizeState = function() {
      cachedMessagesList = [];
      isClientMinimized = false;
    };
    proto.resetSession = function() {
      this.clearMinimizeState();
      try {
        sessionResetListeners.forEach((listener) => {
          try {
            listener();
          } catch (e) {
          }
        });
      } catch (e) {
      }
      try {
        if (typeof this.disconnect === "function") {
          this.disconnect();
        }
      } catch (e) {
      }
      this.jwtToken = void 0;
      this.userInfo = null;
      this.authorization = null;
      this.botConfig = void 0;
      this.customData = void 0;
      this.botCustomData = /* @__PURE__ */ new Map();
      this.botInfo = void 0;
    };
  } catch (e) {
  }
}
function resetSession() {
  try {
    applyKoreBotClientPatches();
    const client = KoreBotClient4.getInstance();
    if (typeof client?.resetSession === "function") {
      client.resetSession();
    } else if (typeof client?.disconnect === "function") {
      client.disconnect();
    }
  } catch (err) {
    console.warn("Error resetting KoreBot session:", err);
  }
}
applyKoreBotClientPatches();

// bot-sdk/chat/KoreChat.tsx
init_helpers();

// bot-sdk/templates/QuickReplies.tsx
init_esm_shims();
import * as React98 from "react";
import {
  Image as Image20,
  ScrollView as ScrollView2,
  StyleSheet as StyleSheet75,
  Text as Text61,
  TouchableOpacity as TouchableOpacity46,
  View as View82
} from "react-native";
init_helpers();
var QuickReplies = class extends BaseView_default {
  constructor(props) {
    super(props);
    this.state = {
      isClickedItem: false
    };
  }
  componentDidUpdate(prevProps, _prevState, _snapshot) {
    if (this.props?.quick_replies !== prevProps?.quick_replies) {
      this.setState({
        isClickedItem: false
      });
    }
  }
  renderQuickRepliesView = () => {
    if (!this.props?.quick_replies) {
      return /* @__PURE__ */ React98.createElement(React98.Fragment, null);
    }
    const btheme = getBubbleTheme(this.props?.theme);
    const views = this.props?.quick_replies.map((item, index) => {
      return /* @__PURE__ */ React98.createElement(
        TouchableOpacity46,
        {
          key: index + "",
          onPress: () => {
            this.setState({
              isClickedItem: true
            });
            this.props?.itemClick?.(item);
          }
        },
        /* @__PURE__ */ React98.createElement(
          View82,
          {
            style: this.props.quick_container_style ? this.props.quick_container_style : [
              styles77.quick_container,
              {
                borderColor: btheme?.BUBBLE_LEFT_BG_COLOR || "#3F51B5",
                backgroundColor: btheme?.BUBBLE_LEFT_BG_COLOR || "#3F51B5",
                borderWidth: 1
              }
            ]
          },
          item?.image_url && /* @__PURE__ */ React98.createElement(View82, { style: styles77.image_bg }, /* @__PURE__ */ React98.createElement(
            Image20,
            {
              source: { uri: item?.image_url },
              style: [
                this.props.quick_image_style ? this.props.quick_image_style : styles77.image,
                {
                  borderRadius: normalize(30)
                }
              ]
            }
          )),
          /* @__PURE__ */ React98.createElement(
            Text61,
            {
              style: this.props.quck_text_style ? this.props.quck_text_style : [
                {
                  padding: 5
                },
                {
                  color: btheme?.BUBBLE_RIGHT_BG_COLOR,
                  fontFamily: this.props?.theme?.v3?.body?.font?.family || "Inter"
                },
                botStyles[this.props?.theme?.v3?.body?.font?.size || "medium"].size
              ]
            },
            item?.title?.value || item?.title
          )
        )
      );
    });
    return views && views.length > 0 ? /* @__PURE__ */ React98.createElement(
      ScrollView2,
      {
        pointerEvents: this.state.isClickedItem ? "none" : "auto",
        contentContainerStyle: {
          justifyContent: "flex-start",
          alignItems: "flex-start"
        },
        style: {
          backgroundColor: this.props?.theme?.v3?.body?.background?.color || "#FFFFFF"
        },
        showsVerticalScrollIndicator: true,
        showsHorizontalScrollIndicator: true,
        keyboardShouldPersistTaps: "handled",
        horizontal: !this.props.isVertical
      },
      /* @__PURE__ */ React98.createElement(
        View82,
        {
          style: styles77.quick_main_container
        },
        /* @__PURE__ */ React98.createElement(
          View82,
          {
            style: {
              height: 1,
              backgroundColor: btheme?.BUBBLE_LEFT_BG_COLOR || "#CCCCCC",
              marginVertical: 2,
              flexGrow: 1,
              minWidth: "100%"
            }
          }
        ),
        views
      )
    ) : /* @__PURE__ */ React98.createElement(React98.Fragment, null);
  };
  render() {
    return this.renderQuickRepliesView();
  }
};
var styles77 = StyleSheet75.create({
  image_bg: {
    justifyContent: "center",
    alignItems: "center"
  },
  image: {
    height: normalize(30),
    width: normalize(30),
    resizeMode: "stretch",
    margin: 0
  },
  quick_container: {
    justifyContent: "flex-start",
    flexDirection: "row",
    padding: 8,
    borderRadius: 5,
    marginTop: 5,
    marginBottom: 5,
    marginStart: 15,
    // borderWidth:0.5,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 0.5
    },
    shadowRadius: 1,
    shadowOpacity: 0.1,
    //background: #0D6EFD;
    borderColor: "#BDC1C6",
    //'#F8F9FA',
    borderWidth: 1,
    backgroundColor: "white",
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR
    //background: #0D6EFD;
  },
  quick_main_container: {
    marginStart: 5,
    marginEnd: 5,
    alignItems: "flex-start",
    elevation: 2,
    flexDirection: "row",
    //flexWrap: 'wrap',
    // flexDirection: 'row-reverse',
    flexWrap: "wrap",
    alignSelf: "flex-start",
    justifyContent: "flex-start",
    marginBottom: 5,
    backgroundColor: "transparent"
    //backgroundColor:'yellow',
  }
});

// bot-sdk/chat/KoreChat.tsx
init_Color();

// bot-sdk/chat/components/BotTypingIndicator.tsx
init_esm_shims();
import * as React99 from "react";
import { Component as Component32 } from "react";
import { Animated as Animated11, Easing as Easing4, StyleSheet as StyleSheet76, Text as Text62, View as View83 } from "react-native";
init_helpers();
var TypingIndicator = class extends Component32 {
  static contextType = ThemeContext;
  typingTimer = null;
  animatedColor = new Animated11.Value(0);
  animationLoop = null;
  _isMounted = false;
  constructor(props) {
    super(props);
    this.state = {
      indicatorText: "Please wait"
    };
  }
  componentDidMount() {
    this._isMounted = true;
    if (this.props.isTypingIndicator) {
      this.startTypingFlow();
    }
  }
  componentDidUpdate(prevProps) {
    if (this.props.isTypingIndicator !== prevProps.isTypingIndicator) {
      if (this.props.isTypingIndicator) {
        this.startTypingFlow();
      } else {
        this.stopTypingFlow();
      }
    }
  }
  componentWillUnmount() {
    this._isMounted = false;
    this.clearTimer();
    this.stopAnimation();
  }
  startTypingFlow = () => {
    this.clearTimer();
    if (this._isMounted) {
      this.setState({ indicatorText: "Please wait" });
    }
    this.startAnimation();
  };
  stopTypingFlow = () => {
    this.clearTimer();
    this.stopAnimation();
    if (this._isMounted) {
      this.setState({ indicatorText: "Please wait" });
    }
  };
  clearTimer = () => {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = null;
    }
  };
  startAnimation = () => {
    if (this.animationLoop) {
      this.animationLoop.stop();
    }
    this.animatedColor.setValue(0);
    this.animationLoop = Animated11.loop(
      Animated11.timing(this.animatedColor, {
        toValue: 1,
        duration: 1200,
        easing: Easing4.linear,
        useNativeDriver: false
      })
    );
    this.animationLoop.start();
  };
  stopAnimation = () => {
    if (this.animationLoop) {
      this.animationLoop.stop();
      this.animationLoop = null;
    }
    this.animatedColor.setValue(0);
  };
  render() {
    if (!this.props.isTypingIndicator) {
      return null;
    }
    const theme = this.context;
    const botMsgColor = theme?.v3?.body?.bot_message?.color || theme?.body?.bot_message?.color || "#282828";
    const fontFamily = theme?.v3?.body?.font?.family || theme?.body?.font?.family;
    const dot1Color = this.animatedColor.interpolate({
      inputRange: [0, 1 / 3, 2 / 3, 1],
      outputRange: ["#DBE7F2", "#C3DAEB", "#B3D1EB", "#DBE7F2"]
    });
    const dot2Color = this.animatedColor.interpolate({
      inputRange: [0, 1 / 3, 2 / 3, 1],
      outputRange: ["#C3DAEB", "#B3D1EB", "#DBE7F2", "#C3DAEB"]
    });
    const dot3Color = this.animatedColor.interpolate({
      inputRange: [0, 1 / 3, 2 / 3, 1],
      outputRange: ["#B3D1EB", "#DBE7F2", "#C3DAEB", "#B3D1EB"]
    });
    return /* @__PURE__ */ React99.createElement(View83, { style: styles78.container }, /* @__PURE__ */ React99.createElement(View83, { style: [styles78.box, styles78.box1] }, /* @__PURE__ */ React99.createElement(View83, { style: styles78.row }, /* @__PURE__ */ React99.createElement(
      Text62,
      {
        style: [
          styles78.text,
          {
            color: botMsgColor,
            ...fontFamily ? { fontFamily } : {}
          }
        ]
      },
      this.state.indicatorText
    ), /* @__PURE__ */ React99.createElement(View83, { style: styles78.dotsContainer }, /* @__PURE__ */ React99.createElement(
      Animated11.View,
      {
        style: [
          styles78.dot,
          styles78.dotSpacing,
          { backgroundColor: dot1Color }
        ]
      }
    ), /* @__PURE__ */ React99.createElement(
      Animated11.View,
      {
        style: [
          styles78.dot,
          styles78.dotSpacing,
          { backgroundColor: dot2Color }
        ]
      }
    ), /* @__PURE__ */ React99.createElement(
      Animated11.View,
      {
        style: [
          styles78.dot,
          { backgroundColor: dot3Color }
        ]
      }
    )))));
  }
};
var styles78 = StyleSheet76.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    position: "relative"
  },
  box: {
    position: "absolute"
  },
  box1: {
    top: -normalize(18),
    left: normalize(16),
    zIndex: 1
  },
  row: {
    flexDirection: "row",
    alignItems: "center"
  },
  text: {
    fontSize: 11,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 19.5,
    marginRight: 10
  },
  dotsContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5
  },
  dotSpacing: {
    marginRight: 6
  }
});

// bot-sdk/chat/components/header/ChatHeader.tsx
init_esm_shims();
init_Constant();
import * as React103 from "react";
import { View as View87, Keyboard as Keyboard8 } from "react-native";

// bot-sdk/chat/components/header/CompactHeader.tsx
init_esm_shims();
init_helpers();
import * as React101 from "react";
import { StyleSheet as StyleSheet78, Text as Text64, View as View85 } from "react-native";

// bot-sdk/chat/components/header/BaseHeader.tsx
init_esm_shims();
init_helpers();
import React100 from "react";
import { Image as Image21, StyleSheet as StyleSheet77, Text as Text63, TouchableOpacity as TouchableOpacity47, View as View84 } from "react-native";
init_Constant();
init_Color();
import KoraBotClient2 from "rn-kore-bot-socket-lib-v79";
var BaseHeader = class extends React100.Component {
  static contextType = ThemeContext;
  renderBackIcon(_styleProps, _stylePropsMain, _colorIcon) {
    return null;
  }
  getIconName = (theme) => {
    let iconName = "IcIcon_1";
    const headerIcon = theme?.v3?.header?.icon || void 0;
    switch (headerIcon?.icon_url) {
      case "icon-1":
        iconName = "IcIcon_1";
        break;
      case "icon-2":
        iconName = "IcIcon_2";
        break;
      case "icon-3":
        iconName = "IcIcon_3";
        break;
      case "icon-4":
        iconName = "IcIcon_4";
        break;
      default:
        iconName = "AvatarBot";
    }
    return iconName;
  };
  getBotTitleName(name) {
    if (this.props.isReconnecting) {
      return "Reconnecting ...";
    }
    let botName = KoraBotClient2.getInstance().getBotName();
    return name || botName || "No Title";
  }
  renderHeaderIcon = (theme, customProps) => {
    if (!theme?.v3?.header?.icon?.show) {
      return /* @__PURE__ */ React100.createElement(React100.Fragment, null);
    }
    let type = theme?.v3?.header?.icon?.type;
    if (!type || type?.trim?.()?.length === 0) {
      return /* @__PURE__ */ React100.createElement(React100.Fragment, null);
    }
    if (type === "custom" && theme?.v3?.header?.icon?.icon_url) {
      return /* @__PURE__ */ React100.createElement(View84, { style: styles79.header_icon_main }, /* @__PURE__ */ React100.createElement(
        Image21,
        {
          style: styles79.header_icon_main,
          testID: "image-custom",
          source: {
            uri: theme?.v3?.header?.icon?.icon_url
          },
          height: normalize(30),
          width: normalize(30)
        }
      ));
    }
    return /* @__PURE__ */ React100.createElement(
      View84,
      {
        style: [
          styles79.header_icon_main,
          customProps,
          {
            backgroundColor: theme?.v3?.body?.user_message?.bg_color ? theme?.v3?.body?.user_message?.bg_color : Color_default.header_blue
          }
        ]
      },
      this.renderIcon(
        void 0,
        this.getIconName(theme),
        14,
        14,
        customProps ? customProps : { marginStart: 0 },
        theme?.v3?.body?.user_message?.color ? theme?.v3?.body?.user_message?.color : Color_default.white
      )
    );
  };
  renderIcon = (id = void 0, iconName, width8 = 14, height = 14, styleProps, iconColor) => {
    if (!iconName) {
      return /* @__PURE__ */ React100.createElement(React100.Fragment, null);
    }
    const Wrapper = id ? TouchableOpacity47 : View84;
    return /* @__PURE__ */ React100.createElement(
      Wrapper,
      {
        style: [styles79.icon_container, {}, styleProps, {}],
        onPress: () => this.onHeaderIconPress(id)
      },
      /* @__PURE__ */ React100.createElement(
        SvgIcon,
        {
          name: iconName,
          width: width8,
          height,
          color: iconColor ? iconColor : "#1F2A44"
        }
      )
    );
  };
  onHeaderIconPress = (id) => {
    if (this.props.onHeaderActionsClick) {
      this.props.onHeaderActionsClick?.(id);
    }
  };
  onDropdownMenuView = (theme, iconColor) => {
    let buttons = theme?.v3?.header?.buttons;
    return /* @__PURE__ */ React100.createElement(View84, { style: styles79.dropdown_main }, /* @__PURE__ */ React100.createElement(
      LazyPopover_default,
      {
        mode: "rn-modal",
        placement: "bottom",
        isVisible: this.state?.showPopover || false,
        onRequestClose: () => {
          this.setState({
            showPopover: false
          });
        },
        from: /* @__PURE__ */ React100.createElement(
          TouchableOpacity47,
          {
            style: [styles79.pop_main, styles79.header_right_button],
            onPress: () => {
              this.setState({
                showPopover: true
              });
            }
          },
          /* @__PURE__ */ React100.createElement(
            SvgIcon,
            {
              name: "ThreeDots",
              width: 20,
              height: 20,
              color: iconColor ? iconColor : theme?.v3?.header?.sub_title?.color + "A6" || "#000000"
            }
          )
        )
      },
      /* @__PURE__ */ React100.createElement(View84, { style: styles79.pop_sub }, buttons?.help?.show && this.renderMenuItem(HeaderIconsId.HELP, "Help", "HeaderHelp"), buttons?.live_agent?.show && this.renderMenuItem(
        HeaderIconsId.LIVE_AGENT,
        "Live Agent",
        "HeaderTalk"
      ), buttons?.minimise?.show && this.renderMenuItem(
        HeaderIconsId.MINIMISE,
        "Minimise",
        "HeaderMenu"
      ), buttons?.expand?.show && this.renderMenuItem(HeaderIconsId.EXPAND, "Expand", "HeaderHelp"), buttons?.close?.show && this.renderMenuItem(HeaderIconsId.CLOSE, "Close", "HeaderClose"))
    ));
  };
  renderMenuItem = (id, title, iconId = "HeaderHelp") => {
    return /* @__PURE__ */ React100.createElement(
      TouchableOpacity47,
      {
        onPress: () => {
          this.setState({
            showPopover: false
          });
          this.onHeaderIconPress(id);
        },
        style: styles79.popover_main_2
      },
      /* @__PURE__ */ React100.createElement(View84, { style: styles79.popover_item_main }, this.renderIcon(void 0, iconId, 17, 17, {
        marginStart: 0
      }), /* @__PURE__ */ React100.createElement(View84, { style: styles79.popover_item_text_main }, /* @__PURE__ */ React100.createElement(
        Text63,
        {
          style: {
            fontSize: normalize(13),
            paddingEnd: 10,
            fontFamily: this.props.fontFamily || this.context?.v3?.body?.font?.family || "DM Sans"
          }
        },
        title
      )))
    );
  };
  renderRightSideIcons(theme, styleProps, stylePropsMain, iconColor) {
    let buttons = theme?.v3?.header?.buttons;
    if (this.isMoreButtons(theme)) {
      buttons = {
        threeDots: {
          show: true,
          icon: "string"
        }
      };
      stylePropsMain = {};
    }
    return /* @__PURE__ */ React100.createElement(
      View84,
      {
        style: [
          {
            flexDirection: "row",
            alignItems: "center",
            gap: 0,
            marginRight: -12
          },
          stylePropsMain
        ]
      },
      this.renderIcon(
        HeaderIconsId.MINIMISE,
        "HeaderMenu",
        20,
        20,
        [styleProps, styles79.header_right_button],
        iconColor
      ),
      buttons?.help?.show !== false && this.renderIcon(
        HeaderIconsId.HELP,
        "HeaderHelp",
        20,
        20,
        [styleProps, styles79.header_right_button],
        iconColor
      ),
      buttons?.live_agent?.show && this.renderIcon(
        HeaderIconsId.LIVE_AGENT,
        "HeaderTalk",
        20,
        20,
        [styleProps, styles79.header_right_button],
        iconColor
      ),
      buttons?.close?.show !== false && this.renderIcon(
        HeaderIconsId.CLOSE,
        "HeaderClose",
        20,
        20,
        [styleProps, styles79.header_right_button],
        iconColor
      ),
      buttons?.threeDots?.show && this.onDropdownMenuView(theme, iconColor)
    );
  }
  isMoreButtons(theme) {
    let count = 0;
    if (theme?.v3?.header?.buttons?.close?.show) {
      count++;
    }
    if (theme?.v3?.header?.buttons?.help?.show) {
      count++;
    }
    if (theme?.v3?.header?.buttons?.live_agent?.show) {
      count++;
    }
    if (theme?.v3?.header?.buttons?.expand?.show) {
      count++;
    }
    if (theme?.v3?.header?.buttons?.minimise?.show !== false) {
      count++;
    }
    return SHOW_BUTTONS_LIMIT < count;
  }
};
var styles79 = StyleSheet77.create({
  header_icon_main: {
    backgroundColor: Color_default.header_blue,
    width: normalize(30),
    height: normalize(30),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: normalize(30)
    //marginEnd: 5,
    //marginStart: 5,
  },
  pop_sub: {
    marginTop: 5,
    flexDirection: "column",
    minWidth: normalize(80)
  },
  pop_main: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    fontSize: 20,
    zIndex: 1
  },
  dropdown_main: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40
  },
  header_right_button: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    fontSize: 20
  },
  popover_item_text_main: {
    alignItems: "center",
    justifyContent: "center",
    //backgroundColor: 'yellow',
    // flex: 1,
    height: normalize(30)
  },
  popover_main_2: {
    height: normalize(30),
    alignItems: "flex-start",
    justifyContent: "flex-start",
    marginBottom: 5
    //backgroundColor: 'red',
  },
  popover_item_main: {
    flexDirection: "row",
    //backgroundColor: 'red',
    alignItems: "flex-start"
  },
  popover_main: {
    padding: 10
    // paddingLeft: 15,
    // paddingTop: 10,
    // paddingBottom: 10,
    // marginRight: -5,
    //backgroundColor: 'yellow',
  },
  opt_title_con: { padding: 10, marginBottom: 10 },
  back_icon_container: {
    justifyContent: "center",
    alignItems: "center",
    width: normalize(40)
  },
  icon_container: {
    justifyContent: "center",
    alignItems: "center"
  }
});

// bot-sdk/chat/components/header/CompactHeader.tsx
var CompactHeader = class extends BaseHeader {
  constructor(props) {
    super(props);
  }
  render() {
    const theme = this.props.theme || this.context;
    const headerColor = theme?.v3?.header?.bg_color || "#FFFFFF";
    const fontFamily = this.props.fontFamily || theme?.v3?.body?.font?.family || this.props.theme?.v3?.body?.font?.family || "DM Sans";
    const titleName = theme?.v3?.header?.title?.name;
    const subTitleName = theme?.v3?.header?.sub_title?.name;
    let topText = "DIGITAL CHAT";
    let bottomText = "Digital Advocate";
    if (subTitleName?.toLowerCase().includes("chat")) {
      topText = subTitleName;
      bottomText = this.getBotTitleName(titleName) || "Digital Advocate";
    } else if (titleName?.toLowerCase().includes("chat")) {
      topText = titleName;
      bottomText = this.getBotTitleName(subTitleName) || "Digital Advocate";
    } else if (subTitleName && titleName) {
      topText = subTitleName;
      bottomText = this.getBotTitleName(titleName);
    } else {
      topText = subTitleName || "DIGITAL CHAT";
      bottomText = this.getBotTitleName(titleName) || "Digital Advocate";
    }
    if (bottomText.toUpperCase() === "DIGITAL ADVOCATE") {
      bottomText = "Digital Advocate";
    }
    topText = topText.toUpperCase();
    const paddingLeft = this.props.headerPaddingLeft !== void 0 ? this.props.headerPaddingLeft : this.props.headerPaddingHorizontal !== void 0 ? this.props.headerPaddingHorizontal : 16;
    const paddingRight = this.props.headerPaddingRight !== void 0 ? this.props.headerPaddingRight : this.props.headerPaddingHorizontal !== void 0 ? this.props.headerPaddingHorizontal : 16;
    const paddingTop = 12;
    const paddingBottom = 10;
    return /* @__PURE__ */ React101.createElement(
      View85,
      {
        style: [
          styles80.main,
          {
            backgroundColor: headerColor,
            borderBottomColor: headerColor,
            paddingTop,
            paddingRight,
            paddingBottom,
            paddingLeft
          },
          this.props.headerStyle
        ]
      },
      /* @__PURE__ */ React101.createElement(View85, { style: styles80.sub_con }, this.renderBackIcon(
        {},
        {},
        theme?.v3?.header?.icons_color || invertColor(headerColor, true)
      ), /* @__PURE__ */ React101.createElement(View85, { style: styles80.sub_con1 }, theme?.v3?.header?.icon?.show && /* @__PURE__ */ React101.createElement(View85, { style: styles80.back_icon_container }, this.renderHeaderIcon(theme)), /* @__PURE__ */ React101.createElement(View85, { style: styles80.title_main }, /* @__PURE__ */ React101.createElement(View85, { style: styles80.title_sub_con }, /* @__PURE__ */ React101.createElement(
        Text64,
        {
          numberOfLines: 1,
          style: [
            styles80.title_text,
            {
              color: theme?.v3?.header?.sub_title?.color || "#6B7280",
              fontFamily
            }
          ]
        },
        topText
      )), /* @__PURE__ */ React101.createElement(View85, { style: styles80.title_sub_con1 }, /* @__PURE__ */ React101.createElement(
        Text64,
        {
          numberOfLines: 1,
          style: [
            styles80.title_sub_text,
            {
              color: theme?.v3?.header?.title?.color || "#111827",
              fontFamily
            }
          ]
        },
        bottomText
      )))), /* @__PURE__ */ React101.createElement(View85, { style: styles80.right_icon_container }, this.renderRightSideIcons(
        theme,
        {},
        {},
        theme?.v3?.header?.icons_color || invertColor(headerColor, true)
      )))
    );
  }
};
var styles80 = StyleSheet78.create({
  sub_con1: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginStart: 0
  },
  title_sub_text: {
    fontWeight: "700",
    fontSize: 15,
    fontStyle: "normal",
    lineHeight: 22.5,
    color: "#111827"
  },
  title_sub_con1: {
    justifyContent: "center"
  },
  title_text: {
    fontWeight: "500",
    fontSize: 10,
    fontStyle: "normal",
    lineHeight: 15,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: "#6B7280"
  },
  title_sub_con: {
    justifyContent: "center"
  },
  title_main: {
    flexDirection: "column",
    justifyContent: "center"
  },
  sub_con: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%"
  },
  main: {
    width: "100%",
    alignSelf: "stretch",
    flexDirection: "column",
    alignItems: "flex-start",
    paddingTop: 12,
    paddingRight: 16,
    paddingBottom: 10,
    paddingLeft: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#D8E8F0",
    borderStyle: "solid",
    backgroundColor: "#FFFFFF"
  },
  back_icon_container: {
    width: normalize(33),
    alignItems: "center",
    justifyContent: "center",
    marginEnd: 8
  },
  right_icon_container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  line: {
    display: "none"
  }
});

// bot-sdk/chat/components/header/MediumHeader.tsx
init_esm_shims();
init_helpers();
import * as React102 from "react";
import { StyleSheet as StyleSheet79, Text as Text65, View as View86 } from "react-native";
var MediumHeader = class extends BaseHeader {
  constructor(props) {
    super(props);
    this.state = {
      showPopover: false
    };
  }
  render() {
    const theme = this.props.theme || this.context;
    const headerColor = theme?.v3?.header?.bg_color || "#FFFFFF";
    const fontFamily = this.props.fontFamily || theme?.v3?.body?.font?.family || this.props.theme?.v3?.body?.font?.family || "DM Sans";
    const titleName = theme?.v3?.header?.title?.name;
    const subTitleName = theme?.v3?.header?.sub_title?.name;
    let topText = "DIGITAL CHAT";
    let bottomText = "Digital Advocate";
    if (subTitleName?.toLowerCase().includes("chat")) {
      topText = subTitleName;
      bottomText = this.getBotTitleName(titleName) || "Digital Advocate";
    } else if (titleName?.toLowerCase().includes("chat")) {
      topText = titleName;
      bottomText = this.getBotTitleName(subTitleName) || "Digital Advocate";
    } else if (subTitleName && titleName) {
      topText = subTitleName;
      bottomText = this.getBotTitleName(titleName);
    } else {
      topText = subTitleName || "DIGITAL CHAT";
      bottomText = this.getBotTitleName(titleName) || "Digital Advocate";
    }
    if (bottomText.toUpperCase() === "DIGITAL ADVOCATE") {
      bottomText = "Digital Advocate";
    }
    topText = topText.toUpperCase();
    const paddingLeft = this.props.headerPaddingLeft !== void 0 ? this.props.headerPaddingLeft : this.props.headerPaddingHorizontal !== void 0 ? this.props.headerPaddingHorizontal : 16;
    const paddingRight = this.props.headerPaddingRight !== void 0 ? this.props.headerPaddingRight : this.props.headerPaddingHorizontal !== void 0 ? this.props.headerPaddingHorizontal : 16;
    const paddingTop = 12;
    const paddingBottom = 10;
    return /* @__PURE__ */ React102.createElement(
      View86,
      {
        style: [
          styles81.main,
          {
            backgroundColor: headerColor,
            borderBottomColor: headerColor,
            paddingTop,
            paddingRight,
            paddingBottom,
            paddingLeft
          },
          this.props.headerStyle
        ]
      },
      /* @__PURE__ */ React102.createElement(View86, { style: styles81.sub_con }, this.renderBackIcon(
        {},
        {},
        theme?.v3?.header?.icons_color || invertColor(headerColor, true)
      ), /* @__PURE__ */ React102.createElement(View86, { style: styles81.sub_con1 }, theme?.v3?.header?.icon?.show && /* @__PURE__ */ React102.createElement(View86, { style: styles81.back_icon_container }, this.renderHeaderIcon(theme, {
        marginStart: 0
      })), /* @__PURE__ */ React102.createElement(View86, { style: styles81.title_main }, /* @__PURE__ */ React102.createElement(View86, { style: styles81.title_sub_con }, /* @__PURE__ */ React102.createElement(
        Text65,
        {
          numberOfLines: 1,
          style: [
            styles81.title_text,
            {
              color: theme?.v3?.header?.sub_title?.color || "#6B7280",
              fontFamily
            }
          ]
        },
        topText
      )), /* @__PURE__ */ React102.createElement(View86, { style: styles81.title_sub_con1 }, /* @__PURE__ */ React102.createElement(
        Text65,
        {
          numberOfLines: 1,
          style: [
            styles81.title_sub_text,
            {
              color: theme?.v3?.header?.title?.color || "#111827",
              fontFamily
            }
          ]
        },
        bottomText
      )))), /* @__PURE__ */ React102.createElement(View86, { style: styles81.right_icon_container }, this.renderRightSideIcons(
        theme,
        {},
        {},
        theme?.v3?.header?.icons_color || invertColor(headerColor, true)
      )))
    );
  }
};
var styles81 = StyleSheet79.create({
  itemProps: {
    marginEnd: 0
  },
  render_icon: {
    paddingHorizontal: 0,
    justifyContent: "center",
    alignItems: "center"
  },
  back_icon: {
    justifyContent: "center",
    alignItems: "center"
  },
  sub_con1: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginStart: 0
  },
  title_sub_con1: {
    justifyContent: "center"
  },
  title_sub_text: {
    fontWeight: "700",
    fontSize: 15,
    fontStyle: "normal",
    lineHeight: 22.5,
    color: "#111827"
  },
  title_text: {
    fontWeight: "500",
    fontSize: 10,
    fontStyle: "normal",
    lineHeight: 15,
    letterSpacing: 0.5,
    textTransform: "uppercase",
    color: "#6B7280"
  },
  title_sub_con: {
    justifyContent: "center"
  },
  title_main: {
    flexDirection: "column",
    justifyContent: "center"
  },
  sub_con: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%"
  },
  main: {
    width: "100%",
    alignSelf: "stretch",
    flexDirection: "column",
    alignItems: "flex-start",
    paddingTop: 12,
    paddingRight: 16,
    paddingBottom: 10,
    paddingLeft: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#D8E8F0",
    borderStyle: "solid",
    backgroundColor: "#FFFFFF"
  },
  back_icon_container: {
    width: normalize(33),
    alignItems: "center",
    justifyContent: "center",
    marginEnd: 8
  },
  right_icon_container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  line: {
    display: "none"
  }
});

// bot-sdk/chat/components/header/ChatHeader.tsx
init_PlatformCheck();
var ChatHeader = class extends React103.Component {
  static contextType = ThemeContext;
  componentDidMount() {
    this.updateStatusBarColor();
  }
  componentDidUpdate() {
    this.updateStatusBarColor();
  }
  updateStatusBarColor = () => {
    try {
      const theme = this.context;
      if (this.props?.statusBarColor && isIOS) {
        this.props?.statusBarColor(theme?.v3?.header?.bg_color || "#EAECF0");
      }
    } catch (error) {
    }
  };
  renderHeaderView = () => {
    const theme = this.context;
    const type = theme?.v3?.header?.size;
    const fontFamily = this.props.fontFamily || theme?.v3?.body?.font?.family;
    switch (type) {
      case ChatHeaderType.REGULAR:
        return /* @__PURE__ */ React103.createElement(
          MediumHeader,
          {
            ...this.props,
            theme,
            fontFamily
          }
        );
      case ChatHeaderType.LARGE:
        return /* @__PURE__ */ React103.createElement(
          CompactHeader,
          {
            ...this.props,
            theme,
            fontFamily
          }
        );
      case ChatHeaderType.COMPACT:
        return /* @__PURE__ */ React103.createElement(
          CompactHeader,
          {
            ...this.props,
            theme,
            fontFamily
          }
        );
      default:
        return /* @__PURE__ */ React103.createElement(
          CompactHeader,
          {
            ...this.props,
            theme,
            fontFamily
          }
        );
    }
  };
  render() {
    return /* @__PURE__ */ React103.createElement(View87, { onTouchStart: () => Keyboard8.dismiss() }, this.renderHeaderView());
  }
};

// bot-sdk/chat/KoreChat.tsx
init_PlatformCheck();
init_PermissionsUtils();

// bot-sdk/FileUploader/FileUploadQueue.tsx
init_esm_shims();

// bot-sdk/FileUploader/FileUploadOnprem.js
init_esm_shims();

// bot-sdk/lib/services/api-constants.js
init_esm_shims();
var API_CONST = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE",
  PATCH: "PATCH"
};
var api_constants_default = API_CONST;

// bot-sdk/FileUploader/MultipartData.js
init_esm_shims();
var MultipartData = class {
  constructor(props) {
    this.boundary = "--------MultipartData" + Math.random();
    this.fields = [];
  }
  append(key, value) {
    this.fields.push([key, value]);
  }
  toString() {
    var boundary = this.boundary;
    var body = "";
    this.fields.forEach((field) => {
      body += "--" + boundary + "\r\n";
      if (field[1]?.data) {
        var file = field[1];
        if (file.fileName) {
          body += 'Content-Disposition: form-data; name="' + field[0] + '"; filename="' + file.fileName + '"';
        } else {
          body += 'Content-Disposition: form-data; name="' + field[0] + '"';
        }
        body += "\r\n";
        if (file.type) {
          body += "Content-Type: UTF-8; charset=ISO-8859-1\r\n";
        }
        body += "Content-Transfer-Encoding: base64\r\n";
        body += "\r\n" + file.data + "\r\n";
      } else {
        body += 'Content-Disposition: form-data; name="' + field[0] + '";\r\n\r\n';
        body += field[1] + "\r\n";
      }
    });
    body += "--" + boundary + "--";
    return body;
  }
};
var MultipartData_default = MultipartData;

// bot-sdk/FileUploader/FileUploadOnprem.js
import axios from "axios";
import KoreBotClient5 from "rn-kore-bot-socket-lib-v79";
import { getUserAgent } from "react-native-user-agent";
var FileUploadOnprem = class {
  isStopLoading = false;
  file = null;
  fileContext = null;
  userId = null;
  accessToken = null;
  onProgress = null;
  onSuccess = null;
  currentChunk = 0;
  fileInfo = {};
  uploadedChunks = null;
  successChunks = 0;
  baseUrl = null;
  constructor(file, userId, fileContext, accessToken) {
    this.CHUNK_SIZE = parseInt(512 * 1024, 10);
    this.file = file;
    this.fileContext = fileContext;
    this.userId = userId;
    this.accessToken = accessToken;
    this.onProgress = null;
    this.onSuccess = null;
    this.currentChunk = 0;
    this.fileInfo = {};
    this.uploadedChunks = null;
    this.successChunks = 0;
    this.isStopLoading = false;
    this.baseUrl = KoreBotClient5.getInstance().getBotUrl();
    this.fileDataCache = null;
    this.cacheFilePath = null;
  }
  start = (onProgress = (arg) => {
  }, onSuccess = (arg) => {
  }, onError = (arg) => {
  }) => {
    this.onProgress = onProgress;
    this.onSuccess = onSuccess;
    this.onError = onError;
    this._processFile();
  };
  onError = (msg) => {
    console.log(msg);
  };
  stopLoading = () => {
    this.isStopLoading = true;
    this.clearFileCache();
  };
  clearFileCache = () => {
    this.fileDataCache = null;
    this.cacheFilePath = null;
  };
  validateAndNormalizeExtension = (extension, mimeType) => {
    const allowedExtensions = [
      // Images
      "jpg",
      "jpeg",
      "png",
      "gif",
      "bmp",
      "webp",
      "svg",
      "tiff",
      "ico",
      // Documents
      "pdf",
      "doc",
      "docx",
      "xls",
      "xlsx",
      "ppt",
      "pptx",
      "txt",
      "rtf",
      "csv",
      // Archives
      "zip",
      "rar",
      "7z",
      "tar",
      "gz",
      // Audio
      "mp3",
      "wav",
      "aac",
      "m4a",
      "ogg",
      "flac",
      // Video
      "mp4",
      "avi",
      "mov",
      "wmv",
      "flv",
      "webm",
      "mkv",
      // Other
      "json",
      "xml",
      "html",
      "css",
      "js"
    ];
    const mimeToExtension = {
      "image/jpeg": "jpg",
      "image/jpg": "jpg",
      "image/png": "png",
      "image/gif": "gif",
      "image/bmp": "bmp",
      "image/webp": "webp",
      "image/svg+xml": "svg",
      "image/tiff": "tiff",
      "application/pdf": "pdf",
      "application/msword": "doc",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
      "application/vnd.ms-excel": "xls",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
      "text/plain": "txt",
      "text/csv": "csv",
      "application/json": "json",
      "text/html": "html",
      "video/mp4": "mp4",
      "video/quicktime": "mov",
      "audio/mpeg": "mp3",
      "audio/wav": "wav"
    };
    let cleanExtension = extension ? extension.trim().replace(/[^a-z0-9]/g, "") : "";
    if (cleanExtension && allowedExtensions.includes(cleanExtension)) {
      return cleanExtension;
    }
    if (mimeType && mimeToExtension[mimeType]) {
      console.log(`Using extension '${mimeToExtension[mimeType]}' derived from MIME type '${mimeType}'`);
      return mimeToExtension[mimeType];
    }
    if (mimeType && mimeType.startsWith("image/")) {
      console.log("Defaulting to jpg for unknown image type");
      return "jpg";
    }
    if (cleanExtension) {
      if (cleanExtension === "jpeg")
        return "jpg";
      if (cleanExtension === "tif")
        return "tiff";
      if (cleanExtension === "htm")
        return "html";
      if (cleanExtension.length <= 5 && cleanExtension.match(/^[a-z0-9]+$/)) {
        console.log(`Using unrecognized but valid-looking extension: ${cleanExtension}`);
        return cleanExtension;
      }
    }
    console.warn("Could not determine valid file extension, defaulting to txt");
    return "txt";
  };
  sanitizeFileName = (fileName, extension) => {
    if (!fileName) {
      return `file_${Date.now()}.${extension}`;
    }
    let nameWithoutExt = fileName;
    const lastDotIndex = fileName.lastIndexOf(".");
    if (lastDotIndex > 0) {
      nameWithoutExt = fileName.substring(0, lastDotIndex);
    }
    let sanitized = nameWithoutExt.replace(/[^a-zA-Z0-9\-_\s]/g, "_").replace(/\s+/g, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "");
    if (!sanitized || sanitized.length === 0) {
      sanitized = "file_" + Date.now();
    }
    if (sanitized.length > 50) {
      sanitized = sanitized.substring(0, 50);
    }
    const finalFileName = `${sanitized}.${extension}`;
    if (finalFileName !== fileName) {
      console.log(`Sanitized filename from '${fileName}' to '${finalFileName}'`);
    }
    return finalFileName;
  };
  _processFile = () => {
    if (this.file && this.file.name) {
      const rawFileSize = this.file.size || this.file.fileSize || 0;
      const fileSize = Math.max(0, parseInt(Number(rawFileSize), 10));
      if (fileSize <= 0) {
        console.error("FileUploadOnprem: Invalid file size detected", {
          rawFileSize,
          fileSize,
          fileObject: this.file
        });
        this.onError("INVALID_FILE_SIZE");
        return;
      }
      console.log("FileUploadOnprem: File size determined as:", fileSize, "from file object:", {
        size: this.file.size,
        fileSize: this.file.fileSize,
        processedSize: fileSize
      });
      const rawExtension = this.file.name.split(".").pop()?.toLowerCase() || "";
      const validatedExtension = this.validateAndNormalizeExtension(rawExtension, this.file.type);
      console.log("FileUploadOnprem: Extension processing", {
        fileName: this.file.name,
        rawExtension,
        validatedExtension,
        mimeType: this.file.type
      });
      const sanitizedFileName = this.sanitizeFileName(this.file.name, validatedExtension);
      this.fileInfo = {
        fileName: sanitizedFileName,
        fileType: validatedExtension,
        fileSize,
        type: this.file.type,
        isChunkUpload: true
      };
      this.fileInfo.totalChunks = this.fileInfo.isChunkUpload ? Math.ceil(this.fileInfo.fileSize / this.CHUNK_SIZE) : 1;
      if (this.file?.type?.indexOf("image") !== -1) {
        this.fileInfo.type = "image";
      } else {
        this.fileInfo.type = "attachment";
      }
      this.fileInfo.isThumbnail = false;
      this._getFileToken();
    } else {
      this.onError("INVALID_FILE");
    }
  };
  _getFileToken = () => {
    const _self = this;
    if (_self.isStopLoading) {
      _self.onError("_getFileToken stop loading:" + this.file?.id);
      return;
    }
    let url = this.baseUrl + "/api/1.1/attachment/file/token";
    let userAgent = "RNApp/1.0";
    try {
      userAgent = getUserAgent() || "RNApp/1.0";
    } catch (error) {
      console.log("getUserAgent error:", error);
      userAgent = "RNApp/1.0";
    }
    const auth = KoreBotClient5.getInstance().getAuthorization();
    axios({
      url,
      method: api_constants_default.POST,
      data: {
        "User-Agent": userAgent
      },
      headers: {
        Authorization: auth
      }
    }).then(function(data) {
      if (_self.isStopLoading) {
        _self.onError("_getFileToken stop loading : " + _self.file?.id);
        return;
      }
      _self.fileInfo.fileToken = data.data.fileToken;
      _self.fileInfo.fileTokenExpiresOn = data.data.expiresOn;
      _self._readyForUpload();
    }).catch(function(error) {
      _self.onError("_getFileToken error  --->:" + error);
    });
  };
  _readyForUpload = () => {
    this._initChunkUpload();
  };
  _initChunkUpload = () => {
    const _self = this;
    const totalChunks = this.fileInfo.totalChunks;
    const chunkSize = this.CHUNK_SIZE;
    console.log(
      "Id " + _self.file?.id + "   this.currentChunk -------->:" + this.currentChunk + "/" + (totalChunks - 1)
    );
    const start = Math.floor(this.currentChunk * chunkSize);
    const fileSize = this.fileInfo.fileSize;
    const end = this.currentChunk === totalChunks - 1 ? Math.floor(fileSize) : Math.floor((this.currentChunk + 1) * chunkSize);
    const remainingBytes = Math.floor(fileSize) - start;
    const actualLength = Math.max(0, Math.min(chunkSize, remainingBytes));
    if (actualLength <= 0) {
      console.log("_initChunkUpload: No more data to read", {
        currentChunk: this.currentChunk,
        totalChunks,
        start,
        fileSize,
        remainingBytes,
        actualLength
      });
      return;
    }
    const progress = Math.floor((this.currentChunk + 1) / totalChunks * 100);
    this.onProgress(progress);
    if (_self.currentChunk === totalChunks) {
      return;
    }
    this.readChunkData(this.file?.path || this.file?.uri, actualLength, start).then((chunk) => {
      if (chunk) {
        this.uploadChunk(chunk, this.currentChunk);
      } else {
        console.log("readChunkData: No chunk data returned");
        this.onError("No chunk data returned");
      }
    }).catch((error) => {
      console.log("readChunkData error --->:", error);
      this.onError("readChunkData error: " + error.message);
    });
  };
  readChunkData = async (filePath, length, position) => {
    const rawLength = Number(length);
    const rawPosition = Number(position);
    if (isNaN(rawLength) || isNaN(rawPosition)) {
      console.log("readChunkData: Invalid numeric inputs", { length, position });
      return Promise.reject(new Error("Invalid numeric inputs"));
    }
    const lengthInt = Math.max(0, Math.min(1048576, parseInt(rawLength, 10)));
    const positionInt = Math.max(0, parseInt(rawPosition, 10));
    if (lengthInt <= 0) {
      console.log("readChunkData: Invalid length after conversion", { original: length, converted: lengthInt });
      return Promise.reject(new Error("Invalid read length"));
    }
    if (positionInt < 0) {
      console.log("readChunkData: Invalid position after conversion", { original: position, converted: positionInt });
      return Promise.reject(new Error("Invalid read position"));
    }
    const blobUtilResult = await this.readChunkDataWithBlobUtil(filePath, lengthInt, positionInt);
    if (blobUtilResult) {
      return blobUtilResult;
    }
    return this.readChunkDataWithRNFSFullFile(filePath, lengthInt, positionInt);
  };
  readChunkDataWithBlobUtil = async (filePath, length, position) => {
    try {
      const RNBlobUtil2 = __require("react-native-blob-util");
      if (!RNBlobUtil2 || !RNBlobUtil2.fs) {
        return null;
      }
      const cleanFilePath = decodeURI(filePath);
      if (!this.fileDataCache || this.cacheFilePath !== cleanFilePath) {
        console.log("readChunkData: Reading file into cache with RNBlobUtil");
        this.fileDataCache = await RNBlobUtil2.fs.readFile(cleanFilePath, "base64");
        this.cacheFilePath = cleanFilePath;
      }
      const byteArray = this.base64ToByteArray(this.fileDataCache);
      const endPosition = Math.min(position + length, byteArray.length);
      if (position >= byteArray.length) {
        console.log("readChunkData: Position beyond file size", { position, fileSize: byteArray.length });
        return Promise.reject(new Error("Position beyond file size"));
      }
      const chunkArray = byteArray.slice(position, endPosition);
      const chunkBase64 = this.byteArrayToBase64(chunkArray);
      console.log(`readChunkData: Successfully read chunk of ${chunkArray.length} bytes using RNBlobUtil`);
      return chunkBase64;
    } catch (error) {
      console.log("readChunkData: RNBlobUtil failed:", error.message);
      return null;
    }
  };
  readChunkDataWithRNFSFullFile = async (filePath, length, position) => {
    try {
      const RNFS5 = __require("react-native-fs");
      if (!RNFS5 || !RNFS5.readFile) {
        console.log("readChunkData: RNFS.readFile not available");
        return Promise.reject(new Error("RNFS not available"));
      }
      const cleanFilePath = decodeURI(filePath);
      console.log(`readChunkData: Using RNFS.readFile for ${length} bytes from position ${position}`);
      if (!this.fileDataCache || this.cacheFilePath !== cleanFilePath) {
        console.log("readChunkData: Reading file with RNFS.readFile (avoiding RNFS.read NSInteger issue)");
        this.fileDataCache = await RNFS5.readFile(cleanFilePath, "base64");
        this.cacheFilePath = cleanFilePath;
      }
      const byteArray = this.base64ToByteArray(this.fileDataCache);
      const endPosition = Math.min(position + length, byteArray.length);
      if (position >= byteArray.length) {
        console.log("readChunkData: Position beyond file size", { position, fileSize: byteArray.length });
        return Promise.reject(new Error("Position beyond file size"));
      }
      const chunkArray = byteArray.slice(position, endPosition);
      const chunkBase64 = this.byteArrayToBase64(chunkArray);
      console.log(`readChunkData: RNFS.readFile successfully read chunk of ${chunkArray.length} bytes`);
      return chunkBase64;
    } catch (error) {
      console.log("readChunkData: RNFS.readFile failed:", error.message);
      return Promise.reject(new Error("File reading failed: " + error.message));
    }
  };
  // Helper function to convert base64 to byte array without Buffer
  base64ToByteArray = (base64) => {
    const binaryString = atob(base64);
    const byteArray = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }
    return byteArray;
  };
  // Helper function to convert byte array to base64 without Buffer
  byteArrayToBase64 = (byteArray) => {
    let binaryString = "";
    for (let i = 0; i < byteArray.length; i++) {
      binaryString += String.fromCharCode(byteArray[i]);
    }
    return btoa(binaryString);
  };
  uploadChunk = (chunk, chunkNumber) => {
    const _self = this;
    if (_self.isStopLoading) {
      _self.onError("uploadChunk stop loading : " + _self.file?.id);
      return;
    }
    let agent = "RNApp/1.0";
    try {
      agent = getUserAgent() || "RNApp/1.0";
    } catch (error) {
      console.log("getUserAgent error:", error);
      agent = "RNApp/1.0";
    }
    const formData = new MultipartData_default();
    formData.append("chunkNo", chunkNumber + "");
    formData.append("fileToken", _self.fileInfo.fileToken + "");
    formData.append("User-Agent", agent + "");
    formData.append("chunk", {
      data: chunk,
      fileName: _self.fileInfo.fileName
    });
    console.log(`uploadChunk: Uploading chunk ${chunkNumber}/${_self.fileInfo.totalChunks - 1} for file ${_self.fileInfo.fileName}`);
    let url = this.baseUrl + "/api/1.1/users/" + this.userId + "/file/" + this.fileInfo.fileToken + "/chunk";
    const auth = KoreBotClient5.getInstance().getAuthorization();
    axios({
      url,
      data: formData.toString(),
      //contentType: 'multipart/form-data; boundary=' + formData.boundary,
      method: api_constants_default.POST,
      headers: {
        Authorization: auth,
        //'User-Agent': agent,
        "Content-Type": "multipart/form-data; boundary=" + formData.boundary,
        "Cache-Control": "no-cache"
      }
    }).then(function(data) {
      if (_self.isStopLoading) {
        _self.onError("uploadChunk stop loading : " + _self.file?.id);
        return;
      }
      _self.currentChunk++;
      if (_self.currentChunk === _self.fileInfo.totalChunks) {
        _self._commitFile();
      } else {
        _self._initChunkUpload();
      }
    }).catch(function(error) {
      _self.onError("uploadChunk error --->:" + error);
    });
  };
  _commitFile = () => {
    const _self = this;
    if (_self.isStopLoading) {
      console.log(
        "_commitFile stop loading fileToken :",
        _self.fileInfo.fileToken
      );
      _self.onError(
        "_commitFile stop loading fileToken :" + _self.fileInfo.fileToken
      );
      return;
    }
    const auth = KoreBotClient5.getInstance().getAuthorization();
    let agent = "RNApp/1.0";
    try {
      agent = getUserAgent() || "RNApp/1.0";
    } catch (error) {
      console.log("getUserAgent error:", error);
      agent = "RNApp/1.0";
    }
    const formData = new MultipartData_default();
    formData.append("totalChunks", _self.fileInfo.totalChunks + "");
    formData.append("fileToken", _self.fileInfo.fileToken);
    formData.append("fileExtension", _self.fileInfo.fileType);
    formData.append("filename", _self.fileInfo.fileName);
    formData.append("fileContext", _self.fileContext);
    formData.append("thumbnailUpload", "false");
    formData.append("User-Agent", agent + "");
    formData.append("fileSize", _self.fileInfo.fileSize + "");
    formData.append("fileType", _self.fileInfo.type);
    if (_self.file && _self.file.type) {
      formData.append("fileContentType", _self.file.type);
    }
    let url = this.baseUrl + "/api/1.1/users/" + _self.userId + "/file/" + _self.fileInfo.fileToken;
    console.log("_commitFile: Making commit request", {
      url,
      fileInfo: _self.fileInfo,
      fileContext: _self.fileContext,
      userId: _self.userId,
      originalFile: {
        name: _self.file?.name,
        type: _self.file?.type,
        size: _self.file?.size || _self.file?.fileSize
      },
      formDataFields: {
        totalChunks: _self.fileInfo.totalChunks,
        fileToken: _self.fileInfo.fileToken,
        fileExtension: _self.fileInfo.fileType,
        // This is the extension being sent
        filename: _self.fileInfo.fileName,
        fileContext: _self.fileContext,
        fileSize: _self.fileInfo.fileSize,
        fileType: _self.fileInfo.type,
        fileContentType: _self.file?.type
      }
    });
    console.log("_commitFile: Sending extension to server:", _self.fileInfo.fileType);
    axios({
      url,
      data: formData.toString(),
      method: api_constants_default.PUT,
      headers: {
        Authorization: auth,
        "Content-Type": "multipart/form-data; boundary=" + formData.boundary,
        "Cache-Control": "no-cache"
      }
    }).then(function(data) {
      if (_self.isStopLoading) {
        _self.onError("_commitFile stop loading : " + _self.file?.id);
        return;
      }
      console.log("_commitFile: Upload successful", data.data);
      const response = {
        type: _self.fileInfo.type,
        fileName: _self.fileInfo.fileName,
        filesize: _self.fileInfo.fileSize,
        fileUrl: data.data
      };
      _self.clearFileCache();
      if (_self.onSuccess)
        _self.onSuccess(response);
    }).catch(function(error) {
      console.error("_commitFile: Upload failed", {
        error: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        responseData: error.response?.data,
        url,
        fileInfo: _self.fileInfo
      });
      _self.clearFileCache();
      _self.onError("_commitFile error: " + error.message + (error.response?.data ? " - Server response: " + JSON.stringify(error.response.data) : ""));
    });
  };
};
var FileUploadOnprem_default = FileUploadOnprem;

// bot-sdk/FileUploader/FileUploadQueue.tsx
init_Constant();
import KoraBotClient3 from "rn-kore-bot-socket-lib-v79";
var FileUploadQueue = class {
  uploadQueue;
  isUploading;
  callback;
  count;
  remainCount;
  progress;
  uploadQueueObj;
  constructor(callback, progress) {
    this.uploadQueue = [];
    this.isUploading = false;
    this.callback = callback;
    this.count = 0;
    this.remainCount = 0;
    this.progress = progress;
    this.uploadQueueObj = [];
  }
  addToQueue(file) {
    this.count = this.count + 1;
    this.uploadQueue.push(file);
    if (!this.isUploading) {
      this.uploadNext();
    }
  }
  removeFromQueue(file) {
    this.uploadQueue = this.uploadQueue.filter(
      (data) => data?.id !== file?.id
    );
    let obj = this.uploadQueueObj.filter((data) => data.id === file?.id);
    if (obj && obj?.[0]) {
      let uploader = obj[0]?.uploader;
      uploader.stopLoading();
    }
  }
  async uploadNext() {
    if (this.uploadQueue.length > 0) {
      const file = this.uploadQueue.shift();
      this.remainCount = this.remainCount + 1;
      this.isUploading = true;
      try {
        await this.uploadFile(file);
        this.uploadNext();
      } catch (error) {
        console.log("File upload failed:", error);
        this.uploadNext();
      }
    } else {
      this.isUploading = false;
    }
  }
  sendSignal(result) {
    this.callback(result);
  }
  async uploadFile(file) {
    const uploader = new FileUploadOnprem_default(
      file,
      KoraBotClient3.getInstance().getUserId(),
      FILE_CONTEXT,
      KoraBotClient3.getInstance().getAccessToken()
    );
    this.uploadQueueObj.push({ id: file?.id, uploader });
    uploader.start(
      (progress) => {
        this.progress?.({
          progress,
          id: file?.id
        });
      },
      (success) => {
        let modifiedResult = {
          ...success,
          uri: file?.uri,
          ...file,
          status: true
        };
        this.sendSignal(modifiedResult);
      },
      (onError) => {
        console.log("error in file upload", onError);
        let item = { status: false };
        this.sendSignal(item);
      }
    );
    return uploader;
  }
};
var FileUploadQueue_default = FileUploadQueue;

// bot-sdk/chat/KoreChat.tsx
import * as Progress from "react-native-progress";
import AsyncStorage3 from "@react-native-async-storage/async-storage";
import Toast4 from "react-native-toast-message";

// bot-sdk/components/WelcomeScreen/index.tsx
init_esm_shims();
import React112 from "react";
import { SafeAreaView, ScrollView as ScrollView4, StatusBar as StatusBar2, View as View94 } from "react-native";

// bot-sdk/components/WelcomeScreen/body.tsx
init_esm_shims();
import * as React105 from "react";
import {
  Dimensions as Dimensions35,
  ScrollView as ScrollView3,
  StyleSheet as StyleSheet80,
  Text as Text66,
  TouchableOpacity as TouchableOpacity48,
  View as View88,
  Image as Image22
} from "react-native";

// bot-sdk/components/WelcomeScreen/WelcomeBaseView.tsx
init_esm_shims();
import React104 from "react";
var WelcomeBaseView = class extends React104.Component {
};

// bot-sdk/components/WelcomeScreen/body.tsx
init_helpers();
init_Color();
var windowWidth28 = Dimensions35.get("window").width;
var WelcomeBody = class extends WelcomeBaseView {
  quickStartBtns = () => {
    const startBox = this.props?.activetheme?.v3?.welcome_screen?.starter_box || void 0;
    if (!startBox || !startBox?.quick_start_buttons?.show) {
      return /* @__PURE__ */ React105.createElement(React105.Fragment, null);
    }
    if (!startBox?.quick_start_buttons?.buttons || startBox?.quick_start_buttons?.buttons?.length === 0) {
      return /* @__PURE__ */ React105.createElement(React105.Fragment, null);
    }
    return /* @__PURE__ */ React105.createElement(View88, { style: styles82.btn_main }, startBox?.quick_start_buttons?.buttons.map(
      (btn, index) => {
        return /* @__PURE__ */ React105.createElement(
          TouchableOpacity48,
          {
            key: index + "_",
            onPress: () => {
              if (this.props?.onStartConversationClick) {
                this.props?.onStartConversationClick(btn?.title);
              }
            },
            style: styles82.quick_btn
          },
          /* @__PURE__ */ React105.createElement(Text66, { style: styles82.btn_text }, btn?.title)
        );
      }
    ));
  };
  getIconName = () => {
    let iconName = "IcIcon_1";
    const headerIcon = this.props?.activetheme?.v3?.header?.icon || void 0;
    switch (headerIcon?.icon_url) {
      case "icon-1":
        iconName = "IcIcon_1";
        break;
      case "icon-2":
        iconName = "IcIcon_2";
        break;
      case "icon-3":
        iconName = "IcIcon_3";
        break;
      case "icon-4":
        iconName = "IcIcon_4";
        break;
      default:
        iconName = "AvatarBot";
    }
    return iconName;
  };
  getBoxIcon = () => {
    const startBox = this.props?.activetheme?.v3?.welcome_screen?.starter_box || void 0;
    const headerIcon = this.props?.activetheme?.v3?.header?.icon || void 0;
    if (!startBox || !headerIcon || !startBox?.show || !startBox?.icon?.show || !headerIcon?.show) {
      return /* @__PURE__ */ React105.createElement(React105.Fragment, null);
    }
    if (headerIcon?.type === "custom") {
    }
    return /* @__PURE__ */ React105.createElement(
      View88,
      {
        style: [
          styles82.icon_main,
          {
            backgroundColor: this.props?.activetheme?.v3?.header?.bg_color || "#EAECF0"
          }
        ]
      },
      headerIcon?.type === "custom" ? /* @__PURE__ */ React105.createElement(
        Image22,
        {
          source: {
            uri: headerIcon?.icon_url
          },
          style: styles82.image
        }
      ) : /* @__PURE__ */ React105.createElement(
        SvgIcon,
        {
          name: this.getIconName(),
          width: normalize(18),
          height: normalize(18),
          color: this.props?.activetheme?.v3?.welcome_screen?.background?.color || "#4B4EDE"
        }
      )
    );
  };
  renderStarterBox = () => {
    const startBox = this.props?.activetheme?.v3?.welcome_screen?.starter_box || void 0;
    if (!startBox || !startBox?.show) {
      return /* @__PURE__ */ React105.createElement(React105.Fragment, null);
    }
    return /* @__PURE__ */ React105.createElement(View88, { style: styles82.box_main }, /* @__PURE__ */ React105.createElement(View88, { style: styles82.box_sub }, this.getBoxIcon(), /* @__PURE__ */ React105.createElement(View88, { style: styles82.title_main }, startBox?.title && /* @__PURE__ */ React105.createElement(Text66, { style: styles82.title }, startBox?.title), startBox?.sub_text && /* @__PURE__ */ React105.createElement(Text66, { style: styles82.sub_text }, startBox?.sub_text))), /* @__PURE__ */ React105.createElement(View88, { style: styles82.quick_btn_main }, this.quickStartBtns()), startBox?.quick_start_buttons?.action && /* @__PURE__ */ React105.createElement(
      TouchableOpacity48,
      {
        onPress: () => {
          if (this.props?.onStartConversationClick) {
            this.props?.onStartConversationClick();
          }
        },
        style: [
          styles82.conversation_main,
          {
            backgroundColor: this.props?.activetheme?.v3?.welcome_screen?.background?.color || "#4B4EDE"
          }
        ]
      },
      /* @__PURE__ */ React105.createElement(View88, { style: styles82.conversation_sub }, /* @__PURE__ */ React105.createElement(
        Text66,
        {
          style: [
            styles82.conversation_text,
            {
              color: this.props?.activetheme?.v3?.welcome_screen?.top_fonts?.color || Color_default.white
            }
          ]
        },
        startBox?.quick_start_buttons?.action?.value
      ), /* @__PURE__ */ React105.createElement(
        SvgIcon,
        {
          name: "Right",
          width: normalize(10),
          height: normalize(10),
          color: this.props?.activetheme?.v3?.welcome_screen?.top_fonts?.color || Color_default.white
        }
      ))
    ));
  };
  itemClick = (item) => {
    switch (item?.type) {
      case "web_url":
      case "url": {
        const url = item?.url || item?.redirectUrl?.mob || item?.redirectUrl?.dweb || item?.value || "";
        if (url?.length > 0) {
          handleExternalLinkPress(url, {
            ...item,
            source: "welcome_screen"
          });
        }
        break;
      }
    }
  };
  getSingleLinkView = (link, index, isFromCarousel) => {
    const Wrapper = link?.action?.type === "url" ? TouchableOpacity48 : View88;
    return /* @__PURE__ */ React105.createElement(
      Wrapper,
      {
        key: index + "_" + index,
        onPress: () => {
          this.itemClick(link?.action);
        },
        style: [
          styles82.sin_link_main,
          isFromCarousel && { width: windowWidth28 / 4 * 2.9 }
        ]
      },
      /* @__PURE__ */ React105.createElement(
        View88,
        {
          style: [
            styles82.sin_link_sub,
            isFromCarousel && {
              minHeight: normalize(65)
            }
          ]
        },
        /* @__PURE__ */ React105.createElement(View88, { style: { flex: 1, marginRight: normalize(5) } }, /* @__PURE__ */ React105.createElement(Text66, { style: styles82.sin_link_title }, link?.title), /* @__PURE__ */ React105.createElement(Text66, { style: styles82.sin_link_desc }, link?.description)),
        /* @__PURE__ */ React105.createElement(
          SvgIcon,
          {
            name: "Right",
            width: normalize(10),
            height: normalize(10),
            color: "#697586"
          }
        )
      )
    );
  };
  renderLinkViews = (static_links, isFromCarousel) => {
    return static_links?.links?.map((link, index) => {
      return this.getSingleLinkView(link, index, isFromCarousel);
    });
  };
  renderStaticLinks = () => {
    const static_links = this.props?.activetheme?.v3?.welcome_screen?.static_links || void 0;
    if (!static_links || !static_links?.show) {
      return /* @__PURE__ */ React105.createElement(React105.Fragment, null);
    }
    return /* @__PURE__ */ React105.createElement(View88, null, /* @__PURE__ */ React105.createElement(View88, { style: styles82.box_main }, /* @__PURE__ */ React105.createElement(Text66, { style: styles82.header_link_title }, "Links"), static_links?.layout === "carousel" ? (
      // <View>
      /* @__PURE__ */ React105.createElement(
        ScrollView3,
        {
          showsHorizontalScrollIndicator: false,
          horizontal: true,
          style: {}
        },
        /* @__PURE__ */ React105.createElement(View88, { style: { flexDirection: "row" } }, this.renderLinkViews(static_links, true))
      )
    ) : (
      // {/* <Carousel
      //   loop={false}
      //   width={width}
      //   height={height}
      //   data={static_links?.links}
      //   mode="parallax"
      //   modeConfig={{
      //     parallaxAdjacentItemScale: 0.4,
      //     parallaxScrollingScale: 0.9,
      //   }}
      //   onSnapToItem={index => console.log('current index:', index)}
      //   renderItem={({item, index}: any) =>
      //     this.getSingleLinkView(item, index, true)
      //   }
      // /> */}
      // {/* </View> */}
      /* @__PURE__ */ React105.createElement(View88, { style: {} }, this.renderLinkViews(static_links, false))
    )));
  };
  renderPromotionContent = () => {
    const promotional_content = this.props?.activetheme?.v3?.welcome_screen?.promotional_content || void 0;
    if (!promotional_content || !promotional_content?.show || promotional_content?.promotions?.length === 0) {
      return /* @__PURE__ */ React105.createElement(React105.Fragment, null);
    }
    const promotionsList = promotional_content?.promotions;
    return /* @__PURE__ */ React105.createElement(View88, null, promotionsList?.map((item, index) => {
      return /* @__PURE__ */ React105.createElement(
        TouchableOpacity48,
        {
          key: index + "__",
          onPress: () => {
            this.itemClick(item?.action);
          },
          style: { marginBottom: normalize(16) }
        },
        /* @__PURE__ */ React105.createElement(
          Image22,
          {
            source: {
              uri: item?.banner
            },
            style: styles82.promotion_image
          }
        )
      );
    }));
  };
  render() {
    return /* @__PURE__ */ React105.createElement(
      View88,
      {
        style: { padding: normalize(16), backgroundColor: Color_default.transparent }
      },
      this.renderStarterBox(),
      this.renderStaticLinks(),
      this.renderPromotionContent()
    );
  }
};
var styles82 = StyleSheet80.create({
  promotion_image: {
    height: normalize(200),
    width: windowWidth28 * 0.91
  },
  sin_link_desc: {
    color: "#4B5565",
    fontFamily: "Inter",
    fontSize: normalize(12),
    fontStyle: "normal",
    fontWeight: "400"
  },
  sin_link_title: {
    color: "#202124",
    fontFamily: "Inter",
    fontSize: normalize(14),
    fontStyle: "normal",
    fontWeight: "700"
  },
  sin_link_sub: {
    flexDirection: "row",
    alignItems: "center"
  },
  sin_link_main: {
    margin: normalize(5),
    padding: normalize(8),
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#E4E5E7"
    // backgroundColor: 'red',
  },
  header_link_title: {
    color: "#202124",
    fontFamily: "Inter",
    fontSize: normalize(14),
    fontStyle: "normal",
    fontWeight: "700",
    marginStart: normalize(5),
    marginBottom: normalize(3)
  },
  conversation_text: { color: Color_default.white, flex: 1 },
  conversation_sub: { flexDirection: "row", alignItems: "center" },
  conversation_main: {
    padding: 10,
    borderRadius: 5,
    marginTop: normalize(10)
  },
  quick_btn_main: {
    //marginTop: normalize(16),
    //marginBottom: normalize(16),
  },
  sub_text: {
    fontFamily: "Inter",
    fontSize: normalize(12),
    fontStyle: "normal",
    fontWeight: "400"
  },
  title: {
    color: "#202124",
    fontFamily: "Inter",
    fontSize: normalize(14),
    fontStyle: "normal",
    fontWeight: "700"
  },
  title_main: {
    marginStart: normalize(5),
    marginEnd: normalize(5),
    marginBottom: normalize(15)
  },
  box_sub: { flexDirection: "row" },
  box_main: {
    backgroundColor: Color_default.white,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#E4E5E7",
    padding: normalize(16),
    // minHeight: 100,
    marginBottom: normalize(16)
  },
  btn_text: {
    color: "#202124",
    fontFamily: "Inter",
    fontSize: normalize(14),
    fontStyle: "normal",
    fontWeight: "600"
  },
  quick_btn: {
    borderRadius: 5,
    padding: 10,
    justifyContent: "flex-start",
    flexDirection: "row",
    marginTop: 5,
    marginBottom: 5,
    marginEnd: 15,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowRadius: 1,
    shadowOpacity: 0.1,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E4E5E7"
  },
  btn_main: {
    alignItems: "flex-start",
    elevation: 2,
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "flex-start",
    justifyContent: "flex-start",
    // marginBottom: 5,
    backgroundColor: Color_default.transparent
  },
  icon_main: {
    width: normalize(40),
    height: normalize(40),
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center"
  },
  image: {
    height: normalize(22),
    width: normalize(22),
    resizeMode: "stretch"
  }
});

// bot-sdk/components/WelcomeScreen/footer.tsx
init_esm_shims();
import React106 from "react";
import { StyleSheet as StyleSheet81, Text as Text67, View as View89 } from "react-native";
init_Color();
var WelcomeFooter = class extends React106.Component {
  render() {
    return /* @__PURE__ */ React106.createElement(View89, { style: { backgroundColor: Color_default.transparent, padding: normalizeText_default(4) } }, /* @__PURE__ */ React106.createElement(View89, { style: styles83.main }, /* @__PURE__ */ React106.createElement(Text67, { style: styles83.text }, "Powered by"), /* @__PURE__ */ React106.createElement(
      SvgIcon,
      {
        name: "Koreai_logo",
        width: normalizeText_default(41),
        height: normalizeText_default(10),
        color: Color_default.black
      }
    )));
  }
};
var styles83 = StyleSheet81.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  text: {
    color: "#9AA4B2",
    marginEnd: normalizeText_default(5),
    fontFamily: "Inter",
    fontSize: normalizeText_default(10),
    fontStyle: "normal",
    fontWeight: "500"
  }
});

// bot-sdk/components/WelcomeScreen/Header/index.tsx
init_esm_shims();
init_Constant();
import React111 from "react";

// bot-sdk/components/WelcomeScreen/Header/largeHeader.tsx
init_esm_shims();
init_helpers();
import React107 from "react";
import { StyleSheet as StyleSheet82, Text as Text68, View as View90, Image as Image23 } from "react-native";
init_Color();
var LargeHeader = class extends WelcomeBaseView {
  render() {
    const obj = this.props?.activetheme?.v3?.welcome_screen || null;
    if (!obj) {
      return /* @__PURE__ */ React107.createElement(React107.Fragment, null);
    }
    const isValidLogo = obj?.logo?.logo_url?.trim?.()?.length || false;
    return /* @__PURE__ */ React107.createElement(
      View90,
      {
        style: [
          styles84.main_container,
          { backgroundColor: obj?.background?.color || "#4B4EDE" },
          { paddingTop: normalize(20) },
          !isValidLogo ? { paddingBottom: normalize(20) } : {}
        ]
      },
      /* @__PURE__ */ React107.createElement(
        Text68,
        {
          style: [styles84.title, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.title?.name
      ),
      /* @__PURE__ */ React107.createElement(
        Text68,
        {
          style: [
            styles84.sub_title,
            { color: obj?.top_fonts?.color || Color_default.white }
          ]
        },
        obj?.sub_title?.name
      ),
      /* @__PURE__ */ React107.createElement(
        Text68,
        {
          style: [styles84.note, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.note?.name
      ),
      obj?.logo?.logo_url && /* @__PURE__ */ React107.createElement(View90, { style: styles84.sub_container }, /* @__PURE__ */ React107.createElement(
        Image23,
        {
          source: { uri: obj?.logo?.logo_url },
          style: styles84.image
        }
      ))
    );
  }
};
var styles84 = StyleSheet82.create({
  note: {
    fontSize: normalize(14),
    marginTop: normalize(5),
    fontFamily: "Inter",
    fontStyle: "normal",
    opacity: 0.8,
    fontWeight: "400"
  },
  sub_title: {
    fontSize: normalize(18),
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "700"
  },
  title: {
    fontSize: normalize(32),
    opacity: 0.8,
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "600"
  },
  sub_container: {
    height: normalize(50),
    width: normalize(50),
    backgroundColor: Color_default.transparent,
    marginTop: normalize(10),
    marginBottom: -normalize(25)
  },
  main_container: {
    paddingLeft: normalize(16),
    paddingRight: normalize(16),
    // paddingBottom: normalize(32),
    marginBottom: normalize(25)
    //borderBottomRightRadius: 3,
    //borderBottomLeftRadius: 3,
  },
  image: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: "stretch"
  }
});

// bot-sdk/components/WelcomeScreen/Header/mediumHeader.tsx
init_esm_shims();
init_helpers();
import React108 from "react";
import { StyleSheet as StyleSheet83, Text as Text69, View as View91, Image as Image24 } from "react-native";
init_Color();
var MediumHeader2 = class extends WelcomeBaseView {
  render() {
    const obj = this.props?.activetheme?.v3?.welcome_screen || null;
    if (!obj) {
      return /* @__PURE__ */ React108.createElement(React108.Fragment, null);
    }
    const isValidLogo = obj?.logo?.logo_url?.trim?.()?.length || false;
    return /* @__PURE__ */ React108.createElement(
      View91,
      {
        style: [
          styles85.main_container,
          { backgroundColor: obj?.background?.color || "#4B4EDE" },
          !isValidLogo && { paddingTop: normalize(20) }
        ]
      },
      obj?.logo?.logo_url && /* @__PURE__ */ React108.createElement(View91, { style: styles85.sub_container }, /* @__PURE__ */ React108.createElement(
        Image24,
        {
          source: { uri: obj?.logo?.logo_url },
          style: styles85.image
        }
      )),
      /* @__PURE__ */ React108.createElement(
        Text69,
        {
          style: [styles85.title, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.title?.name
      ),
      /* @__PURE__ */ React108.createElement(
        Text69,
        {
          style: [
            styles85.sub_title,
            { color: obj?.top_fonts?.color || Color_default.white }
          ]
        },
        obj?.sub_title?.name
      ),
      /* @__PURE__ */ React108.createElement(
        Text69,
        {
          style: [styles85.note, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.note?.name
      )
    );
  }
};
var styles85 = StyleSheet83.create({
  note: {
    fontSize: normalize(14),
    marginTop: normalize(5),
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "400"
  },
  sub_title: {
    fontSize: normalize(18),
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "700"
  },
  title: {
    fontSize: normalize(32),
    opacity: 0.8,
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "600"
  },
  sub_container: {
    height: normalize(50),
    width: normalize(50),
    backgroundColor: Color_default.transparent,
    marginTop: -normalize(25)
  },
  main_container: {
    paddingLeft: normalize(16),
    paddingRight: normalize(16),
    paddingBottom: normalize(20),
    marginTop: normalize(32),
    borderTopRightRadius: 3,
    borderTopLeftRadius: 3
  },
  image: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: "stretch"
  }
});

// bot-sdk/components/WelcomeScreen/Header/compactHeader.tsx
init_esm_shims();
init_helpers();
import React109 from "react";
import { StyleSheet as StyleSheet84, Text as Text70, View as View92 } from "react-native";
init_Color();
var CompactHeader2 = class extends WelcomeBaseView {
  render() {
    const obj = this.props?.activetheme?.v3?.welcome_screen || null;
    if (!obj) {
      return /* @__PURE__ */ React109.createElement(React109.Fragment, null);
    }
    const isValidLogo = obj?.logo?.logo_url?.trim?.()?.length || false;
    return /* @__PURE__ */ React109.createElement(
      View92,
      {
        style: [
          styles86.main_container,
          { backgroundColor: obj?.background?.color || "#4B4EDE" },
          isValidLogo ? { paddingTop: normalize(20) } : {}
        ]
      },
      obj?.logo?.logo_url && false,
      /* @__PURE__ */ React109.createElement(
        Text70,
        {
          style: [styles86.title, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.title?.name
      ),
      /* @__PURE__ */ React109.createElement(
        Text70,
        {
          style: [
            styles86.sub_title,
            { color: obj?.top_fonts?.color || Color_default.white }
          ]
        },
        obj?.sub_title?.name
      ),
      /* @__PURE__ */ React109.createElement(
        Text70,
        {
          style: [styles86.note, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.note?.name
      )
    );
  }
};
var styles86 = StyleSheet84.create({
  note: {
    fontSize: normalize(14),
    marginTop: normalize(5),
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "400"
  },
  sub_title: {
    fontSize: normalize(18),
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "700"
  },
  title: {
    fontSize: normalize(32),
    opacity: 0.8,
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "600"
  },
  sub_container: {
    height: normalize(50),
    width: normalize(50),
    backgroundColor: Color_default.transparent,
    marginTop: normalize(10)
  },
  main_container: {
    paddingLeft: normalize(16),
    paddingRight: normalize(16),
    paddingBottom: normalize(20)
    // marginTop: normalize(32),
  },
  image: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: "stretch"
  }
});

// bot-sdk/components/WelcomeScreen/Header/regularHeader.tsx
init_esm_shims();
init_helpers();
import React110 from "react";
import { StyleSheet as StyleSheet85, Text as Text71, View as View93, Image as Image26 } from "react-native";
init_Color();
var RegularHeader = class extends WelcomeBaseView {
  render() {
    const obj = this.props?.activetheme?.v3?.welcome_screen || null;
    if (!obj) {
      return /* @__PURE__ */ React110.createElement(React110.Fragment, null);
    }
    const isValidLogo = obj?.logo?.logo_url?.trim?.()?.length || false;
    return /* @__PURE__ */ React110.createElement(
      View93,
      {
        style: [
          styles87.main_container,
          { backgroundColor: obj?.background?.color || "#4B4EDE" },
          isValidLogo ? { paddingTop: normalize(20) } : {}
        ]
      },
      obj?.logo?.logo_url && /* @__PURE__ */ React110.createElement(View93, { style: styles87.sub_container }, /* @__PURE__ */ React110.createElement(
        Image26,
        {
          source: { uri: obj?.logo?.logo_url },
          style: styles87.image
        }
      )),
      /* @__PURE__ */ React110.createElement(
        Text71,
        {
          style: [styles87.title, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.title?.name
      ),
      /* @__PURE__ */ React110.createElement(
        Text71,
        {
          style: [
            styles87.sub_title,
            { color: obj?.top_fonts?.color || Color_default.white }
          ]
        },
        obj?.sub_title?.name
      ),
      /* @__PURE__ */ React110.createElement(
        Text71,
        {
          style: [styles87.note, { color: obj?.top_fonts?.color || Color_default.white }]
        },
        obj?.note?.name
      )
    );
  }
};
var styles87 = StyleSheet85.create({
  note: {
    fontSize: normalize(14),
    marginTop: normalize(5),
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "400"
  },
  sub_title: {
    fontSize: normalize(18),
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "700"
  },
  title: {
    fontSize: normalize(32),
    opacity: 0.8,
    fontFamily: "Inter",
    fontStyle: "normal",
    fontWeight: "600"
  },
  sub_container: {
    height: normalize(50),
    width: normalize(50),
    backgroundColor: Color_default.transparent,
    marginTop: normalize(15),
    marginBottom: normalize(5)
  },
  main_container: {
    paddingLeft: normalize(16),
    paddingRight: normalize(16),
    paddingBottom: normalize(20)
    // marginTop: normalize(32),
  },
  image: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: "stretch"
  }
});

// bot-sdk/components/WelcomeScreen/Header/index.tsx
var WelcomeHeader = class extends React111.Component {
  render() {
    const type = this.props?.activetheme?.v3?.welcome_screen?.layout;
    switch (type) {
      case WelcomeHeaderConstants.LARGE:
        return /* @__PURE__ */ React111.createElement(LargeHeader, { ...this.props });
      case WelcomeHeaderConstants.MEDIUM:
        return /* @__PURE__ */ React111.createElement(MediumHeader2, { ...this.props });
      case WelcomeHeaderConstants.REGULAR:
        return /* @__PURE__ */ React111.createElement(RegularHeader, { ...this.props });
      default:
        return /* @__PURE__ */ React111.createElement(CompactHeader2, { ...this.props });
    }
  }
};

// bot-sdk/components/WelcomeScreen/index.tsx
init_Color();
init_helpers();
var Welcome = class extends WelcomeBaseView {
  render() {
    const bgColor = this.props.activetheme?.v3?.header?.bg_color;
    const isWhiteStatus = isWhiteStatusBar(bgColor);
    const isBlackStatus = isBlackStatusBar(bgColor);
    return /* @__PURE__ */ React112.createElement(
      SafeAreaView,
      {
        style: {
          flex: 1,
          alignItems: "center",
          justifyContent: "center"
        }
      },
      /* @__PURE__ */ React112.createElement(
        View94,
        {
          style: {
            backgroundColor: this.props.activetheme?.v3?.welcome_screen?.bottom_background?.color || Color_default.white,
            flex: 1
          }
        },
        bgColor && !isWhiteStatus ? /* @__PURE__ */ React112.createElement(
          StatusBar2,
          {
            barStyle: isBlackStatus ? "default" : "dark-content",
            backgroundColor: bgColor
          }
        ) : /* @__PURE__ */ React112.createElement(
          StatusBar2,
          {
            barStyle: "dark-content",
            backgroundColor: Color_default.white
          }
        ),
        /* @__PURE__ */ React112.createElement(WelcomeHeader, { ...this.props }),
        /* @__PURE__ */ React112.createElement(ScrollView4, { style: { flex: 1, backgroundColor: Color_default.transparent } }, /* @__PURE__ */ React112.createElement(WelcomeBody, { ...this.props })),
        /* @__PURE__ */ React112.createElement(WelcomeFooter, { ...this.props })
      )
    );
  }
};

// bot-sdk/components/CustomAlertComponent.tsx
init_esm_shims();
import React113, { Component as Component34 } from "react";
import { Button as Button3, View as View95, Text as Text72, StyleSheet as StyleSheet86 } from "react-native";
init_helpers();
init_Color();
var CustomAlertComponent = class extends Component34 {
  state = {
    isModalVisible: false,
    title: "",
    message: "",
    onPress: null
  };
  componentDidMount() {
    if (this.props?.thisRef) {
      this.props?.thisRef(this);
    }
  }
  showAlert = (title, message, onPress) => {
    this.setState({
      isModalVisible: true,
      title,
      message,
      onPress
    });
  };
  hideAlert = () => {
    this.setState({ isModalVisible: false });
    if (this.state.onPress) {
      this.state.onPress();
    }
  };
  render() {
    const { isModalVisible, title, message } = this.state;
    return /* @__PURE__ */ React113.createElement(View95, { style: styles88.container }, /* @__PURE__ */ React113.createElement(
      CustomModal_default,
      {
        isVisible: isModalVisible,
        onBackdropPress: this.hideAlert,
        onBackButtonPress: this.hideAlert,
        useNativeDriver: true,
        hideModalContentWhileAnimating: true
      },
      /* @__PURE__ */ React113.createElement(View95, { style: styles88.alertBox }, /* @__PURE__ */ React113.createElement(Text72, { style: styles88.alertTitle }, title), /* @__PURE__ */ React113.createElement(Text72, { style: styles88.alertMessage }, message), /* @__PURE__ */ React113.createElement(View95, { style: styles88.btn }, /* @__PURE__ */ React113.createElement(Button3, { title: " Ok ", onPress: this.hideAlert })))
    ));
  }
};
var styles88 = StyleSheet86.create({
  btn: {
    alignItems: "flex-end",
    justifyContent: "flex-end"
  },
  container: {
    //flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  alertBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 5
    //alignItems: 'center',
  },
  alertTitle: {
    fontSize: normalize(18),
    fontWeight: "bold",
    marginBottom: 10,
    color: Color_default.text_color
  },
  alertMessage: {
    fontSize: normalize(16),
    marginBottom: 20,
    color: Color_default.text_color
  }
});
var CustomAlertComponent_default = CustomAlertComponent;

// bot-sdk/chat/components/TemplateBottomSheet.tsx
init_esm_shims();
init_Constant();
import { PureComponent as PureComponent2 } from "react";
import { Modal as Modal8, TouchableOpacity as TouchableOpacity49, View as View96 } from "react-native";
init_helpers();
init_Color();
var TemplateBottomSheet = class extends PureComponent2 {
  static contextType = ThemeContext;
  constructor(props) {
    super(props);
  }
  render() {
    let payload = this.props.payload;
    return /* @__PURE__ */ React.createElement(
      Modal8,
      {
        animationType: "slide",
        transparent: true,
        onRequestClose: () => {
          if (this.props.onSliderClosed)
            this.props.onSliderClosed();
        }
      },
      /* @__PURE__ */ React.createElement(View96, { style: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0, 0, 0, 0.5)"
      } }, /* @__PURE__ */ React.createElement(View96, { style: {
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10
      } }, this.props.templateType !== TEMPLATE_TYPES.FEEDBACK_TEMPLATE && /* @__PURE__ */ React.createElement(
        TouchableOpacity49,
        {
          style: {
            marginBottom: 10,
            alignSelf: "flex-end"
          },
          onPress: () => {
            if (this.props.onSliderClosed)
              this.props.onSliderClosed();
          }
        },
        /* @__PURE__ */ React.createElement(
          SvgIcon,
          {
            name: "HeaderClose",
            width: normalize(20),
            height: normalize(20),
            color: Color_default.black
          }
        )
      ), this.renderSlideTemplates(this.props.templateType, payload)))
    );
  }
  renderSlideTemplates = (templateType, payload) => {
    let theme = this.context;
    console.log("this.props?.templateInjection " + this.props?.templateInjection);
    if (this.props?.templateInjection) {
      let templateInjection = this.props?.templateInjection;
      let CustomView = templateInjection?.get?.(templateType);
      if (CustomView) {
        try {
          return /* @__PURE__ */ React.createElement(
            CustomView,
            {
              payload,
              theme,
              onListItemClick: this.props.onListItemClick,
              isLastMessage: true,
              onBottomSheetClose: this.props.onSliderClosed
            }
          );
        } catch (error) {
        }
      }
    }
    switch (templateType) {
      case TEMPLATE_TYPES.OTP_TEMPLATE:
        return /* @__PURE__ */ React.createElement(OTPTemplate, { payload, theme, onListItemClick: this.props.onListItemClick, onBottomSheetClose: this.props.onSliderClosed });
      case TEMPLATE_TYPES.FEEDBACK_TEMPLATE:
        return /* @__PURE__ */ React.createElement(FeedbackTemplate, { payload, theme, onListItemClick: this.props.onListItemClick, onBottomSheetClose: this.props.onSliderClosed });
      case TEMPLATE_TYPES.RESET_PIN_TEMPLATE:
        return /* @__PURE__ */ React.createElement(ResetPinTemplate, { payload, theme, onListItemClick: this.props.onListItemClick, onBottomSheetClose: this.props.onSliderClosed });
      default:
        return null;
    }
  };
};

// bot-sdk/chat/KoreChat.tsx
applyKoreBotClientPatches();
var Sound = null;
try {
  Sound = __require("react-native-sound").default;
  if (Sound) {
    Sound.setCategory("Playback");
    Sound.setActive(true);
  }
} catch (error) {
}
dayjs9.extend(localizedFormat);
var imageFilesTypes2 = ["jpg", "jpeg", "png"];
var windowWidth29 = Dimensions36.get("window").width;
var isAgentConnect = false;
var isMinimizedWindow = false;
var historyMessages = 1;
var cachedChatMessages = [];
var clearModuleSessionState = () => {
  isAgentConnect = false;
  isMinimizedWindow = false;
  historyMessages = 1;
  cachedChatMessages = [];
  AsyncStorage3.removeItem(BRANDING_RESPONSE_FILE).catch(() => {
  });
};
KoreBotClient6.getInstance()?.onSessionReset?.(
  clearModuleSessionState
);
var KoreChat = class _KoreChat extends React114.Component {
  /**
   * Resets the active Kore chatbot session, clearing any minimized/cached
   * message history, disconnecting the WebSocket, and wiping stored credentials.
   * Call this from the host app on user logout.
   */
  static resetSession = () => {
    resetSession();
  };
  _messageContainerRef = React114.createRef();
  ttsModule = null;
  isTTSAvailable = false;
  textInput = null;
  alertRef = React114.createRef();
  _isFirstLayout = true;
  _locale = "en";
  invertibleScrollViewProps = {};
  _unsubscribeConn;
  _unsubscribeSessionReset;
  backHandler;
  unsubscribeNavigation;
  allowNavigation = false;
  keyboardListener;
  keyboardHideListener;
  initialContainerHeight = 0;
  currentContainerHeight = 0;
  isKeyboardVisible = false;
  currentKeyboardHeight = 0;
  lastAndroidKeyboardHeight = 290;
  currentBottomInset = 0;
  static defaultProps;
  _isChatMounted = false;
  fileUploadQueue;
  themApi;
  constructor(props) {
    super(props);
    this.themApi = new ActiveThemeAPI();
    this.fileUploadQueue = void 0;
    isAgentConnect = false;
    const initialCached = cachedChatMessages.length > 0 ? cachedChatMessages : KoreBotClient6.getInstance()?.getCachedMessages?.() || [];
    this.state = {
      isInitialized: false,
      composerHeight: 0,
      messagesContainerHeight: 0,
      typingDisabled: false,
      text: "",
      messages: initialCached.length > 0 ? [...initialCached] : [],
      isNetConnected: false,
      showLoader: initialCached.length === 0,
      quickReplies: [],
      modalVisible: false,
      viewMoreObj: void 0,
      isBotResponseLoading: false,
      menuItems: void 0,
      showAttachmentModal: false,
      showSeeMoreModal: false,
      progressObj: {},
      isShowProgress: false,
      mediaPayload: [],
      onSTTValue: null,
      currentTemplate: null,
      currentTemplateData: null,
      activetheme: null,
      isThemeLoaded: false,
      wlcomeModalVisible: false,
      currentTemplateHeading: void 0,
      isReconnecting: false,
      showBackButtonDialog: false,
      showTemplateBottomSheet: false,
      messageBottomSheet: null,
      isTTSenable: false,
      androidKeyboardPadding: 0
    };
  }
  lazyLaunchCamera = async (options, callback) => {
    try {
      const { launchCamera } = await import("react-native-image-picker");
      launchCamera(options, callback);
    } catch (error) {
      console.warn("Failed to load ImagePicker:", error);
      const errorResponse = {
        errorMessage: "Image picker not available",
        errorCode: "module_not_available",
        didCancel: false
      };
      callback(errorResponse);
    }
  };
  lazyDocumentPicker = async () => {
    try {
      const DocumentPickerModule = await import("@react-native-documents/picker");
      return DocumentPickerModule.default || DocumentPickerModule;
    } catch (error) {
      console.warn("Failed to load DocumentPicker:", error);
      return null;
    }
  };
  getDocumentPickerTypes = async () => {
    try {
      const DocumentPickerModule = await import("@react-native-documents/picker");
      const DocumentPicker = DocumentPickerModule.default || DocumentPickerModule;
      return DocumentPicker?.types || {};
    } catch (error) {
      console.warn("Failed to load DocumentPicker types:", error);
      return {
        images: "public.image",
        doc: "com.microsoft.word.doc",
        docx: "org.openxmlformats.wordprocessingml.document",
        plainText: "public.plain-text",
        pdf: "com.adobe.pdf",
        xls: "com.microsoft.excel.xls",
        xlsx: "org.openxmlformats.spreadsheetml.sheet",
        audio: "public.audio",
        video: "public.movie"
      };
    }
  };
  handleDocumentTypeSelection = async (typeCategory) => {
    try {
      const types = await this.getDocumentPickerTypes();
      let typeArray = [];
      switch (typeCategory) {
        case "images":
          typeArray = [types.images];
          break;
        case "documents":
          typeArray = [
            types.doc,
            types.docx,
            types.plainText,
            types.pdf,
            types.xls,
            types.xlsx,
            types.audio
          ];
          break;
        case "video":
          typeArray = [types.video];
          break;
        default:
          console.warn("Unknown document type category:", typeCategory);
          return;
      }
      this.onAttachItemClick(typeArray);
    } catch (error) {
      console.error("Error handling document type selection:", error);
    }
  };
  init = () => {
    if (!this.props.botConfig) {
      setTimeout(() => {
        try {
          if (this.props.navigation?.canGoBack?.()) {
            this.props.navigation?.goBack?.();
          } else {
            BackHandler2.exitApp();
          }
        } catch (error) {
          BackHandler2.exitApp();
        }
      }, 5e3);
      return;
    }
    console.log("this.props.botConfig ------>:", this.props.botConfig);
    const botClient = KoreBotClient6.getInstance();
    botClient.setAppState(APP_STATE2.ACTIVE);
    botClient.once(RTM_EVENT2.CONNECTING, () => {
      if (!this.state.messages || this.state.messages.length === 0) {
        this.setState({
          showLoader: true
        });
      }
    });
    botClient.on(RTM_EVENT2.ERROR, (data) => {
      hidePdfDownloadLoader();
      this.setIsBotResponseLoading(false);
      if (this.state.isReconnecting || !this.state.isThemeLoaded) {
        this.setState({
          isReconnecting: false,
          showLoader: false,
          // If the connection fails before branding is returned, allow the
          // default theme to render instead of leaving the chat blocked.
          isThemeLoaded: true
        });
      }
      let message = data?.message ? data?.message : "Connection to the bot failed. Please ensure your configuration is valid and try again.";
      this.showAlert("Alert", message, data?.isBack);
      return;
    });
    botClient.on(RTM_EVENT2.ON_OPEN, (data) => {
      console.log("-----> SUCCESS TO KORA BOT CONNECTED <------:", data);
      if (isMinimizedWindow) {
        if (!this.state.messages || this.state.messages.length === 0) {
          this.loadHistory();
        }
        isMinimizedWindow = false;
      }
      this.getThemeData();
      this.setBotClientListeners();
      if (!data?.isReconnectionAttempt) {
        if (this.props.route?.params?.postUtterance) {
          setTimeout(() => {
            if (this.props.route?.params?.postUtterance) {
              this.onSend({
                message: { text: this.props.route?.params?.postUtterance }
              });
            }
          }, 2e3);
        }
      }
      if (this.state.isReconnecting) {
        this.setState({
          isReconnecting: false
        });
      }
    });
    const isAlreadyConnected = typeof botClient.getConnectionState === "function" && botClient.getConnectionState() === CONNECTION_STATE.CONNECTED;
    if (isAlreadyConnected) {
      console.log("-----> KORA BOT ALREADY CONNECTED (RESUMING SESSION) <------");
      this.setState({
        showLoader: false,
        isThemeLoaded: true
      });
      this.setBotClientListeners();
      this.getThemeData();
      if (isMinimizedWindow) {
        if (!this.state.messages || this.state.messages.length === 0) {
          this.loadHistory();
        }
        isMinimizedWindow = false;
      }
    } else {
      botClient.initializeBotClient(this.props.botConfig, !isMinimizedWindow);
    }
  };
  showAlert = (title, message, isBack) => {
    const { current } = this.alertRef;
    if (current) {
      current?.showAlert?.(title, message, () => {
        if (isBack) {
          if (this.props.onHeaderActionsClick) {
            this.props.onHeaderActionsClick?.(HeaderIconsId.BACK);
          } else {
            this.onHeaderActionsClick(HeaderIconsId.BACK);
          }
        }
      });
    }
  };
  saveThemeData = async (data) => {
    try {
      if (!data || data?.length === 0) {
        await AsyncStorage3.removeItem(BRANDING_RESPONSE_FILE);
        console.log("KoreChat ============>>> Removed ThemeData Done");
      } else {
        const strData = JSON.stringify(data);
        await AsyncStorage3.setItem(BRANDING_RESPONSE_FILE, strData);
        console.log("KoreChat ============>>> saveThemeData Done");
      }
    } catch (error) {
      console.log("KoreChat saveThemeData error --->:", error);
    }
    const preTheme = this.state.activetheme;
    this.setState(
      {
        showLoader: false,
        activetheme: data
      },
      () => {
        if (!preTheme && data?.v3 && data?.v3?.welcome_screen?.show) {
          this.setState({
            wlcomeModalVisible: true
          });
        }
      }
    );
  };
  getThemeData = () => {
    this.themApi?.getThemeAPI(this.props.botConfig, (data) => {
      if (data?.v3) {
        if (data.v3.header?.buttons?.reconnect) {
          data.v3.header.buttons.reconnect.show = false;
        }
        if (this.props.fontFamily) {
          data.v3.body = data.v3.body || {};
          data.v3.body.font = data.v3.body.font || {};
          data.v3.body.font.family = this.props.fontFamily;
        }
        this.saveThemeData(data);
        this.setState({
          showLoader: false,
          themeData: data,
          isThemeLoaded: true
        });
      } else {
        let fallbackTheme = null;
        if (this.props.fontFamily) {
          fallbackTheme = {
            v3: {
              body: {
                font: {
                  family: this.props.fontFamily
                }
              }
            }
          };
        }
        this.saveThemeData(fallbackTheme);
        this.setState({
          showLoader: false,
          themeData: fallbackTheme || void 0,
          isThemeLoaded: true
        });
      }
    });
  };
  static append(currentMessages = [], messages) {
    if (!Array.isArray(messages)) {
      messages = [messages];
    }
    return messages.concat(currentMessages);
  }
  minimizeChat = () => {
    isMinimizedWindow = true;
    cachedChatMessages = this.state.messages || [];
    const botClient = KoreBotClient6.getInstance();
    botClient?.setCachedMessages?.(cachedChatMessages);
    botClient?.setMinimized?.(true);
    try {
      botClient?.sendEvent?.("minimize_button_event");
    } catch (error) {
      console.warn("Unable to send minimize event:", error);
    }
  };
  handleBackPress = () => {
    if (this.state.showBackButtonDialog) {
      this.handleDialogCancel();
      return true;
    }
    this.minimizeChat();
    try {
      if (this.props.navigation?.canGoBack?.()) {
        this.allowNavigation = true;
        this.props.navigation?.goBack?.();
      } else {
        BackHandler2.exitApp();
      }
    } catch (error) {
      BackHandler2.exitApp();
    }
    return true;
  };
  handleDialogCancel = () => {
    this.setState({ showBackButtonDialog: false });
    this.allowNavigation = false;
  };
  handleDialogClose = () => {
    isMinimizedWindow = false;
    cachedChatMessages = [];
    const botClient = KoreBotClient6.getInstance();
    botClient?.clearCachedMessages?.();
    botClient?.setMinimized?.(false);
    this.setState({ showBackButtonDialog: false });
    try {
      if (isAgentConnect) {
        botClient?.sendEvent?.("close_agent_chat");
      } else {
        botClient?.sendEvent?.("close_button_event");
      }
    } catch (error) {
      console.warn("Unable to send the close event:", error);
    }
    if (this.props.onClose) {
      this.props.onClose();
      return;
    }
    setTimeout(() => {
      try {
        if (this.props.navigation?.canGoBack?.()) {
          this.allowNavigation = true;
          this.props.navigation.goBack();
        } else {
          BackHandler2.exitApp();
        }
      } catch (error) {
        BackHandler2.exitApp();
      }
    }, 100);
  };
  handleDialogMinimize = () => {
    this.minimizeChat();
    this.setState({ showBackButtonDialog: false });
    setTimeout(() => {
      try {
        if (this.props.navigation?.canGoBack?.()) {
          this.allowNavigation = true;
          this.props.navigation.goBack();
        } else {
          BackHandler2.exitApp();
        }
      } catch (error) {
        BackHandler2.exitApp();
      }
    }, 100);
  };
  externalLinkHandler = (url, item) => {
    if (this.props.onExternalLinkClick) {
      this.props.onExternalLinkClick(url, item);
    }
  };
  syncExternalLinkHandler = () => {
    if (this.props.onExternalLinkClick) {
      registerExternalLinkHandler(this.externalLinkHandler);
    } else {
      unregisterExternalLinkHandler(this.externalLinkHandler);
    }
  };
  handleInstanceSessionReset = () => {
    clearModuleSessionState();
    if (this._isChatMounted) {
      this.setState({
        messages: [],
        quickReplies: [],
        isBotResponseLoading: false,
        showLoader: false,
        isReconnecting: false,
        showBackButtonDialog: false
      });
    }
  };
  componentDidMount() {
    this.syncExternalLinkHandler();
    if (this.props.fontFamily) {
      TEMPLATE_STYLE_VALUES.FONT_FAMILY = this.props.fontFamily;
    }
    const botClient = KoreBotClient6.getInstance();
    this._unsubscribeSessionReset = botClient?.onSessionReset?.(
      this.handleInstanceSessionReset
    );
    this._unsubscribeConn = NetInfo.addEventListener((state) => {
      const { isConnected } = state;
      if (!this.state.isNetConnected && isConnected) {
        setTimeout(() => {
          botClient.setIsNetworkAvailable(isConnected);
          botClient.checkSocketAndReconnect();
        }, 10);
      }
      this.setState({ isNetConnected: isConnected ? isConnected : false });
    });
    botClient.setSessionActive(true);
    if (isAndroid) {
      this.backHandler = BackHandler2.addEventListener("hardwareBackPress", this.handleBackPress);
    }
    const { text } = this.props;
    this.setisChatMounted(true);
    this.initLocale();
    this.setTextFromProp(text);
    this.stopTTS();
    const showEvent = Platform22.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    this.keyboardListener = Keyboard9.addListener(showEvent, (e) => {
      if (Platform22.OS === "android") {
        const keyboardHeight = e?.endCoordinates?.height || 0;
        if (keyboardHeight > 100) {
          this.currentKeyboardHeight = keyboardHeight;
          this.lastAndroidKeyboardHeight = keyboardHeight;
        }
        this.isKeyboardVisible = true;
        this.adjustAndroidKeyboardPadding(
          this.currentKeyboardHeight || keyboardHeight,
          this.currentContainerHeight
        );
      }
      setTimeout(() => this.scrollToBottom(true), 150);
    });
    const hideEvent = Platform22.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    this.keyboardHideListener = Keyboard9.addListener(hideEvent, () => {
      if (Platform22.OS === "android") {
        this.currentKeyboardHeight = 0;
        this.isKeyboardVisible = false;
        if (this.state.androidKeyboardPadding !== 0) {
          if (UIManager2.setLayoutAnimationEnabledExperimental) {
            UIManager2.setLayoutAnimationEnabledExperimental(true);
          }
          LayoutAnimation2.configureNext({
            duration: 150,
            update: { type: LayoutAnimation2.Types.easeInEaseOut }
          });
          this.setState({ androidKeyboardPadding: 0 });
        }
      }
      setTimeout(() => this.scrollToBottom(false), 100);
    });
    setTimeout(() => {
      this.init();
    }, 1e3);
  }
  clickedQuickReply = () => {
    this.refreshView();
  };
  componentWillUnmount() {
    unregisterExternalLinkHandler(this.externalLinkHandler);
    this._unsubscribeSessionReset?.();
    this._unsubscribeSessionReset = void 0;
    this.setisChatMounted(false);
    if (this.keyboardListener) {
      this.keyboardListener.remove();
    }
    if (this.keyboardHideListener) {
      this.keyboardHideListener.remove();
    }
    const botClient = KoreBotClient6.getInstance();
    botClient.removeAllListeners(RTM_EVENT2.CONNECTING);
    botClient.removeAllListeners(RTM_EVENT2.ON_OPEN);
    botClient.removeAllListeners(RTM_EVENT2.ON_MESSAGE);
    botClient.removeAllListeners(RTM_EVENT2.ON_ACK);
    botClient.removeAllListeners(RTM_EVENT2.ON_EVENTS);
    if (!isMinimizedWindow) {
      botClient?.disconnect();
      cachedChatMessages = [];
      botClient?.clearCachedMessages?.();
    }
    this.stopTTS();
  }
  componentDidUpdate(prevProps, prevState) {
    const { messages, text, inverted } = this.props;
    if (this.props.onExternalLinkClick !== prevProps.onExternalLinkClick) {
      this.syncExternalLinkHandler();
    }
    if (this.props.messages !== prevProps.messages) {
      this.setMessages(messages || []);
    }
    if (inverted === false && (messages?.length !== prevProps.messages?.length || this.state.messages?.length !== prevState.messages?.length)) {
      setTimeout(() => this.scrollToBottom(true), 150);
    }
    if (text !== prevProps.text) {
      this.setTextFromProp(text);
    }
    if (this.props.fontFamily !== prevProps.fontFamily && this.props.fontFamily) {
      if (this.state.themeData?.v3) {
        const updatedTheme = { ...this.state.themeData };
        updatedTheme.v3.body = updatedTheme.v3.body || {};
        updatedTheme.v3.body.font = updatedTheme.v3.body.font || {};
        updatedTheme.v3.body.font.family = this.props.fontFamily;
        this.setState({ themeData: updatedTheme });
      }
    }
    if (this.state.wlcomeModalVisible && !prevState.wlcomeModalVisible) {
      if (this.props.statusBarColor && isIOS) {
        const color = this.state.activetheme?.v3?.welcome_screen?.background?.color || "#4B4EDE";
        this.props.statusBarColor(color);
      }
    }
  }
  setBotClientListeners = () => {
    const botClient = KoreBotClient6.getInstance();
    botClient?.removeAllListeners(RTM_EVENT2.ON_ACK);
    botClient?.removeAllListeners(RTM_EVENT2.ON_EVENTS);
    botClient?.removeAllListeners(RTM_EVENT2.ON_MESSAGE);
    botClient?.on(RTM_EVENT2.ON_ACK, (data) => {
      if (data.type === "ack") {
      }
    });
    botClient?.on(RTM_EVENT2.ON_EVENTS, (data) => {
      if (data.type === "events") {
        this.setIsBotResponseLoading(data.message.type === "typing");
      }
    });
    botClient?.on(RTM_EVENT2.ON_MESSAGE, (data) => {
      if (data) {
        console.log("Bot Response Data ------->:", JSON.stringify(data, null, 2));
      }
      if (data.type === "ack") {
        console.log("Received ACK message, setting loading state");
        this.setIsBotResponseLoading(true);
        return;
      }
      this.setIsBotResponseLoading(false);
      this.processMessage(data);
      if (isAgentConnect) {
        KoreBotClient6.getInstance().sendEvent("message_read");
      }
      const quickReplies = this.isQuickReplies(data);
      if (quickReplies) {
        this.setState({
          quickReplies
        });
        this.clickedQuickReply();
      }
    });
  };
  onReconnect = () => {
    if (this.state.isReconnecting) {
      return;
    }
    this.setState({ isReconnecting: true }, () => {
      const botClient = KoreBotClient6.getInstance();
      try {
        Promise.resolve(botClient.reconnect(true, true)).catch(() => {
          this.setState({
            isReconnecting: false,
            showLoader: false
          });
        });
      } catch (error) {
        this.setState({
          isReconnecting: false,
          showLoader: false
        });
      }
    });
  };
  isQuickReplies = (data) => {
    if (data && data.message && data.message[0] && data.message[0].component && data.message[0].component.type === "template" && data.message[0].component.payload && data.message[0].component.payload.payload && data.message[0].component.payload.payload.template_type && data.message[0].component.payload.payload.template_type === TEMPLATE_TYPES.QUICK_REPLIES) {
      return data.message[0].component.payload.payload.quick_replies;
    }
    return null;
  };
  processMessage = (newMessages) => {
    let modifiedMessages = null;
    const itemId = getItemId();
    const incomingTemplateType = getTemplateType(newMessages?.message);
    if (incomingTemplateType === TEMPLATE_TYPES.PDF_DATA_RESPONSE) {
      if (!newMessages?.isHistory && !newMessages?.isFromHistory) {
        const pdfPayload = newMessages?.message?.[0]?.component?.payload?.payload || newMessages?.message?.[0]?.component?.payload;
        const msgId = newMessages?.messageId || newMessages?._id || itemId;
        downloadPdfDataResponse(pdfPayload, msgId, false);
      } else {
        hidePdfDownloadLoader(false);
      }
      return;
    }
    const isStreamChunk = newMessages?.sM === true && newMessages?.type === "bot_response";
    const streamText = isStreamChunk && newMessages?.message?.[0]?.component?.payload?.text;
    const endChunk = isStreamChunk && newMessages?.endChunk === true;
    const completeResponse = newMessages?.completeResponse;
    if (isStreamChunk && (streamText != null || endChunk)) {
      const messageId = newMessages.messageId;
      this.setMessages((prevMessages) => {
        const messages = prevMessages || [];
        const idx = messages.findIndex((m) => m.messageId === messageId && m.type === "bot_response");
        if (idx >= 0) {
          const prev = messages[idx];
          const prevPayload = prev?.message?.[0]?.component?.payload;
          const prevText = (prevPayload?.text ?? "") || "";
          const prevRawText = prev?._rawStreamText ?? prevText;
          const prevCInfo = prev?.message?.[0]?.cInfo;
          const prevBody = (prevCInfo?.body ?? "") || "";
          const accumulatedText = prevRawText + (streamText ?? "");
          const nextMessages = messages.slice();
          const nextMessage = { ...prev };
          const nextMsgEntry = nextMessage.message?.[0] ? { ...nextMessage.message[0] } : null;
          if (nextMsgEntry?.component?.payload) {
            nextMsgEntry.component = {
              ...nextMsgEntry.component,
              payload: { ...nextMsgEntry.component.payload, text: accumulatedText }
            };
            if (nextMsgEntry.cInfo) {
              nextMsgEntry.cInfo = { ...nextMsgEntry.cInfo, body: prevBody + (streamText ?? "") };
            }
            nextMessage.message = [nextMsgEntry];
            if (accumulatedText.includes(BUBBLE_BREAK_MARKER)) {
              const trailingAfterMarker = accumulatedText.slice(
                accumulatedText.lastIndexOf(BUBBLE_BREAK_MARKER) + BUBBLE_BREAK_MARKER.length
              );
              const splitParts = splitBotResponseOnBubbleBreak(nextMessage, {
                preserveStreamMessageId: true
              });
              if (splitParts.length > 0 && (splitParts.length > 1 || endChunk)) {
                const lastPart = splitParts[splitParts.length - 1];
                if (!endChunk && trailingAfterMarker.trim().length === 0) {
                  lastPart._rawStreamText = accumulatedText;
                } else {
                  delete lastPart._rawStreamText;
                }
                const reversedParts = [...splitParts].reverse();
                nextMessages.splice(idx, 1, ...reversedParts);
                return nextMessages;
              }
              if (!endChunk && splitParts.length === 1) {
                const displayPart = splitParts[0];
                displayPart._rawStreamText = accumulatedText;
                nextMessages[idx] = displayPart;
                return nextMessages;
              }
            }
            delete nextMessage._rawStreamText;
            nextMessages[idx] = nextMessage;
            return nextMessages;
          }
        }
        const streamHasContent = streamText != null && String(streamText).trim().length > 0 || endChunk && completeResponse != null && String(completeResponse).trim().length > 0;
        if (!streamHasContent) {
          return messages;
        }
        const rawInitialText = typeof streamText === "string" ? streamText : void 0;
        const initialParts = splitBotResponseOnBubbleBreak(
          { ...newMessages, itemId },
          { preserveStreamMessageId: true }
        ).reverse();
        if (initialParts.length === 0) {
          return messages;
        }
        if (!endChunk && rawInitialText && rawInitialText.includes(BUBBLE_BREAK_MARKER)) {
          const trailingAfterMarker = rawInitialText.slice(
            rawInitialText.lastIndexOf(BUBBLE_BREAK_MARKER) + BUBBLE_BREAK_MARKER.length
          );
          if (trailingAfterMarker.trim().length === 0) {
            initialParts[0]._rawStreamText = rawInitialText;
          }
        }
        return _KoreChat.append(messages, initialParts);
      });
      if (endChunk && completeResponse != null) {
        const ttsPayload = { ...newMessages, message: [{ component: { payload: { payload: { text: completeResponse }, text: completeResponse } } }] };
        setTimeout(() => this.textToSpeech(ttsPayload), 1e3);
      }
      return;
    }
    if (shouldIgnoreChatMessage(newMessages)) {
      return;
    }
    const hasRealAttachments = Array.isArray(newMessages?.message?.[0]?.component?.payload?.attachments) ? newMessages?.message?.[0]?.component?.payload?.attachments.length > 0 : newMessages?.message?.[0]?.component?.payload?.attachments && newMessages?.message?.[0]?.component?.payload?.attachments !== "attachments" && newMessages?.message?.[0]?.component?.payload?.attachments !== "postback" && newMessages?.message?.[0]?.component?.payload?.attachments !== "";
    if (hasRealAttachments) {
      let attachmentTemplate = {
        type: "user_message",
        message: [
          {
            type: TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE,
            component: {
              type: TEMPLATE_TYPES.USER_ATTACHEMENT_TEMPLATE,
              payload: newMessages?.message?.[0]?.component?.payload
            }
          }
        ]
      };
      modifiedMessages = [
        {
          ...attachmentTemplate,
          itemId
        }
      ];
    } else {
      modifiedMessages = splitBotResponseOnBubbleBreak({
        ...newMessages,
        itemId
      }).reverse();
    }
    if (modifiedMessages.length === 0) {
      return;
    }
    if (modifiedMessages.length === 1 && !newMessages?.message?.[0]?.component?.payload?.attachments) {
      let message = modifiedMessages[0];
      if (message.type === "bot_response" && this.isSliderView(message)) {
        this.setState({ showTemplateBottomSheet: true, messageBottomSheet: message });
        return;
      }
    }
    if (!newMessages?.message?.[0]?.component?.payload?.attachments && newMessages?.type === "bot_response") {
      if (newMessages.fromAgent == true) {
        isAgentConnect = true;
      } else {
        isAgentConnect = false;
      }
    }
    this.setMessages(_KoreChat.append(this.state.messages, modifiedMessages));
    if (this.props.inverted === false) {
      setTimeout(() => {
        this.scrollToBottom(true);
      }, 100);
    }
    if (!isStreamChunk) {
      setTimeout(() => {
        this.textToSpeech(newMessages);
      }, 1e3);
    }
  };
  stopTTS = async () => {
    if (!this.ttsModule || !this.isTTSAvailable) {
      return;
    }
    try {
      await this.ttsModule.stop();
    } catch (error) {
    }
  };
  initializeTTS = async () => {
    if (this.ttsModule && this.isTTSAvailable) {
      return;
    }
    try {
      const TTS = await LazyLoader.importModule(
        () => import("react-native-tts"),
        "tts"
      );
      if (!TTS || !TTS.speak) {
        throw new Error("TTS module or required methods not found");
      }
      try {
        await TTS.getInitStatus();
        this.isTTSAvailable = true;
      } catch (error) {
        this.isTTSAvailable = true;
      }
      this.ttsModule = TTS;
      try {
        await TTS.setDefaultRate(0.5);
        await TTS.setDefaultPitch(1);
        await TTS.setIgnoreSilentSwitch("ignore");
        await TTS.setDucking(false);
      } catch (configError) {
        console.warn("TTS: Configuration failed:", configError);
      }
    } catch (error) {
      console.error("TTS: Failed to initialize:", error);
      this.ttsModule = null;
      this.isTTSAvailable = false;
    }
  };
  cleanupTTS = async () => {
    if (!this.ttsModule) {
      return;
    }
    try {
      await this.ttsModule.stop();
    } catch (error) {
      console.warn("TTS: Error during cleanup:", error);
    }
    this.ttsModule = null;
    this.isTTSAvailable = false;
  };
  speakMessage = async (message) => {
    if (!this.ttsModule || !this.isTTSAvailable) {
      return;
    }
    try {
      const cleanMsg = typeof message === "string" ? message.replace(/<br\s*\/?>/gi, " ") : message;
      await this.ttsModule.speak(cleanMsg, {
        iosVoiceId: "com.apple.ttsbundle.Moira-compact",
        rate: 0.5,
        pitch: 1
      });
    } catch (error) {
      console.error("TTS: Speak failed:", error);
      try {
        const cleanMsg = typeof message === "string" ? message.replace(/<br\s*\/?>/gi, " ") : message;
        await this.ttsModule.speak(cleanMsg);
      } catch (fallbackError) {
        console.error("TTS: Fallback speak also failed:", fallbackError);
      }
    }
  };
  isSliderView = (message) => {
    return message.message && message.message[0] && message.message[0].component && message.message[0].component.type === "template" && message.message[0].component.payload && message.message[0].component.payload.payload && message.message[0].component.payload.payload.template_type && message.message[0].component.payload.payload.sliderView && (message.message[0].component.payload.payload.template_type === TEMPLATE_TYPES.OTP_TEMPLATE || message.message[0].component.payload.payload.template_type === TEMPLATE_TYPES.FEEDBACK_TEMPLATE || message.message[0].component.payload.payload.template_type === TEMPLATE_TYPES.RESET_PIN_TEMPLATE);
  };
  textToSpeech = (botResponse) => {
    if (!this.state.isTTSenable) {
      this.stopTTS();
      return;
    }
    if (botResponse.type === "bot_response") {
      let message;
      let component = botResponse.message[0].component;
      if (component?.payload?.payload?.speech_hint) {
        message = component?.payload?.payload?.speech_hint;
      } else {
        let tType = getTemplateType(botResponse.message);
        if (tType === TEMPLATE_TYPES.PDF_DATA_RESPONSE) {
          return;
        }
        if (shouldIgnoreChatMessage(botResponse)) {
          return;
        }
        const payload = component.payload?.payload || component?.payload;
        if (tType === TEMPLATE_TYPES.TEXT) {
          message = payload?.text;
          if (!message) {
            message = payload?.payload?.text;
            if (!message) {
              message = payload;
            }
          }
        } else {
          message = payload?.title || payload?.text || payload?.heading;
        }
      }
      if (message) {
        if (typeof message === "string" && message.includes("$navigationStart$")) {
          message = message.replace(/\$navigationStart\$(.*?)\$navigationEnd\$/gis, "").trim();
        }
        if (typeof message === "string") {
          message = sanitizeHtmlToPlainText(stripBubbleBreakMarker(message));
        }
        if (message) {
          this.speakMessage(message);
        }
      }
    }
  };
  initLocale = () => {
    LocalizationManager.initializeLocale(this.props.locale);
    this.setLocale(LocalizationManager.getLocale());
  };
  setLocale = (locale) => {
    this._locale = locale;
    LocalizationManager.setLocale(locale);
  };
  getLocalizedString = (key) => {
    return LocalizationManager.getLocalizedString(key);
  };
  setTextFromProp = (textProp) => {
    if (textProp !== void 0 && textProp !== this.state.text) {
      this.setState({ text: textProp });
    }
  };
  getTextFromProp = (fallback) => {
    if (this.props.text === null || this.props.text === void 0) {
      return fallback;
    }
    return this.props.text;
  };
  setMessages = (messagesOrUpdater) => {
    this.setState((prevState) => {
      let nextMessages = typeof messagesOrUpdater === "function" ? messagesOrUpdater(prevState.messages || []) : messagesOrUpdater;
      if (Array.isArray(nextMessages)) {
        nextMessages = nextMessages.filter(
          (m) => getTemplateType(m?.message) !== TEMPLATE_TYPES.PDF_DATA_RESPONSE && !shouldIgnoreChatMessage(m)
        );
      }
      historyMessages = nextMessages.length;
      cachedChatMessages = nextMessages;
      const botClient = KoreBotClient6.getInstance();
      botClient?.setCachedMessages?.(nextMessages);
      return { messages: nextMessages };
    });
  };
  getMessages = () => {
    const { inverted } = this.props;
    if (inverted === false) {
      return [...this.state.messages].reverse();
    }
    return this.state.messages;
  };
  setIsFirstLayout = (value) => {
    this._isFirstLayout = value;
  };
  getIsFirstLayout = () => {
    return this._isFirstLayout;
  };
  setIsTypingDisabled = (value) => {
    this.setState({
      typingDisabled: value
    });
  };
  getIsTypingDisabled = () => {
    return this.state.typingDisabled;
  };
  setIsBotResponseLoading = (value) => {
    this.setState({
      isBotResponseLoading: value
    });
  };
  getIsBotResponseLoading = () => {
    return this.state.isBotResponseLoading;
  };
  setisChatMounted = (value) => {
    this._isChatMounted = value;
  };
  getisChatMounted = () => {
    return this._isChatMounted;
  };
  scrollToBottom = (animated = true) => {
    if (this._messageContainerRef && this._messageContainerRef.current) {
      const { inverted } = this.props;
      if (!inverted) {
        this._messageContainerRef.current.scrollToEnd({ animated });
      } else {
        this._messageContainerRef.current.scrollToOffset({
          offset: 0,
          animated
        });
      }
    }
  };
  renderMessages = () => {
    const { messagesContainerStyle, ...messagesContainerProps } = this.props;
    return /* @__PURE__ */ React114.createElement(View97, { style: [messagesContainerStyle, { flex: 1 }] }, /* @__PURE__ */ React114.createElement(
      MessageContainer,
      {
        ...messagesContainerProps,
        onListItemClick: this.onListItemClick,
        onSendText: this.onSendPlainText,
        invertibleScrollViewProps: this.invertibleScrollViewProps,
        messages: this.getMessages(),
        forwardRef: this._messageContainerRef,
        isTyping: this.props.isTyping || this.state.isBotResponseLoading,
        onDragList: this.props.onDragList,
        onHistoryLoaded: this.onHistoryLoaded
      }
    ), this.state.messageBottomSheet && this.state.showTemplateBottomSheet && this.renderTemplateBottomSheet(), this.renderChatFooter());
  };
  renderTemplateBottomSheet = () => {
    let message = this.state.messageBottomSheet;
    let isShow = this.state.showTemplateBottomSheet;
    if (!message)
      return /* @__PURE__ */ React114.createElement(React114.Fragment, null);
    return /* @__PURE__ */ React114.createElement(
      TemplateBottomSheet,
      {
        isShow: isShow && message,
        messageId: message.messageId,
        payload: message.message[0].component.payload.payload,
        templateType: message.message[0].component.payload.payload.template_type,
        onListItemClick: this.onListItemClick,
        onSliderClosed: () => {
          this.setState({ showTemplateBottomSheet: false });
        },
        templateInjection: this.props.templateInjection
      }
    );
  };
  onSendPlainText = (message) => {
    this.onSendText({ text: message });
  };
  getAttachmentPayload = (msz) => {
    let fileNames = msz;
    this.state?.mediaPayload.map((media) => {
      let ext = getDrawableByExt(this.getFileType(media?.fileName));
      let fileName = media?.fileName;
      if (fileName?.length > MAX_FILE_NAME_LENGTH) {
        fileName = fileName?.slice(
          fileName.length - MAX_FILE_NAME_LENGTH,
          fileName.length
        );
      }
      fileNames = fileNames + "\n" + ext + " " + fileName + "\n";
    });
    return {
      message: { text: fileNames },
      data: this.state?.mediaPayload,
      data_type: "attachments"
    };
  };
  onSendText = (message, shouldResetInputToolbar = true, data_type = "") => {
    Keyboard9.dismiss();
    this.stopTTS();
    if (this.props.onSend) {
      this.props.onSend(message.text, data_type);
      if (shouldResetInputToolbar) {
        this.resetInputToolbar();
      }
    } else {
      let data;
      if (this.state?.mediaPayload?.length > 0) {
        let payload = this.getAttachmentPayload(message.text);
        this.setState({
          mediaPayload: []
        });
        this.onSend({
          message: payload.message,
          data: payload.data,
          shouldResetInputToolbar,
          data_type: payload.data_type
        });
      } else {
        this.onSend({
          message,
          data,
          shouldResetInputToolbar,
          data_type
        });
      }
    }
  };
  renderQuickRepliesView = (props) => {
    const itemClick = (item) => {
      this.computePostBack(item, TEMPLATE_TYPES.QUICK_REPLIES);
    };
    if (this.props?.renderQuickRepliesView) {
      return this.props.renderQuickRepliesView({ ...props, itemClick });
    }
    return /* @__PURE__ */ React114.createElement(QuickReplies, { ...props, itemClick });
  };
  renderMediaView = (props) => {
    if (this.props.renderMediaView) {
      return this.props.renderMediaView(this.state.mediaPayload || []);
    }
    return this.renderInternalMediaView();
  };
  getFileType = (fileName) => {
    if (!fileName) {
      return "";
    }
    try {
      let fileType = fileName?.slice(
        fileName?.lastIndexOf(".") + 1,
        fileName?.length
      );
      return fileType?.toLowerCase?.()?.trim?.();
    } catch (error) {
    }
    return "";
  };
  renderInternalMediaView = () => {
    const media = this.state.mediaPayload || [];
    if (media?.length === 0) {
      return /* @__PURE__ */ React114.createElement(React114.Fragment, null);
    }
    return /* @__PURE__ */ React114.createElement(ScrollView5, { horizontal: true }, /* @__PURE__ */ React114.createElement(View97, { style: styles89.media_main }, media?.map((m, index) => {
      let fileType = this.getFileType(m?.fileName);
      return /* @__PURE__ */ React114.createElement(View97, { key: index + "", style: styles89.media_sub1 }, /* @__PURE__ */ React114.createElement(
        TouchableOpacity50,
        {
          onPress: () => {
            if (!m?.fileId) {
              this.fileUploadQueue?.removeFromQueue(m);
            }
            const filterList = this.state.mediaPayload.filter(
              (m2) => m2.id !== m.id
            );
            this.setState({
              mediaPayload: filterList
            });
          },
          style: styles89.close_icon_main
        },
        /* @__PURE__ */ React114.createElement(
          SvgIcon,
          {
            name: "HeaderClose",
            width: normalize(10),
            height: normalize(10),
            color: "#697586"
          }
        )
      ), /* @__PURE__ */ React114.createElement(View97, { style: { marginTop: 6 } }, imageFilesTypes2.includes(fileType) ? renderImage({
        image: m?.uri,
        iconShape: null,
        iconSize: null,
        width: 50,
        height: 50
      }) : /* @__PURE__ */ React114.createElement(FileIcon, { fileType, size: 45 }), !m?.status && /* @__PURE__ */ React114.createElement(View97, { style: styles89.progress_main }, /* @__PURE__ */ React114.createElement(
        Progress.Circle,
        {
          progress: m?.progress / 100 || 0,
          size: 33,
          thickness: 3,
          color: Color_default.red
        }
      ))));
    })));
  };
  clearQuickReplies = () => {
    if (this.state?.quickReplies?.length !== 0) {
      this.setState({
        quickReplies: []
      });
    }
  };
  onSend = ({
    message = {
      text: ""
    },
    data = void 0,
    shouldResetInputToolbar = true,
    data_type = "",
    isDisplayUserMessage = true
  } = {}) => {
    Keyboard9.dismiss();
    this.clearQuickReplies();
    if (shouldResetInputToolbar === true) {
      this.setIsTypingDisabled(true);
      this.resetInputToolbar();
    }
    this.setIsBotResponseLoading(true);
    if (this.props.onSend) {
      this.props.onSend(message.text, data_type);
    } else {
      var messageData = KoreBotClient6.getInstance()?.sendMessage(
        message.text,
        data,
        data_type === "attachments" ? data_type : void 0
      );
      if (isDisplayUserMessage) {
        setTimeout(() => {
          this.scrollToBottom(true);
        }, 100);
        this.processMessage(messageData);
      }
    }
    if (shouldResetInputToolbar === true) {
      setTimeout(() => {
        if (this.getisChatMounted() === true) {
          this.setIsTypingDisabled(false);
        }
      }, 100);
    }
  };
  resolveRouteNameFromUrl = (url) => {
    if (!url) {
      return "";
    }
    let target = url;
    if (target.includes("://")) {
      const parts = target.split("://");
      target = (parts[1] || "").split("?")[0].replace(/^\/+|\/+$/g, "");
    } else if (target.startsWith("/")) {
      target = target.slice(1).split("?")[0];
    }
    return target;
  };
  handleInternalAppNavigation = (item = {}, template_type = "") => {
    const navUrl = item?.navigationUrl || item?.url || item?.route || item?.actionUrl || item?.LinkUrl || item?.linkUrl || item?.linkurl || item?.routeName || "";
    this.allowNavigation = true;
    this.minimizeChat();
    if (this.props.onAppNavigation) {
      try {
        this.props.onAppNavigation(navUrl, item);
      } catch (err) {
        console.warn("onAppNavigation callback error:", err);
      }
      return;
    }
    if (!navUrl) {
      this.computePostBack(item, template_type);
      return;
    }
    if (navUrl.includes("://")) {
      Linking5.canOpenURL(navUrl).then((supported) => {
        if (supported) {
          Linking5.openURL(navUrl).catch((err) => {
            console.warn("Linking error for navUrl:", navUrl, err);
            if (this.props.navigation?.navigate) {
              const routeName = this.resolveRouteNameFromUrl(navUrl);
              try {
                this.allowNavigation = true;
                this.props.navigation.navigate(routeName, {
                  data: item,
                  navigationUrl: navUrl
                });
              } catch (e) {
                console.warn("Fallback navigation failed:", e);
              }
            }
          });
        } else if (this.props.navigation?.navigate) {
          const routeName = this.resolveRouteNameFromUrl(navUrl);
          this.allowNavigation = true;
          this.props.navigation.navigate(routeName, { data: item, navigationUrl: navUrl });
        }
      }).catch((err) => {
        console.warn("Linking error for navUrl:", navUrl, err);
        if (this.props.navigation?.navigate) {
          const routeName = this.resolveRouteNameFromUrl(navUrl);
          try {
            this.allowNavigation = true;
            this.props.navigation.navigate(routeName, { data: item, navigationUrl: navUrl });
          } catch (e) {
            console.warn("Fallback navigation failed:", e);
          }
        }
      });
      return;
    }
    if (this.props.navigation?.navigate) {
      const routeName = this.resolveRouteNameFromUrl(navUrl);
      if (routeName) {
        try {
          this.allowNavigation = true;
          this.props.navigation.navigate(routeName, { data: item, navigationUrl: navUrl });
          return;
        } catch (e) {
          console.warn("Direct navigation attempt failed:", e);
        }
      }
    }
  };
  computePostBack = (item = {}, template_type = "") => {
    if (!item) {
      return;
    }
    let type = item?.type || item?.content_type || "";
    switch (type) {
      case "clientCall":
        break;
      case "notification_action":
        break;
      case "postback":
      case "text":
      case "dateTime":
      case "person":
        let message = item?.utterance?.trim() || item?.title?.value?.trim() || item?.title?.trim() || item?.message?.trim();
        if (template_type === TEMPLATE_TYPES.QUICK_REPLIES) {
          if (item?.renderMsg) {
            message = item?.renderMsg;
          }
          if (item?.payload !== void 0 && item?.payload !== null) {
            message = typeof item.payload === "string" ? item.payload : item.payload?.name ?? message;
          }
        }
        let data_type = "";
        let data;
        let pArray = item?.payload && typeof item?.payload === "string" ? item?.payload?.split(":") : void 0;
        if (pArray?.length === 2) {
          data_type = pArray[0].trim();
        } else {
        }
        data = item;
        if (template_type === TEMPLATE_TYPES.MULTI_SELECT_TEMPLATE) {
          message = item?.message;
          data = {
            payload: item?.payload
          };
        }
        this.onSend({ message: { text: message }, data, data_type });
        break;
      case "web_url":
      case "url": {
        const targetUrl = item?.url || item?.link || item?.redirectUrl?.mob || item?.redirectUrl?.dweb || item?.value || "";
        if (targetUrl && typeof targetUrl === "string") {
          handleExternalLinkPress(targetUrl, {
            ...item,
            template_type,
            source: "template_button"
          });
        }
        break;
      }
      case "action":
        break;
      case "bot_msz":
        if (item?.message && item?.payload) {
          this.onSend({
            message: { text: item?.message },
            data: item?.payload,
            data_type: type
          });
        }
        break;
      default:
        if (typeof item === "string") {
          if (template_type == TEMPLATE_TYPES.IMAGE_MESSAGE) {
            handleExternalLinkPress(item, {
              template_type,
              source: "image_message"
            });
          } else {
            this.onSend({ message: { text: item } });
          }
        }
    }
  };
  onListItemClick = (template_type, item, isFromViewMore, theme) => {
    if (template_type === TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE || template_type === TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE) {
      this.minimizeChat();
    }
    if (this.props.onListItemClick) {
      let onClick = this.props.onListItemClick(
        template_type,
        item,
        isFromViewMore,
        theme
      );
      if (KORA_ITEM_CLICK !== onClick) {
        return;
      }
    }
    switch (template_type) {
      case TEMPLATE_TYPES.BUTTON:
      case TEMPLATE_TYPES.CARD_TEMPLATE:
      case TEMPLATE_TYPES.TABLE_LIST_TEMPLATE:
      case TEMPLATE_TYPES.ADVANCED_MULTI_SELECT_TEMPLATE:
      case TEMPLATE_TYPES.MULTI_SELECT_TEMPLATE:
      case TEMPLATE_TYPES.RADIO_OPTION_TEMPLATE:
      case TEMPLATE_TYPES.DROPDOWN_TEMPLATE:
      case TEMPLATE_TYPES.FEEDBACK_TEMPLATE:
      case TEMPLATE_TYPES.FORM_TEMPLATE:
      case TEMPLATE_TYPES.CLOCK_TEMPLATE:
      case TEMPLATE_TYPES.OTP_TEMPLATE:
      case TEMPLATE_TYPES.RESET_PIN_TEMPLATE:
      case TEMPLATE_TYPES.LISTWIDGET_TEMPLATE:
      case TEMPLATE_TYPES.IMAGE_MESSAGE:
      case TEMPLATE_TYPES.DIGITALFORM_TEMPLATE:
        if (!isFromViewMore) {
          this.computePostBack(item, template_type);
        }
        break;
      case TEMPLATE_TYPES.PDF_DOWNLOAD_TEMPLATE:
        if (!isFromViewMore) {
          const title = item?.title?.trim() || "";
          const msgToSend = typeof item?.payload === "string" && item.payload.trim().length > 0 ? item.payload.trim() : `DD_Download, ${title}`;
          this.onSend({
            message: { text: msgToSend },
            data: msgToSend,
            data_type: "postback",
            isDisplayUserMessage: false
          });
        }
        break;
      case TEMPLATE_TYPES.CUSTOM_TEMPLATE_DISPLAY_CLAIMS:
        if (!isFromViewMore) {
          const rawClaimNumber = typeof item === "string" ? item : item?.claimNumber || item?.payload || "";
          const cleanClaimNumber = String(rawClaimNumber).replace(/^More details for\s*/i, "").replace(/^#/, "").trim();
          const msgToSend = `More details for ${cleanClaimNumber}`;
          if (cleanClaimNumber) {
            this.onSend({
              message: { text: msgToSend },
              data: msgToSend,
              isDisplayUserMessage: true
            });
          }
        }
        break;
      case TEMPLATE_TYPES.INTERNAL_APP_NAVIGATION_TEMPLATE:
      case TEMPLATE_TYPES.CLAIM_MORE_DETAILS_TEMPLATE:
        if (!isFromViewMore) {
          this.handleInternalAppNavigation(item, template_type);
        }
        break;
      case TEMPLATE_TYPES.ADVANCED_LIST_TEMPLATE:
        if (!isFromViewMore) {
          this.computePostBack(item, template_type);
        } else {
          console.log("item ------->:", item);
        }
        break;
      case TEMPLATE_TYPES.LIST_VIEW_TEMPLATE:
        if (!isFromViewMore) {
          this.computePostBack(item, template_type);
        } else if (isFromViewMore) {
          Keyboard9.dismiss();
          const dataPayload = [
            {
              title: "Tab1",
              list: item?.Tab1,
              isChecked: true
            },
            {
              title: "Tab2",
              list: item?.Tab2,
              isChecked: false
            }
          ];
          this.setState(
            {
              currentTemplate: TEMPLATE_TYPES.LIST_VIEW_TEMPLATE,
              currentTemplateData: dataPayload,
              currentTemplateHeading: item?.heading,
              showSeeMoreModal: true
            }
          );
        }
        break;
      case TEMPLATE_TYPES.ARTICLE_TEMPLATE:
        this.setState(
          {
            currentTemplate: template_type,
            currentTemplateData: item,
            themeData: theme,
            showSeeMoreModal: true
          }
        );
        break;
      case TEMPLATE_TYPES.LIST_TEMPLATE:
      case TEMPLATE_TYPES.CAROUSEL_TEMPLATE:
        this.computePostBack(item, template_type);
        break;
      case TEMPLATE_TYPES.TABLE_TEMPLATE:
        let viewMoreObj = {
          template_type,
          payload: item,
          isFromViewMore,
          theme
        };
        this.setState({ modalVisible: true, viewMoreObj });
        break;
      case TEMPLATE_TYPES.DATE_RANGE_TEMPLATE:
        if (item?.startDate && item?.endDate) {
          let textItem = this.getDateRangeText(item);
          if (textItem) {
            this.computePostBack(textItem, template_type);
          }
        }
        break;
      case TEMPLATE_TYPES.DATE_TEMPLATE:
        if (item?.currentDate) {
          this.computePostBack(item?.currentDate, template_type);
        }
        break;
    }
  };
  getDateRangeText(item) {
    if (!item?.startDate || !item?.endDate) {
      return void 0;
    }
    try {
      return item.startDate + " to " + item.endDate;
    } catch (error) {
      console.log("getDateRangeText Error ----->:", error);
    }
    return void 0;
  }
  resetInputToolbar = () => {
    if (this.textInput) {
      this.textInput.clear?.();
      this.textInput.blur?.();
    }
    this.notifyInputTextReset();
    this.setState({
      text: ""
    });
  };
  onInputSizeChanged = (_size) => {
    if (this.state.composerHeight !== _size.height) {
      if (Platform22.OS === "android" && UIManager2.setLayoutAnimationEnabledExperimental) {
        UIManager2.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation2.configureNext({
        duration: 150,
        update: {
          type: LayoutAnimation2.Types.easeInEaseOut
        }
      });
      this.setState({ composerHeight: _size.height });
      if (this._messageContainerRef && this._messageContainerRef.current) {
        setTimeout(() => {
          this.scrollToBottom(true);
        }, 50);
      }
    }
  };
  onInputTextChanged = (text) => {
    if (isAgentConnect == true) {
      if (text.length == 0) {
        console.log("stop_typing");
        KoreBotClient6.getInstance()?.sendEvent("stop_typing", false);
      } else {
        console.log("typing");
        KoreBotClient6.getInstance()?.sendEvent("typing", false);
      }
    }
    if (this.getIsTypingDisabled()) {
      return;
    }
    if (this.props.onInputTextChanged) {
      this.props.onInputTextChanged(text);
    }
    if (this.props.renderSuggestionsView) {
      this.props.renderSuggestionsView(text);
    }
    if (this.props.text === null || this.props.text === void 0) {
      this.setState({ text });
    }
  };
  notifyInputTextReset = () => {
    if (this.props.onInputTextChanged) {
      this.props.onInputTextChanged("");
    }
  };
  onInitialLayoutViewLayout = (e) => {
    const { layout } = e.nativeEvent;
    if (layout.height <= 0) {
      return;
    }
    this.initialContainerHeight = Math.max(
      this.initialContainerHeight || 0,
      layout.height
    );
    this.currentContainerHeight = layout.height;
    this.notifyInputTextReset();
    const initialText = this.props.initialText || "";
    this.setState({
      isInitialized: true,
      text: this.getTextFromProp(initialText)
    });
  };
  adjustAndroidKeyboardPadding = (keyboardHeight, currentHeight) => {
    if (Platform22.OS !== "android" || this.props.isKeyboardInternallyHandled === false) {
      return;
    }
    if (!keyboardHeight) {
      if (this.state.androidKeyboardPadding !== 0) {
        this.setState({ androidKeyboardPadding: 0 });
      }
      return;
    }
    const windowHeight = Dimensions36.get("window").height;
    const initialH = this.initialContainerHeight && this.initialContainerHeight > 0 ? this.initialContainerHeight : windowHeight;
    const currH = currentHeight || initialH;
    const amountAlreadyShrunk = Math.max(0, initialH - currH);
    const bottomOffset = this.props.bottomOffset || 0;
    let neededPadding = 0;
    if (amountAlreadyShrunk >= keyboardHeight - 15) {
      neededPadding = 0;
    } else {
      neededPadding = Math.max(
        0,
        Math.round(
          keyboardHeight + (this.currentBottomInset || 0) + 4 - amountAlreadyShrunk - bottomOffset
        )
      );
    }
    if (this.state.androidKeyboardPadding !== neededPadding) {
      if (UIManager2.setLayoutAnimationEnabledExperimental) {
        UIManager2.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation2.configureNext({
        duration: 200,
        update: { type: LayoutAnimation2.Types.easeInEaseOut }
      });
      this.setState({ androidKeyboardPadding: neededPadding }, () => {
        setTimeout(() => this.scrollToBottom(true), 100);
      });
    }
  };
  onMainViewLayout = (e) => {
    const height = e?.nativeEvent?.layout?.height;
    if (height && height > 0) {
      this.currentContainerHeight = height;
      if (!this.isKeyboardVisible) {
        this.initialContainerHeight = Math.max(
          this.initialContainerHeight || 0,
          height
        );
      } else if (Platform22.OS === "android") {
        this.adjustAndroidKeyboardPadding(this.currentKeyboardHeight, height);
      }
    }
    if (this.getIsFirstLayout() === true) {
      this.setIsFirstLayout(false);
    }
  };
  isMediaAddedToSend = () => {
    let list = this.state?.mediaPayload?.filter((media) => media?.status);
    return list?.length > 0 || false;
  };
  onSpeakerClicked = (_isSpeech) => {
    this.setState(
      {
        isTTSenable: _isSpeech
      },
      () => {
        if (this.state.isTTSenable) {
          this.initializeTTS();
        } else {
          this.cleanupTTS();
        }
      }
    );
  };
  onInputFocus = (e) => {
    if (this.props.textInputProps?.onFocus) {
      this.props.textInputProps.onFocus(e);
    }
    if (Platform22.OS === "android" && this.props.isKeyboardInternallyHandled !== false) {
      this.isKeyboardVisible = true;
      const kbHeight = this.currentKeyboardHeight > 0 ? this.currentKeyboardHeight : this.lastAndroidKeyboardHeight || Math.round(Dimensions36.get("window").height * 0.36);
      this.adjustAndroidKeyboardPadding(kbHeight, this.currentContainerHeight);
      setTimeout(() => this.scrollToBottom(true), 120);
    }
  };
  onInputBlur = (e) => {
    if (this.props.textInputProps?.onBlur) {
      this.props.textInputProps.onBlur(e);
    }
  };
  renderInputToolbar = () => {
    const inputToolbarProps = {
      ...this.props,
      alwaysShowSend: this.props.alwaysShowSend !== void 0 ? this.props.alwaysShowSend : true,
      text: this.getTextFromProp(this.state.text),
      composerHeight: Math.max(
        this.props.minComposerHeight || 0,
        this.state.composerHeight
      ),
      onSend: this.onSendText,
      onInputSizeChanged: this.onInputSizeChanged,
      onTextChanged: this.onInputTextChanged,
      onSpeakerClicked: this.onSpeakerClicked,
      isTTSenable: this.state.isTTSenable,
      textInputProps: {
        ...this.props.textInputProps,
        ref: (textInput) => this.textInput = textInput,
        maxLength: this.props.maxInputLength || MAX_INPUT_TEXT_LENGTH,
        onFocus: this.onInputFocus,
        onBlur: this.onInputBlur
      },
      quick_replies: this.state.quickReplies,
      renderQuickRepliesView: this.renderQuickRepliesView,
      renderMediaView: this.renderMediaView,
      isMediaAddedToSend: this.isMediaAddedToSend(),
      isMediaLoading: this.state?.mediaPayload.length > 0 || false,
      onSTTValue: (value) => {
        this.setState({
          onSTTValue: value
        });
      },
      onSendSTTClick: (isOnlyClearSTT) => {
        if (!isOnlyClearSTT) {
          this.onSend({ message: { text: this.state.onSTTValue } });
        }
        this.setState({
          onSTTValue: null
        });
      },
      onAttachedItemClick: () => {
        if (this.state?.mediaPayload.length >= MAX_SOURCE_LIMIT) {
          this.showCustomToast(
            "You can upload only " + MAX_SOURCE_LIMIT + (MAX_SOURCE_LIMIT > 1 ? " files" : " file")
          );
          return;
        }
        Keyboard9.dismiss();
        this.setState({ showAttachmentModal: true });
      },
      onMenuItemClick: (menuItems) => {
        console.log("menuItems ------->:", menuItems);
        Keyboard9.dismiss();
        this.setState({
          menuItems
        });
      }
    };
    if (this.props.renderInputToolbar) {
      return this.props.renderInputToolbar(inputToolbarProps);
    }
    return /* @__PURE__ */ React114.createElement(InputToolbar, { ...inputToolbarProps });
  };
  renderChatFooter = () => {
    if (this.props.renderChatFooter) {
      return this.props.renderChatFooter();
    }
    return null;
  };
  renderLoading = () => {
    if (this.props.renderLoading) {
      return this.props.renderLoading();
    }
    return this.renderLoader();
  };
  renderTypingIndicator = () => {
    let isTypingIndicator = this.state.isBotResponseLoading;
    if (this.props.renderTypingIndicator) {
      return this.props.renderTypingIndicator({
        ...this.props,
        isTypingIndicator
      });
    }
    return /* @__PURE__ */ React114.createElement(TypingIndicator, { isTypingIndicator });
  };
  renderSTTview(value) {
    if (!value) {
      return /* @__PURE__ */ React114.createElement(React114.Fragment, null);
    }
    return /* @__PURE__ */ React114.createElement(View97, { style: styles89.stt_main }, /* @__PURE__ */ React114.createElement(View97, null, /* @__PURE__ */ React114.createElement(Text73, { numberOfLines: 0, style: styles89.stt_text }, value)));
  }
  refreshView = () => {
    this.resetInputToolbar();
  };
  getViewMoreView() {
    let viewMoreObj = this.state.viewMoreObj;
    if (!viewMoreObj || !viewMoreObj.payload || !viewMoreObj.template_type) {
      return /* @__PURE__ */ React114.createElement(React114.Fragment, null);
    }
    switch (viewMoreObj.template_type) {
      case TEMPLATE_TYPES.TABLE_TEMPLATE:
        return /* @__PURE__ */ React114.createElement(
          TableTemplate,
          {
            payload: viewMoreObj.payload,
            isFromViewMore: true,
            theme: viewMoreObj?.theme
          }
        );
    }
    return /* @__PURE__ */ React114.createElement(React114.Fragment, null);
  }
  openFullScreenDialog = () => {
    const { modalVisible } = this.state;
    return /* @__PURE__ */ React114.createElement(
      Modal9,
      {
        animationType: "slide",
        transparent: true,
        visible: modalVisible,
        onRequestClose: () => {
          this.setState({ modalVisible: false });
        }
      },
      /* @__PURE__ */ React114.createElement(View97, { style: styles89.modalContainer }, /* @__PURE__ */ React114.createElement(View97, { style: styles89.modalContent }, /* @__PURE__ */ React114.createElement(View97, { style: styles89.m_con2 }, /* @__PURE__ */ React114.createElement(
        TouchableOpacity50,
        {
          style: styles89.close_btn_con,
          onPress: () => this.setState({ modalVisible: false, viewMoreObj: void 0 })
        },
        /* @__PURE__ */ React114.createElement(Text73, { style: styles89.close_btn_txt }, "X")
      )), /* @__PURE__ */ React114.createElement(View97, { style: styles89.m_main_con }, this.getViewMoreView())))
    );
  };
  renderAttachedBottomSheet() {
    return /* @__PURE__ */ React114.createElement(
      Modal9,
      {
        visible: this.state.showAttachmentModal || false,
        animationType: "slide",
        transparent: true,
        onRequestClose: () => {
          this.setState({ showAttachmentModal: false });
        }
      },
      /* @__PURE__ */ React114.createElement(View97, { style: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0, 0, 0, 0.5)"
      } }, /* @__PURE__ */ React114.createElement(View97, { style: {
        backgroundColor: "#fff",
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10
      } }, /* @__PURE__ */ React114.createElement(View97, { style: {
        width: 40,
        height: 4,
        backgroundColor: "#ccc",
        borderRadius: 2,
        alignSelf: "center",
        marginBottom: 20
      } }), /* @__PURE__ */ React114.createElement(
        TouchableOpacity50,
        {
          style: {
            position: "absolute",
            top: 10,
            right: 10,
            width: 30,
            height: 30,
            borderRadius: 15,
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1
          },
          onPress: () => {
            this.setState({ showAttachmentModal: false });
          }
        },
        /* @__PURE__ */ React114.createElement(
          SvgIcon,
          {
            name: "HeaderClose",
            width: normalize(20),
            height: normalize(20),
            color: "#697586"
          }
        )
      ), this.renderAssetPopupComponent()))
    );
  }
  renderMenuBottomSheet() {
    const shouldShowModal = Array.isArray(this.state.menuItems) && this.state.menuItems.length > 0;
    return /* @__PURE__ */ React114.createElement(
      Modal9,
      {
        visible: shouldShowModal,
        animationType: "slide",
        transparent: true,
        onRequestClose: () => {
          this.setState({ menuItems: void 0 });
        }
      },
      /* @__PURE__ */ React114.createElement(
        TouchableWithoutFeedback3,
        {
          onPress: () => {
            this.setState({ menuItems: void 0 });
          }
        },
        /* @__PURE__ */ React114.createElement(
          View97,
          {
            style: {
              flex: 1,
              justifyContent: "flex-end",
              backgroundColor: "rgba(0, 0, 0, 0.5)"
            }
          },
          /* @__PURE__ */ React114.createElement(
            TouchableWithoutFeedback3,
            {
              onPress: () => {
              }
            },
            /* @__PURE__ */ React114.createElement(
              View97,
              {
                style: {
                  minHeight: 300,
                  backgroundColor: "#fff",
                  padding: 20,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: -2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,
                  maxHeight: "75%"
                }
              },
              /* @__PURE__ */ React114.createElement(
                View97,
                {
                  style: {
                    width: 40,
                    height: 4,
                    backgroundColor: "#ccc",
                    borderRadius: 2,
                    alignSelf: "center",
                    marginBottom: 20
                  }
                }
              ),
              /* @__PURE__ */ React114.createElement(
                TouchableOpacity50,
                {
                  style: {
                    position: "absolute",
                    top: 10,
                    right: 10,
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 1
                  },
                  onPress: () => {
                    this.setState({ menuItems: void 0 });
                  }
                },
                /* @__PURE__ */ React114.createElement(
                  SvgIcon,
                  {
                    name: "HeaderClose",
                    width: normalize(20),
                    height: normalize(20),
                    color: "#697586"
                  }
                )
              ),
              /* @__PURE__ */ React114.createElement(
                Text73,
                {
                  style: {
                    fontSize: 18,
                    fontWeight: "bold",
                    marginBottom: 20,
                    textAlign: "left",
                    color: "#333",
                    fontFamily: this.state.themeData?.v3?.body?.font?.family || "Inter"
                  }
                },
                "Menu"
              ),
              this.renderMenuPopupComponent()
            )
          )
        )
      )
    );
  }
  renderSeeMorePopupComponent() {
    const bubbleTheme = getBubbleTheme(this.state.themeData);
    switch (this.state.currentTemplate) {
      case TEMPLATE_TYPES.LIST_VIEW_TEMPLATE:
        const data = this.state.currentTemplateData;
        const selectedItem = data?.filter((d) => d?.isChecked);
        return /* @__PURE__ */ React114.createElement(View97, null, /* @__PURE__ */ React114.createElement(View97, null, this.state?.currentTemplateHeading && /* @__PURE__ */ React114.createElement(View97, { style: styles89.sub_container_title1 }, /* @__PURE__ */ React114.createElement(Text73, { style: [styles89.displayTextHeaderStyle, { fontWeight: 600 }] }, this.state?.currentTemplateHeading)), /* @__PURE__ */ React114.createElement(View97, { style: { flexDirection: "row" } }, data?.map((tab, index) => {
          return /* @__PURE__ */ React114.createElement(
            TouchableOpacity50,
            {
              onPress: () => {
                if (tab?.isChecked) {
                  return;
                }
                let dataList = this.state.currentTemplateData.map(
                  (item, itemIndex) => {
                    if (index === itemIndex) {
                      return {
                        ...item,
                        isChecked: true
                      };
                    }
                    return {
                      ...item,
                      isChecked: false
                    };
                  }
                );
                this.setState({
                  currentTemplateData: dataList
                });
              },
              style: [styles89.tab_title_main]
            },
            /* @__PURE__ */ React114.createElement(
              Text73,
              {
                style: [
                  styles89.tab_title,
                  tab?.isChecked ? {
                    backgroundColor: bubbleTheme.BUBBLE_RIGHT_BG_COLOR,
                    color: Color_default.white
                  } : {
                    backgroundColor: Color_default.white,
                    color: Color_default.black
                  }
                ]
              },
              tab?.title
            )
          );
        })), /* @__PURE__ */ React114.createElement(View97, { style: styles89.line })), /* @__PURE__ */ React114.createElement(ScrollView5, { horizontal: false, style: styles89.scrollView }, /* @__PURE__ */ React114.createElement(View97, { style: styles89.sroll_sub }, /* @__PURE__ */ React114.createElement(
          ListViewTemplate,
          {
            payload: {
              elements: selectedItem?.[0]?.list,
              isLastMessage: true,
              onListItemClick: (template_type, item, isFromViewMore, theme) => {
                this.setState({ showSeeMoreModal: false });
                this.onListItemClick(
                  template_type,
                  item,
                  isFromViewMore,
                  theme
                );
              }
            },
            theme: this.state.themeData,
            onBottomSheetClose: {}
          }
        ))));
        break;
      case TEMPLATE_TYPES.ARTICLE_TEMPLATE:
        const payload = this.state.currentTemplateData;
        return /* @__PURE__ */ React114.createElement(ScrollView5, { horizontal: false, style: [styles89.scrollView, { marginBottom: normalize(10) }] }, /* @__PURE__ */ React114.createElement(View97, { style: styles89.sroll_sub }, /* @__PURE__ */ React114.createElement(ArticleTemplate, { payload, theme: this.state.themeData, onListItemClick: this.props.onListItemClick, onBottomSheetClose: {} }), ";"));
    }
  }
  renderSeeMoreBottomSheet() {
    return /* @__PURE__ */ React114.createElement(
      Modal9,
      {
        visible: this.state.showSeeMoreModal || false,
        animationType: "slide",
        transparent: true,
        onRequestClose: () => {
          this.setState({ showSeeMoreModal: false });
        }
      },
      /* @__PURE__ */ React114.createElement(View97, { style: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0, 0, 0, 0.5)"
      } }, /* @__PURE__ */ React114.createElement(View97, { style: {
        backgroundColor: "#fff",
        padding: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
        maxHeight: "75%"
      } }, /* @__PURE__ */ React114.createElement(View97, { style: {
        width: 40,
        height: 4,
        backgroundColor: "#ccc",
        borderRadius: 2,
        alignSelf: "center",
        marginBottom: 20
      } }), /* @__PURE__ */ React114.createElement(
        TouchableOpacity50,
        {
          style: {
            position: "absolute",
            top: 10,
            right: 10,
            width: 30,
            height: 30,
            borderRadius: 15,
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1
          },
          onPress: () => {
            this.setState({ showSeeMoreModal: false });
          }
        },
        /* @__PURE__ */ React114.createElement(
          SvgIcon,
          {
            name: "HeaderClose",
            width: normalize(20),
            height: normalize(20),
            color: "#697586"
          }
        )
      ), this.renderSeeMorePopupComponent()))
    );
  }
  renderMenuPopupComponent() {
    let buttons = this.state.menuItems || [];
    return /* @__PURE__ */ React114.createElement(View97, { style: [styles89.pop_sub] }, buttons.map((btn, index) => {
      return /* @__PURE__ */ React114.createElement(
        TouchableOpacity50,
        {
          key: index + "",
          onPress: () => {
            this.setState({ menuItems: void 0 });
            setTimeout(() => {
              this.computePostBack(btn);
            }, 100);
          },
          style: { padding: 15, backgroundColor: Color_default.white, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" }
        },
        /* @__PURE__ */ React114.createElement(
          Text73,
          {
            style: {
              fontSize: normalize(16),
              color: Color_default.text_color,
              fontFamily: this.state.themeData?.v3?.body?.font?.family || "Inter"
            }
          },
          btn.title
        )
      );
    }));
  }
  requestCameraPermission = async () => {
    return new Promise((resolve) => {
      const { cameraPermission: cameraPermission2 } = (init_PermissionsUtils(), __toCommonJS(PermissionsUtils_exports));
      cameraPermission2((isSuccess) => {
        console.log("Camera permission result:", isSuccess);
        resolve(isSuccess);
      });
    });
  };
  renderAssetPopupComponent() {
    return /* @__PURE__ */ React114.createElement(View97, { style: [styles89.pop_sub] }, attach_menu_buttons.map((btn, index) => {
      return /* @__PURE__ */ React114.createElement(
        TouchableOpacity50,
        {
          key: index + "",
          onPress: async () => {
            this.setState({ showAttachmentModal: false });
            setTimeout(async () => {
              switch (btn?.id) {
                case 1:
                  const hasPermission = await this.requestCameraPermission();
                  if (!hasPermission) {
                    console.error("Camera permission denied");
                    return;
                  }
                  try {
                    this.lazyLaunchCamera(
                      {
                        saveToPhotos: true,
                        mediaType: "mixed",
                        quality: 0.8,
                        maxWidth: 1920,
                        maxHeight: 1920
                      },
                      (response) => {
                        if (response.didCancel) {
                          console.log("User cancelled image picker");
                          return;
                        }
                        if (response.errorMessage) {
                          console.error("Camera error:", response.errorMessage);
                          return;
                        }
                        if (response.errorCode) {
                          console.error("Camera error code:", response.errorCode);
                          return;
                        }
                        const res = response.assets?.[0];
                        if (res) {
                          let fileName = res.fileName;
                          if (res.fileName) {
                            let names = res.fileName.split(".");
                            fileName = "img_" + (/* @__PURE__ */ new Date()).getTime() + "." + names?.[1];
                          }
                          let result = [
                            {
                              fileCopyUri: null,
                              name: fileName,
                              size: res.fileSize,
                              type: res.type,
                              uri: res.uri
                            }
                          ];
                          this.computeMediaResult(result);
                        } else {
                          console.warn("No camera result received");
                        }
                      }
                    );
                  } catch (error) {
                    console.error("Error launching camera:", error);
                  }
                  break;
                case 2:
                  this.handleDocumentTypeSelection("images");
                  break;
                case 3:
                  this.handleDocumentTypeSelection("documents");
                  break;
                case 4:
                  this.handleDocumentTypeSelection("video");
                  break;
              }
            }, 150);
          },
          style: { padding: 15, backgroundColor: Color_default.white, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" }
        },
        /* @__PURE__ */ React114.createElement(
          Text73,
          {
            style: {
              fontSize: normalize(16),
              color: Color_default.text_color,
              fontFamily: this.state.themeData?.v3?.body?.font?.family || "Inter"
            }
          },
          btn?.title
        )
      );
    }));
  }
  onAttachItemClick(types) {
    if (isIOS) {
      documentPickIOSPermission((isSuccess) => {
        this.pickDocument(types);
        console.log("IOSPermission isSuccess ---->:", isSuccess);
      });
    } else {
      documentPickPermission((isSuccess) => {
        this.pickDocument(types);
        console.log("android Permission isSuccess ---->:", isSuccess);
      });
    }
  }
  pickDocument = async (types) => {
    try {
      const DocumentPicker = await this.lazyDocumentPicker();
      if (!DocumentPicker) {
        console.warn("DocumentPicker not available");
        return;
      }
      const result = await DocumentPicker.pick({
        allowMultiSelection: MAX_SOURCE_LIMIT > 1,
        type: types
      });
      this.computeMediaResult(result);
    } catch (err) {
    }
  };
  getBeforeLoadingList(files) {
    return files.map((file) => {
      let itemId = getItemId();
      return {
        ...file,
        id: itemId,
        fileName: file?.name,
        status: false
      };
    });
  }
  computeMediaResult = (result) => {
    let totalLength = result?.length || 0;
    if (totalLength <= MAX_SOURCE_LIMIT) {
      let filesLessthan10Mb = result?.filter((item) => {
        let sizeInBytes = item?.size || 0;
        const fileSizeInMB = sizeInBytes / (1024 * 1024);
        return fileSizeInMB <= 10;
      });
      let filesGreaterthan10Mb = result?.filter((item) => {
        let sizeInBytes = item?.size || 1;
        const fileSizeInMB = sizeInBytes / (1024 * 1024);
        return fileSizeInMB > 10;
      });
      if (filesGreaterthan10Mb?.length > 0) {
        let msg = "";
        if (filesGreaterthan10Mb?.length === 1) {
          const name = filesGreaterthan10Mb.map(
            (file) => file?.name
          );
          msg = "Couldn't attach " + name + " - Size limit is 10 mb per file";
        } else {
          msg = "Couldn't attach few files Size limit is 10 mb per file";
        }
        this.showCustomToast(msg);
        return;
      }
      if (filesLessthan10Mb?.length > 0) {
        const beforeList = this.getBeforeLoadingList(filesLessthan10Mb);
        this.setState({
          mediaPayload: beforeList
        });
        let payload = {
          files: beforeList
        };
        if (payload?.files?.length > 0) {
          this.fileUploadQueue = new FileUploadQueue_default(
            (resultMedia) => {
              if (resultMedia) {
                let updatesList = this.state.mediaPayload.map((media) => {
                  if (media?.id === resultMedia?.id) {
                    return {
                      id: resultMedia?.id,
                      fileId: resultMedia?.fileUrl?.fileId,
                      fileName: resultMedia?.fileName,
                      status: resultMedia?.status,
                      uri: resultMedia?.uri,
                      filesize: resultMedia?.filesize,
                      type: resultMedia?.type,
                      mediaType: this.getFileType(resultMedia?.fileName),
                      isFromLocal: true
                    };
                  }
                  return media;
                });
                this.setState({
                  mediaPayload: updatesList
                });
              } else {
                this.showCustomToast("actionUploadFail");
              }
            },
            (progressObj) => {
              let updatesList = this.state.mediaPayload.map((media) => {
                if (media?.id === progressObj?.id) {
                  return {
                    ...media,
                    progress: progressObj.progress,
                    status: false
                  };
                }
                return media;
              });
              this.setState({
                mediaPayload: updatesList
              });
            }
          );
          payload?.files.forEach((file) => {
            this.fileUploadQueue?.addToQueue(file);
          });
        }
      }
    } else {
      this.showCustomToast(LIMIT_MESSAGE);
    }
  };
  showCustomToast = (msg) => {
    Toast4.show({
      type: "error",
      text1: msg,
      position: "bottom",
      bottomOffset: 100
    });
  };
  onHeaderActionsClick = (item) => {
    switch (item) {
      case HeaderIconsId.BACK:
        this.minimizeChat();
        try {
          if (this.props.navigation?.canGoBack?.()) {
            this.allowNavigation = true;
            this.props.navigation?.goBack?.();
          } else {
            BackHandler2.exitApp();
          }
        } catch (error) {
          BackHandler2.exitApp();
        }
        break;
      case HeaderIconsId.MINIMISE:
        this.handleDialogMinimize();
        break;
      case HeaderIconsId.CLOSE:
        Keyboard9.dismiss();
        this.setState((prevState) => ({
          showBackButtonDialog: !prevState.showBackButtonDialog
        }));
        break;
      case HeaderIconsId.HELP:
        let item2 = {
          type: "url",
          url: "https://kore.ai/"
        };
        this.computePostBack(item2);
        break;
      case HeaderIconsId.RECONNECT:
        this.onReconnect();
        break;
      case HeaderIconsId.LIVE_AGENT:
        setTimeout(() => {
          this.onSend({
            message: { text: "connect to agent" }
          });
        }, 1e3);
        break;
    }
  };
  renderHeader() {
    if (this.props.renderChatHeader) {
      return this.props.renderChatHeader();
    }
    let onClick = (item) => {
      if (item === HeaderIconsId.BACK || item === HeaderIconsId.MINIMISE) {
        this.minimizeChat();
      }
      if (this.props?.onHeaderActionsClick) {
        this.props?.onHeaderActionsClick?.(item);
      } else {
        this.onHeaderActionsClick(item);
      }
    };
    return /* @__PURE__ */ React114.createElement(
      ChatHeader,
      {
        onHeaderActionsClick: onClick,
        ...this.props,
        isReconnecting: this.state.isReconnecting
      }
    );
  }
  renderLoader = () => {
    if (this.state.showLoader) {
      return /* @__PURE__ */ React114.createElement(View97, { style: styles89.load }, /* @__PURE__ */ React114.createElement(
        ActivityIndicator6,
        {
          animating: true,
          style: styles89.indicator,
          size: 25,
          color: "#517BD2"
        }
      ), /* @__PURE__ */ React114.createElement(View97, { style: styles89.indicator_sub }, /* @__PURE__ */ React114.createElement(
        Text73,
        {
          style: [
            styles89.loader_text,
            {
              fontFamily: this.state.themeData?.v3?.body?.font?.family || "Inter"
            }
          ]
        },
        "Please wait"
      )));
    }
    return /* @__PURE__ */ React114.createElement(React114.Fragment, null);
  };
  renderWelcomeComponent = () => {
    return /* @__PURE__ */ React114.createElement(
      Welcome,
      {
        activetheme: this.state.activetheme,
        onStartConversationClick: (postUtterance) => {
          this.setState(
            {
              wlcomeModalVisible: false
            },
            () => {
              if (postUtterance) {
                setTimeout(() => {
                  this.onSend({
                    message: { text: postUtterance }
                  });
                }, 100);
              }
              if (this.props.statusBarColor && isIOS) {
                this.props.statusBarColor(
                  this.state.activetheme?.v3?.header?.bg_color
                );
              }
            }
          );
        }
      }
    );
  };
  renderWelcomeScreenModel = () => {
    return /* @__PURE__ */ React114.createElement(
      Modal9,
      {
        visible: this.state.wlcomeModalVisible,
        animationType: "slide",
        transparent: true,
        onRequestClose: () => {
          this.setState({
            wlcomeModalVisible: false
          });
        }
      },
      this.renderWelcomeComponent()
    );
  };
  renderBackButtonDialog = () => {
    if (!this.state.showBackButtonDialog) {
      return null;
    }
    const title = this.props.leaveChatTitle || this.getLocalizedString("leave_chat_title") || "Do you really want to leave this chat?";
    const description = this.props.leaveChatDescription || this.getLocalizedString("leave_chat_description") || "Chat history isn't saved, but if you would like to download a transcript, select the chat icon in the header before closing.";
    const confirmText = this.props.leaveChatConfirmText || this.getLocalizedString("yes_leave_chat") || "Yes, leave chat";
    const cancelText = this.props.leaveChatCancelText || this.getLocalizedString("no_stay_in_chat") || "No, stay in chat";
    const buttonTheme = getButtonTheme(this.state.themeData);
    const bodyBtn = this.state.themeData?.v3?.body?.buttons || this.state.themeData?.v3?.body?.button;
    const brandingBtnBg = buttonTheme?.ACTIVE_BG_COLOR || "#002259";
    const brandingBtnText = buttonTheme?.ACTIVE_TXT_COLOR || "#FFFFFF";
    const brandingBtnBorder = bodyBtn?.border_color || bodyBtn?.borderColor || brandingBtnBg;
    const primaryColor = this.props.leaveChatPrimaryColor || brandingBtnBg;
    const primaryBorderColor = this.props.leaveChatPrimaryBorderColor || brandingBtnBorder || primaryColor;
    const primaryTextColor = this.props.leaveChatPrimaryTextColor || brandingBtnText;
    const secondaryBgColor = this.props.leaveChatSecondaryBgColor || "#FFFFFF";
    const secondaryBorderColor = this.props.leaveChatSecondaryBorderColor || brandingBtnBorder || primaryColor;
    const secondaryTextColor = this.props.leaveChatSecondaryTextColor || secondaryBorderColor;
    const titleColor = this.props.leaveChatTitleColor || "#002259";
    const subtitleColor = this.props.leaveChatSubtitleColor || "#282828";
    const textAlign = this.props.leaveChatTextAlign || "left";
    const fontFamily = this.props.fontFamily || this.state.themeData?.v3?.body?.font?.family || TEMPLATE_STYLE_VALUES.FONT_FAMILY;
    return /* @__PURE__ */ React114.createElement(View97, { style: styles89.leave_modal_container }, /* @__PURE__ */ React114.createElement(View97, { style: styles89.leave_modal_card }, /* @__PURE__ */ React114.createElement(
      Text73,
      {
        style: [
          styles89.leave_modal_title,
          { textAlign, color: titleColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      title
    ), /* @__PURE__ */ React114.createElement(
      Text73,
      {
        style: [
          styles89.leave_modal_desc,
          { textAlign, color: subtitleColor },
          fontFamily ? { fontFamily } : null
        ]
      },
      description
    ), /* @__PURE__ */ React114.createElement(
      TouchableOpacity50,
      {
        style: [
          styles89.leave_modal_btn_primary,
          {
            backgroundColor: primaryColor,
            borderColor: primaryBorderColor,
            borderWidth: 1.5
          }
        ],
        activeOpacity: 0.8,
        onPress: this.handleDialogClose
      },
      /* @__PURE__ */ React114.createElement(
        Text73,
        {
          style: [
            styles89.leave_modal_btn_primary_text,
            { color: primaryTextColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        confirmText
      )
    ), /* @__PURE__ */ React114.createElement(
      TouchableOpacity50,
      {
        style: [
          styles89.leave_modal_btn_secondary,
          {
            backgroundColor: secondaryBgColor,
            borderColor: secondaryBorderColor,
            borderWidth: 1.5
          }
        ],
        activeOpacity: 0.8,
        onPress: this.handleDialogCancel
      },
      /* @__PURE__ */ React114.createElement(
        Text73,
        {
          style: [
            styles89.leave_modal_btn_secondary_text,
            { color: secondaryTextColor },
            fontFamily ? { fontFamily } : null
          ]
        },
        cancelText
      )
    )));
  };
  render() {
    if (this.state.isInitialized === true && this.state.isThemeLoaded) {
      const { wrapInSafeArea } = this.props;
      const Wrapper = wrapInSafeArea ? SafeAreaView2 : View97;
      const bgColor = this.state.themeData?.v3?.header?.bg_color || "#EAECF0";
      const isWhiteStatus = isWhiteStatusBar(bgColor);
      const isBlackStatus = isBlackStatusBar(bgColor);
      return /* @__PURE__ */ React114.createElement(SafeAreaInsetsContext.Consumer, null, (insets) => {
        const insetsTop = insets?.top ?? initialWindowMetrics?.insets?.top ?? 0;
        const rawTopInset = insetsTop;
        const statusBarHeight = Platform22.OS === "android" ? StatusBar3.currentHeight || 0 : 0;
        const screenH = Dimensions36.get("screen").height;
        const windowH = Dimensions36.get("window").height;
        const potentialNavBar = Math.max(
          0,
          Math.round(screenH - windowH - (statusBarHeight || 0))
        );
        const rawBottomInset = insets?.bottom ?? initialWindowMetrics?.insets?.bottom ?? (potentialNavBar > 16 ? potentialNavBar : 0);
        this.currentBottomInset = rawBottomInset;
        let androidTopPadding = 0;
        if (this.props.headerPaddingTop !== void 0) {
          androidTopPadding = this.props.headerPaddingTop;
        } else if (Platform22.OS === "android") {
          if (wrapInSafeArea !== false) {
            androidTopPadding = insetsTop > 0 ? Math.max(insetsTop, statusBarHeight) : statusBarHeight > 0 ? statusBarHeight : 36;
          }
        }
        const defaultBottomPadding = this.state.androidKeyboardPadding === 0 && Platform22.OS === "android" && wrapInSafeArea !== false && rawBottomInset > 0 ? rawBottomInset : 0;
        return /* @__PURE__ */ React114.createElement(ThemeProvider, { theme: this.state.themeData || null }, /* @__PURE__ */ React114.createElement(Wrapper, { style: [styles89.safeArea, { backgroundColor: bgColor }] }, /* @__PURE__ */ React114.createElement(
          View97,
          {
            style: [
              styles89.container,
              {
                flexDirection: "column",
                paddingTop: androidTopPadding
              }
            ],
            onLayout: this.onMainViewLayout
          },
          bgColor && !isWhiteStatus ? /* @__PURE__ */ React114.createElement(
            StatusBar3,
            {
              barStyle: isBlackStatus ? "default" : "dark-content",
              backgroundColor: bgColor
            }
          ) : /* @__PURE__ */ React114.createElement(
            StatusBar3,
            {
              barStyle: "dark-content",
              backgroundColor: Color_default.white
            }
          ),
          this.renderHeader(),
          Platform22.OS === "ios" ? this.props.isKeyboardInternallyHandled !== false ? /* @__PURE__ */ React114.createElement(
            KeyboardAvoidingView,
            {
              style: styles89.chat_body_container,
              behavior: "padding",
              keyboardVerticalOffset: (this.props.bottomOffset || 0) + (rawTopInset || 0)
            },
            this.openFullScreenDialog(),
            this.renderMessages(),
            this.renderTypingIndicator(),
            this.renderSTTview(this.state?.onSTTValue),
            this.renderInputToolbar(),
            this.state.activetheme && this.renderLoader(),
            this.renderAttachedBottomSheet(),
            this.renderMenuBottomSheet(),
            this.renderSeeMoreBottomSheet(),
            this.renderWelcomeScreenModel(),
            this.renderBackButtonDialog(),
            /* @__PURE__ */ React114.createElement(CustomAlertComponent_default, { ref: this.alertRef })
          ) : /* @__PURE__ */ React114.createElement(View97, { style: styles89.chat_body_container }, this.openFullScreenDialog(), this.renderMessages(), this.renderTypingIndicator(), this.renderSTTview(this.state?.onSTTValue), this.renderInputToolbar(), this.state.activetheme && this.renderLoader(), this.renderAttachedBottomSheet(), this.renderMenuBottomSheet(), this.renderSeeMoreBottomSheet(), this.renderWelcomeScreenModel(), this.renderBackButtonDialog(), /* @__PURE__ */ React114.createElement(CustomAlertComponent_default, { ref: this.alertRef })) : /* @__PURE__ */ React114.createElement(
            View97,
            {
              style: [
                styles89.chat_body_container,
                {
                  paddingBottom: this.state.androidKeyboardPadding > 0 ? this.state.androidKeyboardPadding : defaultBottomPadding
                }
              ]
            },
            this.openFullScreenDialog(),
            this.renderMessages(),
            this.renderTypingIndicator(),
            this.renderSTTview(this.state?.onSTTValue),
            this.renderInputToolbar(),
            this.state.activetheme && this.renderLoader(),
            this.renderAttachedBottomSheet(),
            this.renderMenuBottomSheet(),
            this.renderSeeMoreBottomSheet(),
            this.renderWelcomeScreenModel(),
            this.renderBackButtonDialog(),
            /* @__PURE__ */ React114.createElement(CustomAlertComponent_default, { ref: this.alertRef })
          )
        )));
      });
    }
    return /* @__PURE__ */ React114.createElement(View97, { style: styles89.container, onLayout: this.onInitialLayoutViewLayout }, this.renderLoading(), /* @__PURE__ */ React114.createElement(CustomAlertComponent_default, { ref: this.alertRef }));
  }
  onHistoryLoaded = (historyMessages2) => {
    const cleanHistory = (historyMessages2 || []).filter((msg) => {
      const tType = getTemplateType(msg?.message);
      return tType !== TEMPLATE_TYPES.PDF_DATA_RESPONSE && !shouldIgnoreChatMessage(msg);
    }).reduce(
      (acc, msg) => acc.concat(splitBotResponseOnBubbleBreak(msg).reverse()),
      []
    );
    let newMessages = this.getMessages().concat(cleanHistory);
    newMessages = newMessages.filter(
      (item, index, self) => index === self.findIndex((m) => m.timeMillis === item.timeMillis)
    );
    console.log("newMessages " + newMessages.length);
    this.setMessages(newMessages);
  };
  loadHistory = async () => {
    const limit = Math.max(20, historyMessages);
    const apiService = new ApiService3(this.props.botConfig.botUrl, KoreBotClient6.getInstance());
    await apiService.getBotHistory(0, limit, this.props.botConfig, (response) => {
      if (response == null || !response?.data?.botHistory) {
        console.log("BotHistory null or empty");
        return;
      }
      this.onHistoryLoaded(response.data.botHistory);
    });
  };
};
var styles89 = StyleSheet87.create({
  displayTextHeaderStyle: {
    fontSize: TEMPLATE_STYLE_VALUES.TEXT_SIZE,
    fontStyle: "normal",
    fontFamily: TEMPLATE_STYLE_VALUES.FONT_FAMILY,
    marginBottom: 10,
    textAlign: "left",
    justifyContent: "center",
    color: Color_default.text_color,
    fontWeight: "800"
  },
  sub_container_title1: {
    flexDirection: "column",
    marginStart: 5,
    marginEnd: 10
  },
  tab_title_main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  sroll_sub: {
    flex: 1
  },
  scrollView: {
    backgroundColor: Color_default.white,
    width: windowWidth29,
    marginBottom: normalize(50)
  },
  line: {
    width: windowWidth29 * 0.9,
    height: StyleSheet87.hairlineWidth,
    backgroundColor: Color_default.black,
    marginBottom: 10,
    marginTop: 10
  },
  tab_title: {
    padding: 5,
    borderRadius: 5,
    paddingLeft: 10,
    paddingRight: 10
  },
  loader_text: {
    fontSize: normalize(13),
    marginStart: normalize(5),
    color: Color_default.text_color
  },
  indicator_sub: {
    alignItems: "center",
    justifyContent: "center"
  },
  indicator: {
    alignItems: "center",
    justifyContent: "center"
  },
  stt_main: {
    backgroundColor: Color_default.transparent,
    marginBottom: 35,
    marginRight: 10
  },
  stt_text: {
    backgroundColor: "rgba(75, 78, 222, 0.05)",
    flexWrap: "nowrap",
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderWidth: 1,
    borderColor: "#4B4EDE",
    margin: StyleSheet87.hairlineWidth,
    padding: 10,
    flexShrink: 1,
    flexGrow: 1,
    alignSelf: "flex-end"
  },
  progress_main: {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    justifyContent: "center",
    alignItems: "center"
  },
  close_icon_main: {
    position: "absolute",
    zIndex: 1,
    backgroundColor: Color_default.white,
    borderRadius: 200,
    borderWidth: 1,
    borderColor: Color_default.black,
    right: 0,
    marginEnd: -5,
    padding: 2
  },
  media_sub1: { marginStart: 20 },
  media_main: {
    flexDirection: "row",
    flex: 1,
    padding: 5
  },
  menu_item_main: { padding: 10, backgroundColor: Color_default.white },
  menu_item_text: { fontSize: normalize(16), color: Color_default.black },
  line1: {
    height: StyleSheet87.hairlineWidth,
    backgroundColor: Color_default.gray,
    width: "100%",
    marginBottom: 7
  },
  container1: {
    justifyContent: "center",
    alignItems: "center"
  },
  centered: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    // Example background color
    padding: 20,
    borderRadius: 10,
    left: "50%",
    top: "50%",
    zIndex: -1
  },
  handle_container: {
    alignItems: "center",
    height: 26,
    justifyContent: "center"
  },
  handle: {
    width: 64,
    height: 5.8,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 0.45,
    borderColor: "black",
    justifyContent: "center"
  },
  pop_sub: {
    flexDirection: "column",
    padding: 10,
    marginBottom: 10,
    backgroundColor: Color_default.white,
    minWidth: normalize(80)
  },
  pop_main: {
    position: "absolute",
    end: 0,
    justifyContent: "center",
    paddingLeft: 15,
    paddingTop: 5,
    paddingEnd: 10,
    paddingBottom: 5,
    marginEnd: 5,
    zIndex: 1
  },
  dropdown_main: {
    alignItems: "center",
    justifyContent: "center"
  },
  m_main_con: {
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 20
  },
  close_btn_txt: {
    color: Color_default.blue,
    fontSize: normalize(18)
  },
  close_btn_con: {
    backgroundColor: Color_default.white,
    paddingEnd: 10,
    paddingStart: 10,
    paddingTop: 5,
    paddingBottom: 5,
    borderTopEndRadius: TEMPLATE_STYLE_VALUES.BUBBLE_RADIUS
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)"
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 10,
    width: "100%",
    alignItems: "center"
  },
  m_con2: {
    justifyContent: "flex-end",
    alignItems: "flex-end",
    width: "100%"
  },
  image: {
    height: normalize(20),
    width: normalize(30),
    resizeMode: "stretch",
    margin: 0
  },
  quick_container: {
    justifyContent: "flex-start",
    flexDirection: "row",
    padding: 8,
    borderRadius: 4,
    marginStart: 15,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 0.5
    },
    shadowRadius: 1,
    shadowOpacity: 0.1,
    borderColor: "#BDC1C6",
    //'#F8F9FA',
    borderWidth: 1,
    backgroundColor: "white",
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR
  },
  quick_container_2: {
    justifyContent: "flex-start",
    flexDirection: "row",
    padding: 8,
    borderRadius: 4,
    marginStart: 15,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 0.5
    },
    shadowRadius: 1,
    shadowOpacity: 0.1,
    borderColor: "#BDC1C6",
    //'#F8F9FA',
    borderWidth: 1,
    color: TEMPLATE_STYLE_VALUES.TEXT_COLOR,
    backgroundColor: "#0D6EFD"
  },
  quick_main_container: {
    marginStart: 5,
    marginEnd: 5,
    alignItems: "flex-start",
    elevation: 2,
    flexDirection: "row",
    flexWrap: "wrap",
    alignSelf: "flex-start",
    justifyContent: "flex-start",
    marginBottom: 5,
    backgroundColor: "#FCFCFC"
  },
  container: {
    flex: 1
  },
  safeArea: {
    flex: 1,
    backgroundColor: "white"
  },
  load: {
    flexDirection: "row",
    flex: 1,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center"
  },
  chat_body_container: {
    flex: 1,
    position: "relative"
  },
  leave_modal_container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    zIndex: 9999,
    elevation: 20
  },
  leave_modal_card: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: normalize(24),
    paddingVertical: normalize(16),
    width: "100%"
  },
  leave_modal_title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#002259",
    lineHeight: 28,
    fontStyle: "normal",
    marginBottom: 16,
    textAlign: "left"
  },
  leave_modal_desc: {
    fontSize: 14,
    fontWeight: "400",
    color: "#282828",
    lineHeight: 20,
    fontStyle: "normal",
    marginBottom: 16,
    textAlign: "left"
  },
  leave_modal_btn_primary: {
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    width: "100%"
  },
  leave_modal_btn_primary_text: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    fontStyle: "normal",
    lineHeight: 20,
    textAlign: "center"
  },
  leave_modal_btn_secondary: {
    borderRadius: 24,
    borderWidth: 1.5,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 16,
    width: "100%"
  },
  leave_modal_btn_secondary_text: {
    fontSize: 14,
    fontWeight: "700",
    fontStyle: "normal",
    lineHeight: 20,
    textAlign: "center"
  }
});
KoreChat.defaultProps = {
  _actionSheetRef: null,
  messagesContainerStyle: null,
  text: null,
  placeholder: DEFAULT_PLACEHOLDER,
  disableComposer: false,
  messageIdGenerator: () => uuid_default.v4(),
  user: {},
  onSend: void 0,
  locale: null,
  // Auto-detect device locale
  timeFormat: TIME_FORMAT,
  dateFormat: DATE_FORMAT,
  loadEarlier: false,
  onLoadEarlier: () => {
  },
  isLoadingEarlier: false,
  renderLoading: null,
  renderLoadEarlier: null,
  renderAvatar: null,
  showUserAvatar: false,
  actionSheet: null,
  onPressAvatar: null,
  onLongPressAvatar: null,
  renderUsernameOnMessage: false,
  renderAvatarOnTop: false,
  onLongPress: null,
  renderMessage: null,
  renderMessageText: null,
  imageProps: {},
  videoProps: {},
  audioProps: {},
  lightboxProps: {},
  textInputProps: {},
  listViewProps: {},
  renderCustomView: null,
  isCustomViewBottom: false,
  renderDay: null,
  renderTime: null,
  renderFooter: null,
  renderChatEmpty: null,
  renderChatFooter: null,
  renderInputToolbar: null,
  renderComposer: null,
  renderActions: null,
  renderSend: null,
  alwaysShowSend: true,
  renderAccessory: null,
  isKeyboardInternallyHandled: true,
  onPressActionButton: null,
  bottomOffset: 0,
  minInputToolbarHeight: 44,
  keyboardShouldPersistTaps: Platform22.select({
    ios: "never",
    android: "always",
    default: "never"
  }),
  onInputTextChanged: null,
  maxInputLength: null,
  forceGetKeyboardHeight: false,
  inverted: false,
  extraData: null,
  minComposerHeight: MIN_COMPOSER_HEIGHT,
  maxComposerHeight: MAX_COMPOSER_HEIGHT,
  wrapInSafeArea: true,
  renderSuggestionsView: null,
  renderMediaView: null,
  Suggestions: [],
  renderQuickRepliesView: null,
  onFormAction: null,
  renderTypingIndicator: null,
  renderSpeechToText: null,
  clickSpeechToText: null,
  onDragList: null,
  alignTop: false,
  initialText: void 0,
  onListItemClick: void 0,
  menuItems: []
};

// src/index.tsx
init_helpers();
init_Color();
import { default as default2, RTM_EVENT as RTM_EVENT3, APP_STATE as APP_STATE3 } from "rn-kore-bot-socket-lib-v79";
try {
  __require("react-native-svg");
} catch (error) {
  console.warn("react-native-svg not available, SVG features will be disabled");
}
applyKoreBotClientPatches();
var src_default = KoreChat;
export {
  APP_STATE3 as APP_STATE,
  BOT_ICON_URL,
  BRANDING_RESPONSE_FILE,
  BotTemplate,
  CONNECTION_STATE,
  ChatHeaderType,
  ClaimMoreDetailsTemplate,
  Color_default as Color,
  CustomTemplate_default as CustomTemplate,
  CustomVoiceRecognition_default as CustomVoiceRecognition,
  DATE_FORMAT,
  DEFAULT_PLACEHOLDER,
  DisplayClaimsTemplate,
  FILE_CONTEXT,
  FallbackCommunications,
  FallbackCommunicationsAPI,
  FallbackSound,
  FallbackSoundAPI,
  HeaderIconsId,
  InputToolbar,
  InternalAppNavigationTemplate,
  KORA_ITEM_CLICK,
  default2 as KoreBotClient,
  LIMIT_MESSAGE,
  LazyCommunications_default as LazyCommunications,
  LazySound_default as LazySound,
  LiveAgentTemplate,
  MAX_COMPOSER_HEIGHT,
  MAX_FILE_NAME_LENGTH,
  MAX_INPUT_TEXT_LENGTH,
  MAX_SOURCE_LIMIT,
  MAX_TOOL_BAR_HEIGHT,
  MIN_COMPOSER_HEIGHT,
  MIN_HEADER_HEIGHT,
  MIN_TOOL_BAR_HEIGHT,
  PdfDataResponseTemplate,
  PdfDownloadTemplate,
  QuickReplies,
  RENDER_KORA_BUBBLE,
  RTM_EVENT3 as RTM_EVENT,
  SHOW_BUTTONS_LIMIT,
  TEMPLATE_TYPES,
  TIME_FORMAT,
  URL_VERSION,
  UUID,
  WelcomeHeaderConstants,
  applyKoreBotClientPatches,
  attach_menu_buttons,
  src_default as default,
  downloadPdfDataResponse,
  extractLiveAgentInfo,
  extractPdfCards,
  formatCamelCaseToLabel,
  getBrandingButtonColor,
  hidePdfDownloadLoader,
  parseInternalAppNavigationText,
  resetSession,
  sanitizeHtmlToPlainText,
  showPdfDownloadLoader,
  useLazyCommunications,
  useLazySound
};
