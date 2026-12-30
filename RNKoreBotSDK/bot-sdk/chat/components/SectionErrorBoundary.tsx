import * as React from 'react';
import MessageErrorBoundary from './MessageErrorBoundary';

interface SectionErrorBoundaryProps {
  /** Rendering is retried when this changes. */
  retryKey: any;
  render: () => React.ReactNode;
}

// Runs inside the boundary, so errors in `render` itself are caught too.
const Section = ({render}: {render: () => React.ReactNode}) => (
  <>{render()}</>
);

/** Keeps a failure in one part of the chat (header, popup…) from crashing the app. */
const SectionErrorBoundary = ({retryKey, render}: SectionErrorBoundaryProps) => (
  <MessageErrorBoundary message={retryKey}>
    <Section render={render} />
  </MessageErrorBoundary>
);

export default SectionErrorBoundary;
