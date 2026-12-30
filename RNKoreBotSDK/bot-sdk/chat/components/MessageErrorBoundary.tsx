import * as React from 'react';

interface MessageErrorBoundaryProps {
  /** Rendering is retried when this changes (e.g. a streamed message update). */
  message: any;
  onError?: (error: any) => void;
  children?: React.ReactNode;
}

interface MessageErrorBoundaryState {
  hasError: boolean;
}

/** Skips content that fails to render instead of crashing the host app. */
export default class MessageErrorBoundary extends React.Component<
  MessageErrorBoundaryProps,
  MessageErrorBoundaryState
> {
  state: MessageErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): MessageErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: any) {
    // Do not log the message itself: it can contain user data.
    console.warn('Unable to render part of the chat:', error?.message || error);
    this.props.onError?.(error);
  }

  componentDidUpdate(prevProps: MessageErrorBoundaryProps) {
    if (this.state.hasError && prevProps.message !== this.props.message) {
      this.setState({hasError: false});
    }
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}
