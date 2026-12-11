import { useEffect, useState } from 'react';
import { createConfettiStyles } from '../effects';

export function Confetti() {
  const [pieces] = useState(() => createConfettiStyles(80));
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((style, index) => (
        <span key={index} className="confetti-piece" style={style} />
      ))}
    </div>
  );
}
