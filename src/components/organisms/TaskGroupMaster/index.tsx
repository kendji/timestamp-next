'use client';
import { PlusSquareOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input, Select, Space } from 'antd';
import type { FormInstance, TableColumnsType } from 'antd';
import clsx from 'clsx';

import { DataTaskGroupMaster, FormSearchTaskGroup, TaskGroups } from '@/app/(group-layout)/task-group-master/page';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction, useCallback, useMemo, useState } from 'react';
import { debounce } from 'lodash';
import { EModalType } from '@/utils/enum';
import TableMaster from '@/components/molecules/TableMaster';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import SelectKB from '@/components/atoms/SelectKB';

export interface AchievementRegistrationProps {
  dataSource: DataTaskGroupMaster[];
  addNewRowTable: () => void;
  exportCSV: () => void;
  saveData: () => void;
  DeleteProduct: () => void;
  importCSV: React.Dispatch<React.SetStateAction<DataTaskGroupMaster[]>>;
  selectedRowKeys: (string | number)[];
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  setTaskGroupEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearchTaskGroups: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
  productNames: { value: string; label: string; name: string }[];
  processNames: { value: string; label: string; name: string }[];
  subProcessNames: { value: string; label: string; name: string }[];
  groupNames: { value: string; key: string; label: string }[];
  handleAddGroups: (department: any) => void;
  formSearch: FormSearchTaskGroup;
  setFormSearch: Dispatch<SetStateAction<FormSearchTaskGroup>>;
}

const TaskGroupMaster: React.FC<AchievementRegistrationProps> = ({
  dataSource,
  selectedRowKeys,
  selectAll,
  setSelectAll,
  addNewRowTable,
  importCSV,
  exportCSV,
  saveData,
  DeleteProduct,
  setSelectedRowKeys,
  setTaskGroupEdits,
  onScroll,
  handleSearchTaskGroups,
  hasEdited,
  message,
  status,
  form,
  productNames,
  processNames,
  subProcessNames,
  handleAddGroups,
  groupNames,
  formSearch,
  setFormSearch,
}) => {
  const router = useRouter();
  const titlePage = '前後作業省略グループマスタ';

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.befaft_group_id));
    } else {
      setSelectedRowKeys([]);
    }
  };

  const handleCheckboxChange = (key: number | string) => {
    setSelectedRowKeys((prev) => {
      if (prev.includes(key)) {
        return prev.filter((item) => item !== key);
      } else {
        return [...prev, key];
      }
    });
  };

  const handleChangeValueProduct = useCallback(
    debounce((record: DataTaskGroupMaster) => {
      setTaskGroupEdits((prev) => Array.from(new Set([...prev, record.befaft_group_id])));
    }, 300),
    [],
  );

  const handleInputChange = (params: { field: string; record: DataTaskGroupMaster; name: (string | number)[] }) => {
    handleChangeValueProduct(params.record);
    if (params.field === 'befaft_group_name') {
      form.setFields([
        {
          name: params.name,
          errors: [],
        },
      ]);
    }
  };

  const Options_Search_ProductNames = useMemo(() => {
    return productNames.map((i) => {
      return { value: i.name, code: i.value };
    });
  }, [productNames]);

  const Options_Search_ProcessNames = useMemo(() => {
    return processNames.map((i) => {
      return { value: i.name, code: i.value };
    });
  }, [processNames]);

  const Options_Search_SubProcessNames = useMemo(() => {
    return subProcessNames.map((i) => {
      return { value: i.name, code: i.label };
    });
  }, [subProcessNames]);

  const columns: TableColumnsType = [
    {
      title: (
        <div>
          <Checkbox
            indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < dataSource.length}
            checked={selectAll}
            onChange={(e: any) => handleSelectAllChange(e)}
          />
        </div>
      ),
      key: 'befaft_group_id',
      width: 40,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.befaft_group_id - b?.befaft_group_id,
      render: (_: any, record: any, index: number) => (
        <Form.Item name={[index, 'befaft_group_id']} className="!mb-0" initialValue={record.befaft_group_id}>
          <Checkbox
            checked={selectedRowKeys.includes(record.befaft_group_id)}
            onChange={() => handleCheckboxChange(record.befaft_group_id)}
          />
        </Form.Item>
      ),
    },

    //省略グループ名称*
    {
      title: (
        <div>
          省略グループ名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'befaft_group_name',
      className: '!p-1 relative',
      align: 'center' as const,
      width: 240,
      sorter: (a: any, b: any) => a?.befaft_group_name - b?.befaft_group_name,
      render: (_: any, record: any, index) => (
        <Form.Item
          name={[index, 'befaft_group_name']}
          initialValue={record.befaft_group_name}
          className="!mb-0"
          rules={[{ required: record.sagyo_name, message: '＊すでに使用されているコードです' }]}
        >
          <Input
            onChange={(e) =>
              handleInputChange({
                field: 'befaft_group_name',
                record,
                name: [index, 'befaft_group_name'],
              })
            }
          />
        </Form.Item>
      ),
    },

    //製品*
    {
      title: (
        <div>
          製品<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'seihin_code',
      className: '!p-0 relative',
      align: 'center' as const,
      width: 160,
      sorter: (a: any, b: any) => a?.seihin_code - b?.seihin_code,
      render: (_: any, record: any, ind) => (
        <div className="flex flex-col items-center justify-center">
          {record.befaft_group_syosai.map((item: TaskGroups, index: number) => (
            <div
              className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                'border-none': index === record.befaft_group_syosai.length - 1,
                'absolute top-1': record.befaft_group_syosai.length === 1 && record.befaft_group_syosai.length > 1,
              })}
              key={item.befaft_group_syosai_id}
            >
              <Form.Item
                name={[ind, 'befaft_group_syosai', index, 'seihin_code']}
                initialValue={item.seihin_code}
                className="!mb-0"
                rules={[{ required: record.sagyo_name, message: '＊製品は必須です' }]}
              >
                <Select
                  className="text-left"
                  style={{ width: '100%', height: 32 }}
                  options={productNames}
                  placeholder="選択してください"
                  allowClear
                  onChange={(e) =>
                    handleInputChange({
                      field: 'seihin_code',
                      record,
                      name: [ind, 'befaft_group_syosai', index, 'seihin_code'],
                    })
                  }
                />
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },

    //工程*
    {
      title: (
        <div>
          工程<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'kotei_code',
      className: '!p-0 relative',
      align: 'center' as const,
      width: 160,
      sorter: (a: any, b: any) => a?.kotei_code - b?.kotei_code,
      render: (_: any, record: any, ind) => (
        <div className="flex flex-col items-center justify-center">
          {record.befaft_group_syosai.map((item: TaskGroups, index: number) => (
            <div
              className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                'border-none': index === record.befaft_group_syosai.length - 1,
                'absolute top-1': record.befaft_group_syosai.length === 1 && record.befaft_group_syosai.length > 1,
              })}
              key={item.befaft_group_syosai_id}
            >
              <Form.Item
                name={[ind, 'befaft_group_syosai', index, 'kotei_code']}
                initialValue={item.kotei_code}
                className="!mb-0"
                rules={[{ required: record.kotei_code, message: '＊工程は必須です' }]}
              >
                <Select
                  className="text-left"
                  options={processNames}
                  style={{ width: '100%', height: 32 }}
                  placeholder="選択してください"
                  allowClear
                  onChange={(e) =>
                    handleInputChange({
                      field: 'kotei_code',
                      record,
                      name: [ind, 'befaft_group_syosai', index, 'kotei_code'],
                    })
                  }
                />
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },

    //小工程*
    {
      title: (
        <div>
          小工程<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'syo_kotei_id',
      className: '!p-0 relative',
      align: 'center' as const,
      width: 160,
      sorter: (a: any, b: any) => a?.syo_kotei_id - b?.syo_kotei_id,
      render: (_: any, record: any, ind) => (
        <div className="flex flex-col items-center justify-center">
          {record.befaft_group_syosai.map((item: TaskGroups, index: number) => (
            <div
              className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                'border-none': index === record.befaft_group_syosai.length - 1,
                'absolute top-1': record.befaft_group_syosai.length === 1 && record.befaft_group_syosai.length > 1,
              })}
              key={item.befaft_group_syosai_id}
            >
              <Form.Item
                name={[ind, 'befaft_group_syosai', index, 'syo_kotei_id']}
                initialValue={item.syo_kotei_id}
                className="!mb-0"
                rules={[{ required: record.syo_kotei_id, message: '＊小工程は必須です' }]}
              >
                <Select
                  options={subProcessNames}
                  className="text-left"
                  style={{ width: '100%', height: 32 }}
                  placeholder="選択してください"
                  allowClear
                  onChange={(e) =>
                    handleInputChange({
                      field: 'syo_kotei_id',
                      record,
                      name: [ind, 'befaft_group_syosai', index, 'syo_kotei_id'],
                    })
                  }
                />
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },

    {
      title: '',
      key: 'befaft_group_syosai_id',
      align: 'center' as const,
      width: 80,
      className: '!p-0',
      render: (_: any, record: any, ind) => (
        <div className="flex flex-col items-center justify-center">
          {record.befaft_group_syosai.map((item: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !py-1 border-gray-table h-10', {
                'border-none': index === record.befaft_group_syosai.length - 1,
              })}
              key={item.befaft_group_syosai_id}
            >
              <Form.Item
                name={[ind, 'befaft_group_syosai', index, 'befaft_group_syosai_id']}
                initialValue={item.befaft_group_syosai_id}
                className="!mb-0"
              >
                <Button onClick={() => handleAddGroups(record)}>
                  <PlusSquareOutlined />
                </Button>
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const SearchItemComponent = () => {
    return (
      <>
        <SelectKB
          mode="multiple"
          className="w-[200px]"
          value={formSearch.befaft_group_name}
          placeholder="前後作業省略グループ"
          options={groupNames}
          allowClear
          onChange={(e) => setFormSearch((prev: FormSearchTaskGroup) => ({ ...prev, befaft_group_name: e }))}
        />

        <Select
          mode="multiple"
          value={formSearch.seihin_name}
          className="w-[150px]"
          placeholder="製品"
          options={Options_Search_ProductNames}
          allowClear
          optionRender={(option) => (
            <Space>
              <span aria-label={option.data.value}>{option.data.value}</span>
              {option.data.code}
            </Space>
          )}
          onChange={(e) => setFormSearch((prev: FormSearchTaskGroup) => ({ ...prev, seihin_name: e }))}
        />

        <Select
          mode="multiple"
          className="w-[150px]"
          value={formSearch.kotei_name}
          placeholder="工程"
          options={Options_Search_ProcessNames}
          optionRender={(option) => (
            <Space>
              <span aria-label={option.data.value}>{option.data.value}</span>
              {option.data.code}
            </Space>
          )}
          onChange={(e) => setFormSearch((prev: FormSearchTaskGroup) => ({ ...prev, kotei_name: e }))}
          allowClear
        />

        <Select
          mode="multiple"
          className="w-[150px]"
          value={formSearch.syo_kotei_name}
          placeholder="小工程"
          options={Options_Search_SubProcessNames}
          optionRender={(option) => (
            <Space>
              <span aria-label={option.data.value}>{option.data.value}</span>
              {option.data.code}
            </Space>
          )}
          onChange={(e) => setFormSearch((prev: FormSearchTaskGroup) => ({ ...prev, syo_kotei_name: e }))}
          allowClear
        />

        <Button shape="circle" icon={<SearchOutlined />} onClick={handleSearchTaskGroups} />
      </>
    );
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');

  const openModalDelete = () => {
    setModalType(EModalType.DELETE);
    setIsModalOpen(true);
  };

  const openModalSaveData = () => {
    setModalType(EModalType.SAVE);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleOk = () => {
    setIsModalOpen(false);
    switch (modalType) {
      case EModalType.SAVE:
        router.back();
        break;
      case EModalType.DELETE:
        DeleteProduct();
        break;
      default:
        break;
    }
  };

  /**
   * Back Router
   */
  const onBackPage = () => {
    if (hasEdited) {
      openModalSaveData();
    }
    router.back();
  };

  return (
    <>
      <Form form={form}>
        <TableMaster
          titlePage={titlePage}
          tableProps={{
            columns,
            dataSource,
          }}
          SearchItemComponent={SearchItemComponent()}
          addNewRowTable={addNewRowTable}
          // importCSV={importCSV}
          exportCSV={exportCSV}
          onDelete={openModalDelete}
          selectedRowKeys={selectedRowKeys}
          onSave={saveData}
          onBackPage={onBackPage}
          onScroll={onScroll}
          message={message}
          status={status}
        />
      </Form>
      <ConfirmModal isModalOpen={isModalOpen} type={modalType} handleCancel={handleCancel} handleOk={handleOk} />
    </>
  );
};

export default TaskGroupMaster;
