'use client';

import clsx from 'clsx';

interface ButtonAddItemProps {
  color: string;
}

export const ButtonAddItem: React.FC<ButtonAddItemProps> = ({ color }) => {
  const classButton = clsx('w-full h-5 text-[11px] text-white font-bold flex items-center justify-center gap-1', {
    'bg-pink-button': color === 'pink',
    'bg-orange-button': color === 'orange',
    'bg-blue-button': color === 'blue',
    'bg-green-button': color === 'green',
  });

  return (
    <button className={classButton}>
      <img src="/images/plus.svg" alt="" />
      <p>追加</p>
    </button>
  );
};
