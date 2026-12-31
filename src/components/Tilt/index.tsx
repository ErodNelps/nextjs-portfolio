import { useEffect, useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';

type TiltProps = {
  className?: string;
  children?: ReactNode;
};

const tiltEffectSettings = {
  max: 25, // max tilt rotation (degrees (deg))
  perspective: 1000, // transform perspective, the lower the more extreme the tilt gets (pixels (px))
  scale: 1.1, // transform scale - 2 = 200%, 1.5 = 150%, etc..
  speed: 500, // speed (transition-duration) of the enter/exit transition (milliseconds (ms))
  easing: 'cubic-bezier(.03,.98,.52,.99)', // easing (transition-timing-function) of the enter/exit transition
};

const clampTilt = (degrees: number) =>
  Math.min(Math.max(degrees, -tiltEffectSettings.max), tiltEffectSettings.max);

const Tilt = ({ className, children }: TiltProps) => {
  const transitionTimeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(transitionTimeout.current), []);

  const setTransition = (card: HTMLDivElement) => {
    window.clearTimeout(transitionTimeout.current);
    card.style.transition = `transform ${tiltEffectSettings.speed}ms ${tiltEffectSettings.easing}`;
    transitionTimeout.current = window.setTimeout(() => {
      card.style.transition = '';
    }, tiltEffectSettings.speed);
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    const { max, perspective, scale } = tiltEffectSettings;
    const bound = card.getBoundingClientRect();
    const halfWidth = card.offsetWidth / 2;
    const halfHeight = card.offsetHeight / 2;
    const mouseX = event.clientX - (bound.left + halfWidth);
    const mouseY = event.clientY - (bound.top + halfHeight);
    const rotateX = clampTilt((max * mouseY) / halfHeight);
    const rotateY = clampTilt((-max * mouseX) / halfWidth);

    card.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    const card = event.currentTarget;
    card.style.transform = `perspective(${tiltEffectSettings.perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    setTransition(card);
  };

  return (
    <div
      className={className}
      onMouseEnter={(event) => setTransition(event.currentTarget)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

export default Tilt;
