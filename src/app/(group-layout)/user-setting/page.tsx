import UserSetting from '@/components/organisms/UserSetting';

export interface DataUserSetting {
  key: string;
  field1: string;
  field2: string[];
  field3: string[];
  field4: string[];
  field5: string[];
  field6: string[];
  field7: string[];
}

const Page = () => {
  const data: DataUserSetting[] = Array.from({ length: 20 }, (_, index) => ({
    key: `${index + 1}`,
    field1: '',
    field2: ['', '', ''],
    field3: ['', '', ''],
    field4: ['', '', ''],
    field5: ['', '', ''],
    field6: ['', '', ''],
    field7: ['', '', ''],
  }));

  return (
    <div>
      <UserSetting dataSource={data} />
    </div>
  );
};

export default Page;
