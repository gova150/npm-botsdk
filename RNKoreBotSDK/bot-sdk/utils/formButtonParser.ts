/**
 * Plain-text bot messages can carry two keywords:
 *  - `template_type_formButton`: the numbered lines right after it are buttons.
 *    Without numbered lines it is only removed.
 *  - `wordCountNN`: collapse the bubble to its first NN characters (characters,
 *    despite the name) behind a "Read more" toggle.
 */
export interface FormButtonItem {
  type: 'postback';
  /** Label shown on the button, e.g. "3. Tax forms". */
  title: string;
  /** Sent, and shown as the user's message, on tap, e.g. "Tax forms". */
  utterance: string;
  payload: string;
  disabled?: boolean;
}

export interface ParsedFormButtonMessage {
  text: string;
  /** Shortened text for the collapsed state; undefined when nothing is hidden. */
  collapsedText?: string;
  buttons: FormButtonItem[];
}

const FORM_BUTTON_MARKER = 'template_type_formButton';
const WORD_COUNT_REGEX = /\s*wordCount(\d+)(?!\w)/;
// Keyword still being received at the end of a streamed chunk.
const PARTIAL_MARKER_REGEX = /(?:template_type_\w*|\n\s*wordCount|@@QQ[\w@-]*)$/;
const OPTION_REGEX = /^\d+[.)]\s+(\S.*)$/;
// Links and bold blocks must not be cut in half by the collapsed text.
const UNBREAKABLE_REGEX =
  /\[[^\]]+\]\([^)]+\)|https?:\/\/\S+|\$boldLetterStart\$[\s\S]*?\$boldLetterEnd\$/gi;

/** Bots can send `#BreakLine#` (any letter case) in place of a line break. */
export function replaceBreakLineTokens(text: string): string {
  return text.replace(/[ \t]*#BreakLine#[ \t]*/gi, '\n');
}

/** Some bots send line breaks as the literal characters `\\n`; make them real ones. */
export function normalizeLineBreaks(text: string): string {
  return replaceBreakLineTokens(text).replace(/(?:\\+r)?\\+n/g, '\n');
}

/** Keeps `&nbsp;` as a real non-breaking space, so it is not cleaned up as a plain one. */
export function decodeNbsp(text: string): string {
  return text.replace(/&nbsp;|&#160;|&#xa0;/gi, '\u00A0');
}

/** Drops plain-space indentation and repeated plain spaces; line breaks and nbsp stay. */
export function collapsePlainSpaces(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\n ?/g, '\n');
}

/**
 * Turns the extra indent of nested bullets into non-breaking spaces, so it is not
 * cleaned up with the other plain spaces. The indent is relative to the list.
 */
export function keepNestedBulletIndent(text: string): string {
  return text
    .split(/(```[\s\S]*?```)/)
    .map((part, index) => {
      if (index % 2) {
        return part;
      }
      let base: number | undefined;
      return part
        .split('\n')
        .map(line => {
          if (!line.trim()) {
            return line;
          }
          const lead = line.match(/^[ \t]*/)?.[0] ?? '';
          const indent = lead.replace(/\t/g, '    ').length;
          const marker = line.slice(lead.length).match(/^(?:([-*•])|\d+[.)])[ \t]/);
          if (!marker) {
            // Text that is not part of a list item ends the list.
            if (base !== undefined && indent <= base) {
              base = undefined;
            }
            return line;
          }
          base = base === undefined ? indent : Math.min(base, indent);
          return marker[1]
            ? '\u00A0'.repeat(indent - base) + line.slice(lead.length)
            : line;
        })
        .join('\n');
    })
    .join('');
}

export function hasFormButtonMarkers(text: any): boolean {
  return (
    typeof text === 'string' &&
    (text.includes(FORM_BUTTON_MARKER) ||
      WORD_COUNT_REGEX.test(text) ||
      PARTIAL_MARKER_REGEX.test(normalizeLineBreaks(text)))
  );
}

/** Removes the keywords, keeping the rest of the text (numbered lines included). */
export function stripFormButtonMarkers(text: string): string {
  return text
    .split(FORM_BUTTON_MARKER)
    .join('')
    .replace(new RegExp(WORD_COUNT_REGEX.source, 'g'), '')
    .replace(PARTIAL_MARKER_REGEX, '')
    .trim();
}

function getCollapsedText(text: string, limit: number): string | undefined {
  if (limit <= 0 || text.length <= limit) {
    return undefined;
  }
  let end = limit;
  for (const match of text.matchAll(UNBREAKABLE_REGEX)) {
    const start = match.index ?? 0;
    if (start < end && end < start + match[0].length) {
      end = start + match[0].length;
    }
  }
  return end < text.length ? `${text.slice(0, end).trimEnd()}...` : undefined;
}

/** `input` must already be plain text (see sanitizeHtmlToPlainText). */
export function parseFormButtonText(input: string): ParsedFormButtonMessage {
  const limit = Number(input.match(WORD_COUNT_REGEX)?.[1] ?? 0);
  const buttons: FormButtonItem[] = [];
  let body = input;

  const markerIndex = input.lastIndexOf(FORM_BUTTON_MARKER);
  if (markerIndex > -1) {
    const lines = stripFormButtonMarkers(input.slice(markerIndex)).split('\n');
    let consumed = 0;
    for (const line of lines) {
      const option = line.trim().match(OPTION_REGEX);
      if (option) {
        const value = option[1].replace(/\u00A0/g, ' ').trim();
        buttons.push({
          type: 'postback',
          title: line.trim(),
          utterance: value,
          payload: value,
        });
      } else if (line.trim()) {
        break;
      }
      consumed++;
    }
    if (buttons.length > 0) {
      body = `${input.slice(0, markerIndex)}\n${lines.slice(consumed).join('\n')}`;
    }
  }

  const text = stripFormButtonMarkers(body);
  return {text, collapsedText: getCollapsedText(text, limit), buttons};
}
