import * as React from 'react';
import MessageErrorBoundary from './MessageErrorBoundary';

interface SectionErrorBoundaryProps {
  /** Rendering is retried when this changes. */
  retryKey: any;
  render: () => React.ReactNode;
  onError?: (error: any) => void;
}

// Runs inside the boundary, so errors in `render` itself are caught too.
const Section = ({render}: {render: () => React.ReactNode}) => (
  <>{render()}</>
);

/** Keeps a failure in one part of the chat (header, popup…) from crashing the app. */
const SectionErrorBoundary = ({
  retryKey,
  render,
  onError,
}: SectionErrorBoundaryProps) => (
  <MessageErrorBoundary message={retryKey} onError={onError}>
    <Section render={render} />
  </MessageErrorBoundary>
);

export default SectionErrorBoundary;
