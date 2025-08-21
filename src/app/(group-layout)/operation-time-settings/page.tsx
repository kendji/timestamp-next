import OperationTimeSetting from '@/components/organisms/OperationTimeSetting';

export interface DataOperationTimeSetting {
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
}

const Page = () => {
  const data: DataOperationTimeSetting[] = Array.from({ length: 10 }, (_, index) => ({
    key: `${index + 1}`,
    field1: { startDate: '2024/12/12', endDate: '2066/12/12' },
    field2: ['稼働', '稼働', ''],
    field3: ['2024/12/12 08:30', '2024/12/12 08:30', '2024/12/12 08:30'],
    field4: ['2024/12/12 08:30', '2024/12/12 08:30', '2024/12/12 08:30'],
    type: 'Public',
  }));

  data.unshift({
    key: `g`,
    field1: '',
    field2: ['稼働'],
    field3: ['2024/12/12 08:30'],
    field4: ['2024/12/12 08:30'],
    type: 'Private',
  });

  return (
    <div>
      <OperationTimeSetting dataSource={data} />
    </div>
  );
};

export default Page;
