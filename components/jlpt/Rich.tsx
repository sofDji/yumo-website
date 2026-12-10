import { Fragment } from 'react';

/** Renders the **bold** runs the JLPT copy uses, and nothing else. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="text-ink">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** The same copy as plain text, for meta tags and JSON-LD. */
export function plain(text: string): string {
  return text.replace(/\*\*/g, '');
}
