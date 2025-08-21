'use client';

import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { useEffect, useMemo, useState } from 'react';

interface CardDateDashBoardPropsInterface {
  onChangeDate: (date: Dayjs) => void;
}

class CardDateDashBoardProps implements CardDateDashBoardPropsInterface {
  onChangeDate(date: Dayjs) { }
}

export const CardDateDashBoard: React.FC<CardDateDashBoardProps> = ({ onChangeDate }) => {
  const currentYear = dayjs().year();
  const [dateSelected, setDateSelected] = useState(dayjs().date());
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(dayjs().month());
  const [weekday, setWeekday] = useState<string>("");

  useEffect(() => {
    const selectedDate = dayjs(`${selectedYear}-${selectedMonth + 1}-${dateSelected}`);
    onChangeDate(selectedDate);
    setWeekday(selectedDate.format('dddd')); // 曜日を取得
  }, [dateSelected, selectedMonth, selectedYear]);

  const daysInMonth = useMemo(() => {
    return dayjs(`${selectedYear}-${selectedMonth + 1}`).daysInMonth();
  }, [selectedYear, selectedMonth]);

  const handleYearChange = (event: string) => {
    if (event === 'prev') {
      setSelectedYear((prev) => prev - 1);
      return;
    }
    setSelectedYear((prev) => prev + 1);
  };

  const handleMonthChange = (event: string) => {
    if (event === 'prev') {
      setSelectedMonth((prev) => prev - 1);
      return;
    }
    setSelectedMonth((prev) => prev + 1);
  };

  const handleDaySelect = (day: number) => {
    setDateSelected(day);
  };

  return (
    <div className="p-6 border border-primary-border-dashboard bg-gray-card-dashboard rounded-2xl w-full shadow-primary-base">
      <div className="text-center text-lg font-bold mb-2">
        {weekday} {/* ここに曜日を表示 */}
      </div>

      <div className="mx-auto w-[150px]">
        <div className="flex items-center justify-between">
          <button onClick={() => handleYearChange('prev')}>
            <img src="/images/icon-select-year.svg" alt="" className="rotate-180" />
          </button>
          <p className="font-bold text-2xl text-gray-title">{selectedYear}年</p>
          <button onClick={() => handleYearChange('next')}>
            <img src="/images/icon-select-year.svg" alt="" />
          </button>
        </div>
      </div>

      <div className="mx-auto w-[150px]">
        <div className="flex items-center justify-between">
          <button onClick={() => handleMonthChange('prev')}>
            <img src="/images/icon-select-month.svg" alt="" className="rotate-180" />
          </button>
          <p className="font-bold text-2xl text-gray-title">{selectedMonth + 1}月</p>
          <button onClick={() => handleMonthChange('next')}>
            <img src="/images/icon-select-month.svg" alt="" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 mt-2">
        {[...Array(daysInMonth)].map((_, index) => (
          <div
            key={index}
            className={clsx('flex justify-center items-center w-9 h-9', {
              'bg-primary-date-dashboard rounded-full': dateSelected == index + 1,
            })}
          >
            <button
              onClick={() => handleDaySelect(index + 1)}
              className={clsx('font-bold text-2xl text-gray-title', {})}
            >
              {index + 1}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
