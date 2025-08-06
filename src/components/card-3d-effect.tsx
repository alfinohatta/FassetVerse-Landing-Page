
"use client";

import { useEffect } from 'react';

export function Card3dEffect() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.querySelectorAll('.card-3d').forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Invert for natural feel
        const rotateY = ((x - centerX) / centerX) * 10;

        (card as HTMLElement).style.setProperty('--rotate-x', `${rotateX}deg`);
        (card as HTMLElement).style.setProperty('--rotate-y', `${rotateY}deg`);
      });
    };

    const handleMouseLeave = () => {
       document.querySelectorAll('.card-3d').forEach(card => {
        (card as HTMLElement).style.setProperty('--rotate-x', `0deg`);
        (card as HTMLElement).style.setProperty('--rotate-y', `0deg`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return null;
}
