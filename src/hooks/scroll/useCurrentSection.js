import { useEffect, useState } from 'react';

// How far down the screen a section's top has to come before it counts, as a share of its height.
const LINE = 0.35;

function sectionAtLine(ids) {
  const line = window.innerHeight * LINE;
  const reached = ids.findLastIndex((id) => {
    const element = document.getElementById(id);
    return element && element.getBoundingClientRect().top <= line;
  });
  return Math.max(0, reached);
}

/* The index of the last section whose top is above a line a third of the way down the screen.
   Read from the position itself, so a jump past several sections counts as well as a scroll.
   `ids` must be the same array on every render, or the listeners are rebuilt each time. */
export default function useCurrentSection(ids) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCurrent(sectionAtLine(ids)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return current;
}
