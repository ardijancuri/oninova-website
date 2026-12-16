import { createElement, Fragment } from 'react';

export function ArrowIcon({ className = '', direction = 'right' }) {
  return (
    <svg className={`arrow-icon ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={direction === 'left' ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="M3 12h17M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function LinkArrowIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 33" fill="none" aria-hidden="true">
      <path d="M14.5 2 29 16.5 14.5 31M29 16.5H1.5" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export function ChevronIcon({ direction = 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={direction === 'left' ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
    </svg>
  );
}

export function PlusIcon({ className = '' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path className="icon-plus-horizontal" d="M2 12h20" stroke="currentColor" strokeWidth="1.8" /><path className="icon-plus-vertical" d="M12 2v20" stroke="currentColor" strokeWidth="1.8" /></svg>;
}

export function PlayIcon({ paused = true }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">{paused ? <path d="m7 3 14 9-14 9V3Z" stroke="currentColor" strokeWidth="1.8" /> : <path d="M7 4v16M17 4v16" stroke="currentColor" strokeWidth="2.5" />}</svg>;
}

export function ReplayIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4v6h6M4.5 10a8 8 0 1 1 .6 6.5" stroke="currentColor" strokeWidth="1.8" /></svg>;
}

export function MotionTitle({ lines, className = '', as: Tag = 'h2', id, kind = 'standard', firstWordSuffix }) {
  let wordCount = 0;
  const stagger = kind === 'hero' ? 80 : kind === 'section' ? 100 : 30;
  const content = lines.map((line, lineIndex) => <span className="motion-line" key={line}>{line.split(' ').map((word, wordIndex) => {
    const delay = wordCount++ * stagger;
    return <Fragment key={`${word}-${wordIndex}`}>
      <span className="motion-word"><span style={{ '--word-delay': `${delay}ms` }}>{word}</span></span>
      {lineIndex === 0 && wordIndex === 0 && firstWordSuffix}
    </Fragment>;
  })}</span>);
  return createElement(Tag, { id, className: `motion-title reveal ${className}`, 'data-motion-kind': kind, 'aria-label': lines.join(' ') }, content);
}
