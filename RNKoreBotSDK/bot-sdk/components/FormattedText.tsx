import * as React from 'react';
import {Text, TextProps} from 'react-native';

import {cleanMessageSpacing} from '../utils/helpers';

/** Cleans one piece of a longer text: the spaces around it separate the pieces. */
const cleanPiece = (piece: string): string => {
  const cleaned = cleanMessageSpacing(piece);
  if (!cleaned) {
    return /^[ \t]+$/.test(piece) ? ' ' : piece.trim() ? '' : piece;
  }
  const start = /^[ \t]/.test(piece) ? ' ' : '';
  const end = /[ \t]$/.test(piece) ? ' ' : '';
  return start + cleaned + end;
};

const cleanChildren = (children: React.ReactNode): React.ReactNode => {
  // Neighbouring strings are one text for the user, e.g. `{label} ({value})`.
  const parts: React.ReactNode[] = [];
  React.Children.toArray(children).forEach(child => {
    const last = parts.length - 1;
    if (typeof child !== 'string' && typeof child !== 'number') {
      parts.push(child);
    } else if (typeof parts[last] === 'string') {
      parts[last] = `${parts[last]}${child}`;
    } else {
      parts.push(String(child));
    }
  });
  if (parts.length === 1 && typeof parts[0] === 'string') {
    return cleanMessageSpacing(parts[0]);
  }
  return parts.map(part => (typeof part === 'string' ? cleanPiece(part) : part));
};

/**
 * `Text` for anything the bot sends: same line breaks, spacing and HTML cleanup as
 * a normal message. Only the display changes, never the value sent to the bot.
 */
const FormattedText = ({children, ...props}: TextProps) => (
  <Text {...props}>{cleanChildren(children)}</Text>
);

export default FormattedText;
