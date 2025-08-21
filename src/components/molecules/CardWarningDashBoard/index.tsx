// 'use client';

import { useState, useEffect } from "react";

interface CardWarningDashBoardProps {
  data: string[]; // 警告のリスト
  removeData: () => void; // すべての警告を削除する関数
}

export const CardWarningDashBoard: React.FC<CardWarningDashBoardProps> = ({ data, removeData }) => {
  const [warningData, setWarningData] = useState<string[]>([]);

  // propsの変更を反映
  useEffect(() => {
    setWarningData(data);
  }, [data]);

  return (
    <div className="bg-red-warning border border-red-warning p-6 rounded-xl w-full shadow-red-warning">
      <div className="flex items-center justify-center bg-very-dark-red rounded-lg">
        <img src="/images/icon-warning.svg" alt="警告アイコン" />
        <p className="text-[32px] text-white font-bold">アラート</p>
      </div>

      {/* 削除後も高さが維持されるように min-h を設定 */}
      <ul className="min-h-[230px]">
        {warningData.map((i) => (
          <li key={i} className="list-disc mt-2 ml-6">
            <p className="text-[26px] text-gray-title left-8 font-[500]">{i}</p>
          </li>
        ))}
      </ul>

      {/* 一括削除ボタン */}
      {warningData.length > 0 && (
        <div className="flex justify-end">
          <button
            className="bg-very-dark-red text-white font-bold text-2xl w-[130px] rounded-2xl py-1 shadow-base"
            onClick={removeData}
          >
            削除
          </button>
        </div>
      )}
    </div>
  );
};
