'use client';

import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/ja';
import { useMemo } from 'react';

interface CardShowDateDashBoardProps {
  dateSelected: Dayjs;
}

export const CardShowDateDashBoard: React.FC<CardShowDateDashBoardProps> = ({ dateSelected }) => {
  dayjs.locale('ja');

  const year = useMemo(() => {
    return `${dayjs(dateSelected).format('YYYY年')}`;
  }, [dateSelected]);

  const month = useMemo(() => {
    return `${dayjs(dateSelected).format('MM')}`;
  }, [dateSelected]);

  const day = useMemo(() => {
    return `${dayjs(dateSelected).format('DD')}`;
  }, [dateSelected]);

  const days = useMemo(() => {
    return dayjs(dateSelected).format('dddd').replace('曜日', ''); // "月", "火", "水"
  }, [dateSelected]);


  return (
    <div className="flex p-6 border border-primary-border-dashboard bg-gray-card-dashboard rounded-2xl w-full shadow-primary-base">
      <div className="border-r-[2px] border-gray-border-dashboard w-full">
        <div className="pr-4">
          <div className="flex justify-between">
            <p className="text-gray-title text-[48px] font-bold">{year}</p>
            <p className="text-gray-title text-[48px] font-bold">({days})</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-baseline">
              <p className="text-gray-title text-[128px] font-bold text-nowrap leading-[185px]">{month}</p>
              <p className="text-gray-title text-[64px] font-bold text-nowrap leading-[92px]">月</p>
            </div>

            <div className="flex items-baseline">
              <p className="text-gray-title text-[128px] font-bold text-nowrap">{day}</p>
              <p className="text-gray-title text-[64px] font-bold text-nowrap">日</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col justify-around">
        <div className="flex items-center flex-nowrap gap-4">
          <p className="text-gray-title text-[32px] text-nowrap">・案件数　　10件</p>
          <button
            className="text-nowrap btn-primary-dashboard text-xl w-[100px]"
            onClick={() => alert('詳細1')}
          >
            詳細
          </button>
        </div>

        <div className="flex items-center flex-nowrap gap-4">
          <p className="text-gray-title text-[32px] text-nowrap">・案件数　　10件</p>
          <button
            className="text-nowrap btn-primary-dashboard text-xl w-[100px]"
            onClick={() => alert('詳細2')}
          >
            詳細
          </button>
        </div>

        <p className="text-gray-title text-[32px] text-nowrap">・案件数　　10件</p>
      </div>
    </div>
  );
};
