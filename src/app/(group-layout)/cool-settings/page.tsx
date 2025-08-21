import CoolSettings from '@/components/organisms/CoolSettings';

export interface CoolSettingsData {
  key: string;
  field1:
  | {
    startDate: string;
    endDate: string;
  }
  | string;
  field2: string[];
  field3: string[];
  field4: string[];
  type: string;
  cool_day_id?: number;
  cool_time_ids?: number[];
}

const Page = () => {
  const data: CoolSettingsData[] = Array.from({ length: 10 }, (_, index) => ({
    key: `${index + 1}`,
    field1: { startDate: '2024/12/12', endDate: '2066/12/12' },
    field2: ['2024/12/12 08:30', '2024/12/12 08:30', '2024/12/12 08:30'],
    field3: ['2024/12/12 08:30', '2024/12/12 08:30', '2024/12/12 08:30'],
    field4: ['', '5', '5'],
    type: 'Public',
  }));

  data.unshift({
    key: `g`,
    field1: 'デフォルト',
    field2: ['2024/12/12 08:30'],
    field3: ['2024/12/12 08:30'],
    field4: [''],
    type: 'Private',
  });

  return (
    <div>
      <CoolSettings dataSource={data} />
    </div>
  );
};

export default Page;
