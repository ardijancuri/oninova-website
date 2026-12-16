import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion as Motion, useReducedMotion, useSpring } from 'motion/react';
import { PlayIcon, ReplayIcon } from './Icons';

export function MotionCursor({ children, label = 'View work', icon = 'arrow', paused = true, enabled = true, className = '' }) {
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  const x = useSpring(0, { bounce: .001 });
  const y = useSpring(0, { bounce: .001 });
  const canFollow = (event) => enabled && !reduced && event.pointerType === 'mouse' && window.matchMedia('(min-width: 1024px) and (hover: hover)').matches;
  const enter = (event) => {
    if (!canFollow(event)) return;
    x.jump(event.clientX);
    y.jump(event.clientY);
    setActive(true);
  };
  const move = (event) => {
    if (!canFollow(event)) return;
    x.set(event.clientX);
    y.set(event.clientY);
  };
  return <div className={`motion-cursor-target${enabled ? ' is-interactive' : ''} ${className}`} onPointerEnter={enter} onPointerMove={move} onPointerLeave={() => setActive(false)}>
    {children}
    {createPortal(<AnimatePresence>{active && enabled && !reduced && <Motion.div className="motion-cursor-position" style={{ x, y }} initial={{ opacity: 0, scale: .3 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .3 }} transition={{ duration: .15, ease: 'easeInOut' }} aria-hidden="true">
      <Motion.div className="motion-cursor-chip" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }}>
        {icon === 'play' && <PlayIcon paused={paused} />}
        {icon === 'replay' && <ReplayIcon />}
        {icon !== 'play' && icon !== 'replay' && <svg viewBox="0 0 24 24" fill="none"><path d="M4 20 20 4M4 4h16v16" stroke="currentColor" strokeWidth="2" /></svg>}
        <span>{label}</span>
      </Motion.div>
    </Motion.div>}</AnimatePresence>, document.body)}
  </div>;
}
