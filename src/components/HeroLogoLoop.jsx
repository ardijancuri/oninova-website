import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export function HeroLogoLoop() {
  const sceneRef = useRef(null);
  const playerRef = useRef(null);
  const shouldPlay = useRef(false);
  const inView = useInView(sceneRef);
  const [reduced, setReduced] = useState(() => window.matchMedia(reducedMotionQuery).matches);

  useEffect(() => {
    const media = window.matchMedia(reducedMotionQuery);
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced) return;

    const scene = sceneRef.current;
    let disposed = false;

    Promise.all([
      import('lottie-web/build/player/lottie_light.min.js'),
      import('../assets/images/oninova-hero-mark.json'),
    ]).then(([{ default: lottie }, { default: animationData }]) => {
      if (disposed) return;

      const player = lottie.loadAnimation({
        container: scene,
        renderer: 'svg',
        rendererSettings: { preserveAspectRatio: 'xMidYMid slice' },
        animationData: structuredClone(animationData),
        autoplay: false,
        loop: true,
      });
      playerRef.current = player;
      player.addEventListener('DOMLoaded', () => {
        scene.dataset.ready = 'true';
        if (shouldPlay.current && !document.hidden) player.play();
      });
    }).catch(() => { /* The static mark remains visible if the animation cannot load. */ });

    return () => {
      disposed = true;
      playerRef.current?.destroy();
      playerRef.current = null;
      delete scene.dataset.ready;
    };
  }, [reduced]);

  useEffect(() => {
    shouldPlay.current = inView && !reduced;
    const syncPlayback = () => {
      if (shouldPlay.current && !document.hidden) playerRef.current?.play();
      else playerRef.current?.pause();
    };
    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [inView, reduced]);

  return (
    <span className="hero-logo-loop" aria-hidden="true">
      <span className="hero-logo-loop-fallback" />
      <span ref={sceneRef} className="hero-logo-loop-scene" />
    </span>
  );
}
