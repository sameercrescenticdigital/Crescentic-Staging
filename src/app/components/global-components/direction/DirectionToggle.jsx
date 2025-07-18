'use client';

import { useEffect, useState } from 'react';

export default function DirectionToggle() {
  const [dir, setDir] = useState('ltr');

  useEffect(() => {
    document.documentElement.setAttribute('dir', dir);
  }, [dir]);

  const toggleDir = () => {
    setDir((prev) => (prev === 'ltr' ? 'rtl' : 'ltr'));
  };

  return (
    <button
      onClick={toggleDir}
      className="px-4 py-2 bg-black text-white rounded"
    >
      Switch to {dir === 'ltr' ? 'RTL' : 'LTR'}
    </button>
  );
}
