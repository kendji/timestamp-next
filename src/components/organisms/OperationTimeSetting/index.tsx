'use client';

import React, { useState } from 'react';

import { SearchOutlined, PlusSquareOutlined } from '@ant-design/icons';
import { Input, Button, Checkbox } from 'antd';
import type { TableColumnsType } from 'antd';
import clsx from 'clsx';
import dayjs from 'dayjs';

import { DataOperationTimeSetting } from '@/app/(group-layout)/operation-time-settings/page';
import DatePickerJP from '@/components/atoms/DatePickerJP';
import SelectKB from '@/components/atoms/SelectKB';
import TimePickerJP from '@/components/atoms/TimePickerJP';
import TableUI from '@/components/molecules/TableUI';

interface OperationTimeSettingProps {
  dataSource: DataOperationTimeSetting[];
}

const OperationTimeSetting: React.FC<OperationTimeSettingProps> = ({ dataSource }) => {
  const [typeSetting, setTypeSetting] = useState('general');
  const timeFormat = 'HH:mm';
  const styleClassName = {
    settingPrivate: '!bg-green-forest h-full',
  };

  const titlePage = (type: string) => {
    const label = menuSettings.find((i) => i.value === type)?.label;
    return `稼働時刻設定（${label}）`;
  };

  const menuSettings = [
    { value: 'general', label: '全体 ' },
    { value: 'separate', label: '部門' },
  ];

  const columns: TableColumnsType = [
    {
      title: <Checkbox />,
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 40,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, _record: any) => (
        <div className={`${_record.type === 'Private' ? '!bg-green-forest h-full p-2' : ''}`}>
          <Checkbox />
        </div>
      ),
    },

    // Column 権限種類名*
    {
      title: (
        <div>
          期間<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      align: 'center' as const,
      className: '!p-0',
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, _record: any) => (
        <div
          className={`${_record.type === 'Private' ? 'flex items-center justify-center ' + styleClassName['settingPrivate'] : ''} px-2`}
        >
          {_record.type === 'Public' ? (
            <div className="flex flex-col h-full justify-between py-2">
              <DatePickerJP value={dayjs(_record.field1.startDate)} format="YYYY年/MM月/DD日" />
              <p className="rotate-90">～</p>
              <DatePickerJP value={dayjs(_record.field1.endDate)} format="YYYY年/MM月/DD日" />
            </div>
          ) : (
            <Input />
          )}
        </div>
      ),
    },

    {
      title: <Checkbox />,
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 40,
      render: (_: any, record: any) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {record.field2.map((i: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': index === record.field2.length - 1,
              })}
              key={index}
            >
              <Checkbox />
            </div>
          ))}
        </div>
      ),
    },

    {
      title: (
        <div>
          ジャンル<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 180,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, record: any) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {record.field2.map((i: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': index === record.field2.length - 1,
              })}
              key={index}
            >
              <SelectKB defaultValue={i} className="w-full" placeholder="ジャンル" />
            </div>
          ))}
        </div>
      ),
    },

    {
      title: (
        <div>
          開始時刻<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 180,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, record: any) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {record.field3.map((i: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': index === record.field3.length - 1,
              })}
              key={index}
            >
              <TimePickerJP
                value={dayjs(i, timeFormat)}
                className="w-full"
                format={timeFormat}
                placeholder="開始時刻"
              />
            </div>
          ))}
        </div>
      ),
    },

    {
      title: (
        <div>
          終了時刻<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 180,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, record: any) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {record.field4.map((i: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': index === record.field4.length - 1,
              })}
              key={index}
            >
              <TimePickerJP value={dayjs(i, timeFormat)} className="w-full" format="HH:mm" placeholder="開始時刻" />
            </div>
          ))}
        </div>
      ),
    },

    {
      title: '',
      key: 'action1',
      className: '!p-0',
      width: 80,
      align: 'center' as const,
      render: (_: any, record: any) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {record.field3.map((_i: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 h-10 border-gray-table', {
                'border-none': index === record.field3.length - 1,
              })}
              key={index}
            >
              <Button>
                <PlusSquareOutlined />
              </Button>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const ChangeTypeSetting = (i: { value: string; label: string }) => {
    setTypeSetting(i.value);
  };

  const HeaderItemComponent = () => {
    return (
      <div className="flex items-center justify-between gap-40">
        <div className="flex items-center gap-6">
          <button className="btn-default">デフォルト追加</button>
          <button className="btn-default">期間追加</button>
        </div>

        <div className="flex flex-col gap-1">
          {menuSettings.map((i) => (
            <button
              className="flex items-center gap-1 cursor-pointer"
              key={i.value}
              onClick={() => ChangeTypeSetting(i)}
            >
              <div
                className={`w-2 h-2 rounded-full ${typeSetting === i.value ? 'bg-yellow-orange' : 'bg-white'}`}
              ></div>
              <p className={`text-xs ${typeSetting === i.value ? 'text-yellow-orange' : 'text-white'}`}>{i.label}</p>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const SearchItemComponent = () => {
    return (
      <>
        <Input className="w-[150px]" placeholder="期間" />
        <Button shape="circle" icon={<SearchOutlined />} />
      </>
    );
  };

  const onBackPage = () => { };

  return (
    <TableUI
      titlePage={titlePage(typeSetting)}
      tableProps={{
        columns,
        dataSource,
      }}
      onBackPage={onBackPage}
      HeaderItemComponent={HeaderItemComponent()}
      SearchItemComponent={SearchItemComponent()}
    />
  );
};

export default OperationTimeSetting;
