'use client';
import { PlusSquareOutlined } from '@ant-design/icons';
import { Button, Input, InputNumber } from 'antd';
import type { TableColumnsType } from 'antd';
import clsx from 'clsx';
import dayjs from 'dayjs';

import { DataAchievementRegistration } from '@/app/(group-layout)/achievement-registration/page';
import DatePickerJP from '@/components/atoms/DatePickerJP';
import TimePickerJP from '@/components/atoms/TimePickerJP';
import TableUI from '@/components/molecules/TableUI';

export interface AchievementRegistrationProps {
  dataSource: DataAchievementRegistration[];
}

const AchievementRegistration: React.FC<AchievementRegistrationProps> = ({ dataSource }) => {
  const titlePage = '実績登録';

  const dateFormat = 'YYYY/MM/DD';
  const timeFormat = 'HH:mm';

  const columns: TableColumnsType = [
    //案件*
    {
      title: (
        <div>
          案件<span className="text-dark-red">＊</span>
        </div>
      ),
      key: '案件',
      className: '!p-1 relative',
      align: 'center' as const,
      width: 200,
      render: (_: any, record: any) => (
        <div className="flex flex-col gap-2 absolute top-1">
          {record.field1.map((i: any, index: number) => (
            <div key={index}>
              <Input defaultValue={i} placeholder="部門名称" style={{ width: 'calc(100% - 8px)' }} />
            </div>
          ))}
        </div>
      ),
    },

    //計画
    {
      title: '計画',
      key: '計画',
      align: 'center' as const,
      children: [
        {
          title: <div>開始日時</div>,
          key: 'field1',
          align: 'center' as const,
          className: '!p-1 relative',
          width: 200,
          render: (_: any, record: any) => (
            <div className="flex flex-col w-full gap-2 absolute top-1">
              <DatePickerJP value={dayjs(record.field2, dateFormat)} className="!w-2/3" />
              <TimePickerJP value={dayjs(record.field2, timeFormat)} className="!w-[calc(100%-8px)]" />
            </div>
          ),
        },

        {
          title: <div>終了日時</div>,
          key: '終了日時',
          align: 'center' as const,
          className: '!p-1 relative',
          width: 200,
          render: (_: any, record: any) => (
            <div className="flex flex-col w-full gap-2 absolute top-1">
              <DatePickerJP value={dayjs(record.field3, dateFormat)} className="!w-2/3" />
              <TimePickerJP value={dayjs(record.field3, timeFormat)} className="!w-[calc(100%-8px)]" />
            </div>
          ),
        },
      ],
    },

    //実績
    {
      title: (
        <div>
          実績<span className="text-dark-red">＊</span>
        </div>
      ),
      align: 'center' as const,
      children: [
        {
          title: <div>開始日時</div>,
          key: '開始日時',
          className: '!p-0 relative',
          align: 'center' as const,
          width: 200,
          render: (_: any, record: any) => (
            <div className="flex flex-col items-center justify-center">
              {record.field4.map((_i: any, index: number) => (
                <div
                  className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                    'border-none': index === record.field4.length - 1,
                    'absolute top-1': record.field4.length === 1,
                  })}
                  key={index}
                >
                  <DatePickerJP value={dayjs(_i, dateFormat)} className="!w-2/3" placeholder="実績開始日" />
                  <TimePickerJP
                    value={dayjs(_i, timeFormat)}
                    className="!w-[calc(100%-4px)]"
                    placeholder="実績開始時間"
                  />
                </div>
              ))}
            </div>
          ),
        },

        {
          title: <div>終了日時</div>,
          key: '終了日時',
          className: '!p-0 relative',
          align: 'center' as const,
          width: 200,
          render: (_: any, record: any) => (
            <div className="flex flex-col items-center justify-center">
              {record.field5.map((_i: any, index: number) => (
                <div
                  className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                    'border-none': index === record.field5.length - 1,
                    'absolute top-1': record.field5.length === 1,
                  })}
                  key={index}
                >
                  <DatePickerJP value={dayjs(_i, dateFormat)} className="!w-2/3" />
                  <TimePickerJP value={dayjs(_i, timeFormat)} className="!w-[calc(100%-4px)]" />
                </div>
              ))}
            </div>
          ),
        },
        {
          title: '',
          key: 'action',
          align: 'center' as const,
          width: 80,
          className: '!p-0',
          render: (_: any, record: any) => (
            <div className="flex flex-col items-center justify-center">
              {record.field4.map((_i: any, index: number) => (
                <div
                  className={clsx(
                    'w-full border-b flex items-center justify-center !px-2 !py-1 border-gray-table !h-20',
                    {
                      'border-none': index === record.field4.length - 1,
                    },
                  )}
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
      ],
    },

    //実績数量
    {
      title: '実績数量',
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 160,
      render: (_: any, record: any) => (
        <div className="flex flex-col items-center justify-center">
          {record.field6.map((_i: any, index: number) => (
            <div
              className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table h-20', {
                'border-none': index === record.field4.length - 1,
                'absolute top-1': record.field4.length === 1,
              })}
              key={index}
            >
              <InputNumber<string>
                defaultValue={_i}
                style={{ width: '100%' }}
                min="0"
                max="1000"
                step="1"
                stringMode
                placeholder="数量"
              />
            </div>
          ))}
        </div>
      ),
    },
  ];

  const SearchItemComponent = () => {
    return <button className="btn-primary">検索</button>;
  };

  const onBackPage = () => {};

  return (
    <TableUI
      titlePage={titlePage}
      tableProps={{
        columns,
        dataSource,
      }}
      showNewAddition={false}
      onBackPage={onBackPage}
      SearchItemComponent={SearchItemComponent()}
    />
  );
};

export default AchievementRegistration;
