import React from 'react';

/**
 * Minimal semantic site footer.
 */
export default function Footer({ text }) {
  return (
    <footer className="container-page py-8 sm:py-10">
      <p className="text-sm text-muted">{text}</p>
    </footer>
  );
}
