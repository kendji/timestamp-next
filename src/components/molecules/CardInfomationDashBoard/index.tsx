'use client';

import { a } from 'framer-motion/client';
import { useState } from 'react';

interface CardInfomationDashBoardProps {
  data: string[];
  informationAbout: string;
  options?: string;
  onOpen?: () => void; // 新しいPropsを追加: 開くボタンがクリックされたときに実行される関数
}

export const CardInfomationDashBoard: React.FC<CardInfomationDashBoardProps> = ({
  data,
  informationAbout,
  options,
  onOpen, // 新しいPropsを受け取る
}) => {
  // デフォルトの挙動
  const handleOpen = () => {
    if (onOpen) {
      // onOpenが渡されていればそれを実行
      onOpen();
    } else {
      // デフォルトの挙動
      alert('開く');
    }
  };

  return (
    <div className="flex flex-col gap-[10px] justify-between px-6 py-4 border border-primary-border-dashboard bg-gray-card-dashboard rounded-2xl w-full shadow-primary-base">
      <div className="flex items-center justify-center">
        <p className="text-4xl text-gray-title font-bold">{informationAbout}</p>
      </div>

      <ul>
        {data.map((i) => (
          <li key={i} className="mt-4">
            <button>
              <p className="text-2xl text-gray-title font-[500]">{i}</p>
            </button>
          </li>
        ))}
      </ul>

      {options && (
        <p className="flex justify-center">⚠️コメント: {options}</p>
      )}

      <div className="flex justify-center relative">
        <button className="text-3xl w-[164px] btn-primary-dashboard" onClick={handleOpen}>
          開く
        </button>
      </div>
    </div>
  );
};