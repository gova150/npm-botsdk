import * as React from 'react';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {normalize} from '../utils/helpers';
import Color from '../theme/Color';

export interface HeaderProps {
  width?: number;
  height?: number;
  color?: string;
}

const WIDTH = 17;
const HEIGHT = 17;

const renderPlayerIcon = (iconName: string, props: HeaderProps) => {
  const width = props.width || normalize(WIDTH);
  const height = props.height || normalize(HEIGHT);
  const size = Math.min(width, height);
  const color = props.color || Color.black;

  return <FontAwesome6 name={iconName} size={size} color={color} solid />;
};

export const Speed = (props: HeaderProps) =>
  renderPlayerIcon('gauge-high', props);

export const Soundmixer = (props: HeaderProps) =>
  renderPlayerIcon('sliders', props);

export const Playlist = (props: HeaderProps) =>
  renderPlayerIcon('list', props);

export const Settings = (props: HeaderProps) =>
  renderPlayerIcon('gear', props);

export const PPlay = (props: HeaderProps) => renderPlayerIcon('play', props);

export const Quality = (props: HeaderProps) =>
  renderPlayerIcon('sliders', props);

export const PPause = (props: HeaderProps) => renderPlayerIcon('pause', props);

export const MuteSound = (props: HeaderProps) =>
  renderPlayerIcon('volume-xmark', props);

export const Increase10Seconds = (props: HeaderProps) =>
  renderPlayerIcon('rotate-right', props);

export const FullSound = (props: HeaderProps) =>
  renderPlayerIcon('volume-high', props);

export const FullScreen = (props: HeaderProps) =>
  renderPlayerIcon('expand', props);

export const Eye = (props: HeaderProps) => renderPlayerIcon('eye', props);

export const Expand = (props: HeaderProps) => renderPlayerIcon('expand', props);

export const ExitFullScreen = (props: HeaderProps) =>
  renderPlayerIcon('compress', props);

export const Error = (props: HeaderProps) =>
  renderPlayerIcon('circle-exclamation', props);

export const Dot = (props: HeaderProps) =>
  renderPlayerIcon('circle-dot', props);

export const Decrease10Seconds = (props: HeaderProps) =>
  renderPlayerIcon('rotate-left', props);

export const Close = (props: HeaderProps) => renderPlayerIcon('xmark', props);

export const Back = (props: HeaderProps) =>
  renderPlayerIcon('arrow-left', props);

export const Blur = (props: HeaderProps) => renderPlayerIcon('droplet', props);
