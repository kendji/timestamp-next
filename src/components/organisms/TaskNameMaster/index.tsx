'use client';

import React, { useCallback, useState } from 'react';

import { SearchOutlined } from '@ant-design/icons';
import { Input, Button, Form, Checkbox } from 'antd';
import type { TableColumnsType, FormInstance } from 'antd';
import debounce from 'lodash/debounce';
import { useRouter } from 'next/navigation';

import { DataTaskNameMaster } from '@/app/(group-layout)/task-name-master/page';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableMaster from '@/components/molecules/TableMaster';
import { EModalType } from '@/utils/enum';

interface TaskNameMasterProps {
  dataSource: DataTaskNameMaster[];
  textSearch: string;
  addNewRowTable: () => void;
  exportCSV: () => void;
  saveData: () => void;
  setTextSearch: React.Dispatch<React.SetStateAction<string>>;
  DeleteProduct: () => void;
  importCSV: React.Dispatch<React.SetStateAction<DataTaskNameMaster[]>>;
  selectedRowKeys: (string | number)[];
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  setTaskNameEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearchTaskName: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
}

const TaskNameMaster: React.FC<TaskNameMasterProps> = ({
  dataSource,
  selectedRowKeys,
  selectAll,
  textSearch,
  setSelectAll,
  addNewRowTable,
  // importCSV,
  exportCSV,
  saveData,
  DeleteProduct,
  setSelectedRowKeys,
  setTaskNameEdits,
  setTextSearch,
  onScroll,
  handleSearchTaskName,
  hasEdited,
  message,
  status,
  form,
}) => {
  const router = useRouter();
  const titlePage = '作業名称マスタ';

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.sagyo_id));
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

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleChangeValueProduct = useCallback(
    debounce((record: DataTaskNameMaster) => {
      setTaskNameEdits((prev) => Array.from(new Set([...prev, record.sagyo_id])));
    }, 300),
    [],
  );

  const handleInputChange = (params: { field: string; record: DataTaskNameMaster; name: string[] }) => {
    handleChangeValueProduct(params.record);
    if (params.field === 'sagyo_code') {
      form.setFields([
        {
          name: params.name,
          errors: [],
        },
      ]);
    }
  };

  const columns: TableColumnsType = [
    {
      title: (
        <div>
          <Checkbox
            indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < dataSource.length}
            checked={selectAll}
            onChange={(e: any) => handleSelectAllChange(e)}
          />

          {selectAll}
        </div>
      ),
      key: 'sagyo_id',
      width: 40,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.sagyo_id - b?.sagyo_id,
      render: (_: any, record: any) => (
        <Form.Item name={[record.key, 'sagyo_id']} initialValue={record.sagyo_id} className="!mb-0">
          <Checkbox
            checked={selectedRowKeys.includes(record.sagyo_id)}
            onChange={() => handleCheckboxChange(record.sagyo_id)}
          />
        </Form.Item>
      ),
    },
    // Column 作業コード
    {
      title: '作業コード',
      key: 'sagyo_code',
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.sagyo_code.length - b?.sagyo_code.length,
      render: (_: any, record: any) => (
        <Form.Item name={[record.key, 'sagyo_code']} initialValue={record.sagyo_code} className="!mb-0">
          <Input
            placeholder="作業コード"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'sagyo_code',
                record,
                name: [record.key, 'sagyo_code'],
              })
            }
          />
        </Form.Item>
      ),
    },

    // Column 作業名称*
    {
      title: (
        <div>
          作業名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'sagyo_name_',
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.sagyo_name.length - b?.sagyo_name.length,
      render: (_: any, record: any) => (
        <Form.Item
          name={[record.key, 'sagyo_name']}
          initialValue={record.sagyo_name}
          className="!mb-0"
          rules={[{ required: record.sagyo_name === '', message: '＊作業名称は必須です' }]}
        >
          <Input
            placeholder="作業名称"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'sagyo_name',
                record,
                name: [record.key, 'sagyo_name'],
              })
            }
          />
        </Form.Item>
      ),
    },
  ];

  const SearchItemComponent = () => {
    return (
      <>
        <Input
          value={textSearch}
          className="w-[150px]"
          placeholder="キーワード"
          onChange={(e) => setTextSearch(e.target.value)}
        />
        <Button shape="circle" icon={<SearchOutlined />} onClick={handleSearchTaskName} />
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
        // saveData();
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
    } else {
      router.back();
    }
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

export default TaskNameMaster;
