'use client';

import clsx from 'clsx';
import Link from 'next/link';

interface CardScreenDashBoardProps {
  data: { scName: string; path: string }[];
  cardName: string;
  color: string;
}

export enum colorCard {
  BLUE = 'BLUE',
  GREEN = 'GREEN',
  GRAY = 'GRAY',
}

export const CardScreenDashBoard: React.FC<CardScreenDashBoardProps> = ({ data, cardName, color }) => {
  const cardClass = clsx('shadow-gray-base w-full p-[14px] !rounded-xl', {
    'bg-blue-light-card': color === colorCard.BLUE,
    'bg-green-light-card': color === colorCard.GREEN,
    'bg-gray-light-card': color === colorCard.GRAY,
  });

  const cardTitleClass = clsx('w-full p-1 flex justify-center items-center rounded-lg', {
    'bg-blue-title': color === colorCard.BLUE,
    'bg-green-sidebar': color === colorCard.GREEN,
    'bg-gray-title': color === colorCard.GRAY,
  });
  return (
    <div className={cardClass}>
      <div className={cardTitleClass}>
        <p className="text-4xl text-white font-bold" >{cardName}</p>
      </div>
      <ul>
        {data.map((i) => (
          <li key={i.scName} className="border-b border-black mt-2">
            <Link href={i.path}>
              <p className="text-2xl text-gray-title left-8 font-[500]">{i.scName}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
