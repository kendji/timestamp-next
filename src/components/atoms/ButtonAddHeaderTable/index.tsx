'use client';

import { PlusCircleFilled } from '@ant-design/icons';

interface ButtonAddHeaderTable {
  name: string;
}

export const ButtonAddHeaderTable: React.FC<ButtonAddHeaderTable> = ({ name }) => {
  return (
    <button className="flex items-center justify-center gap-1 btn-primary">
      <PlusCircleFilled />
      <p className="font-bold text-[11px] leading-3">{name}</p>
    </button>
  );
};
