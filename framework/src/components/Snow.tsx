import { useState } from 'react';
import { createSnowflakeStyles, prefersReducedMotion } from '../effects';

export function Snow() {
  const [flakes] = useState(() => (prefersReducedMotion() ? [] : createSnowflakeStyles(40)));

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((style, index) => (
        <span key={index} className="snowflake" style={style} />
      ))}
    </div>
  );
}
