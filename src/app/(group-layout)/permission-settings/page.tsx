import PermissionSetting from '@/components/organisms/PermissionSetting';

export interface DataPermissionSetting {
  key: string;
  field1: string;
  field2: string;
  field3: string;
}

const Page = () => {
  const data: DataPermissionSetting[] = Array.from({ length: 20 }, (_, index) => ({
    key: `${index + 1}`,
    field1: `${String.fromCharCode(65 + (index % 26))}部門`,
    field2: `A-${String(index + 1).padStart(9, '0')}`,
    field3: `${String.fromCharCode(65 + (index % 26))}工程`,
  }));

  return (
    <div>
      <PermissionSetting dataSource={data} />
    </div>
  );
};

export default Page;
