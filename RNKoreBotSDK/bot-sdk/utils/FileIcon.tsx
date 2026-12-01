import * as React from 'react';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import {normalize} from './helpers';

interface FileIconProps {
  fileType: string;
  size?: number;
}

interface FileIconState {}

const iconMappings: Record<string, string> = {
  txt: 'file-lines',
  pdf: 'file-pdf',
  doc: 'file-word',
  docx: 'file-word',
  xls: 'file-excel',
  xlsx: 'file-excel',
  ppt: 'file-powerpoint',
  pptx: 'file-powerpoint',
  jpg: 'file-image',
  jpeg: 'file-image',
  png: 'file-image',
  gif: 'file-image',
  mp3: 'file-audio',
  mp4: 'file-video',
  avi: 'file-video',
  mov: 'file-video',
  zip: 'file-zipper',
  rar: 'file-zipper',
  default: 'file', // Default icon for unknown file types
};

export default class FileIcon extends React.Component<
  FileIconProps,
  FileIconState
> {
  private getColor = (fileType: string) => {
    switch (fileType) {
      case 'txt':
        return '#00f';
      case 'pdf':
        return '#f00';
      case 'doc':
      case 'docx':
        return '#6495ED';
      case 'xls':
      case 'xlsx':
        return '#008000';
      case 'ppt':
      case 'pptx':
        return '#FF4500';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return '#FFA500';
      case 'mp3':
        return '#800080';
      case 'mp4':
      case 'avi':
      case 'mov':
        return '#FFD700';
      case 'zip':
      case 'rar':
        return '#808000';
      default:
        return '#000'; // Default color
    }
  };

  private renderIcon = (fileType: string) => {
    fileType = fileType?.toLowerCase?.()?.trim?.();
    let size = this.props.size || 45;
    const iconName = iconMappings[fileType] || iconMappings.default;
    const color = this.getColor(fileType);

    return <FontAwesome6 name={iconName} size={normalize(size)} color={color} />;
  };

  render() {
    return this.renderIcon(this.props.fileType);
  }
}
