'use client';

import React, { useCallback, useState } from 'react';

import { SearchOutlined } from '@ant-design/icons';
import { Input, Button, Checkbox, Form } from 'antd';
import type { FormInstance, TableColumnsType } from 'antd';
import debounce from 'lodash/debounce';
import { useRouter } from 'next/navigation';

import { DataProcessNameMaster } from '@/app/(group-layout)/process-name-master/page';
import SelectKB from '@/components/atoms/SelectKB';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableMaster from '@/components/molecules/TableMaster';
import { selectLabelRender } from '@/utils/common/helper';
import { EModalType } from '@/utils/enum';

interface ProcessNameMasterProps {
  dataSource: DataProcessNameMaster[];
  koteiName: string;
  hanNameSearch: (string | null)[];
  addNewRowTable: () => void;
  exportCSV: () => void;
  saveData: () => void;
  setKoteiName: React.Dispatch<React.SetStateAction<string>>;
  setHanNameSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  DeleteProcess: () => void;
  // importCSV: React.Dispatch<React.SetStateAction<DataProcessNameMaster[]>>;
  selectedRowKeys: (string | number)[];
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  setProcessEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearchProcess: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
  departmentNames: { value: number; label: string }[];
}

const ProcessNameMaster: React.FC<ProcessNameMasterProps> = ({
  dataSource,
  selectedRowKeys,
  selectAll,
  koteiName,
  hanNameSearch,
  setSelectAll,
  addNewRowTable,
  // importCSV,
  exportCSV,
  saveData,
  DeleteProcess,
  setSelectedRowKeys,
  setProcessEdits,
  setHanNameSearch,
  setKoteiName,
  onScroll,
  handleSearchProcess,
  hasEdited,
  message,
  status,
  form,
  departmentNames,
}) => {
  const router = useRouter();
  const titlePage = '工程名称マスタ';

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.koutei_id));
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
    debounce((record: DataProcessNameMaster) => {
      setProcessEdits((prev) => Array.from(new Set([...prev, record.koutei_id])));
    }, 300),
    [],
  );

  const handleInputChange = (params: { field: string; record: DataProcessNameMaster; name: string[] }) => {
    handleChangeValueProduct(params.record);
    if (params.field === 'koutei_code') {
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
        </div>
      ),
      key: 'koutei_id',
      width: 40,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.koutei_id - b?.koutei_id,
      render: (_: any, record: any) => (
        <Form.Item name={[record.key, 'koutei_id']} initialValue={record.koutei_id} className="!mb-0">
          <Checkbox
            checked={selectedRowKeys.includes(record.koutei_id)}
            onChange={() => handleCheckboxChange(record.koutei_id)}
          />
        </Form.Item>
      ),
    },

    // Column 部門*
    {
      title: (
        <div>
          部門<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'han_id',
      width: 240,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.han_id.length - b?.han_id.length,
      render: (_: any, record: any) => (
        <Form.Item
          name={[record.key, 'han_id']}
          initialValue={record.han_id}
          className="!mb-0"
          rules={[{ required: record.han_id === '', message: '＊部門は必須です' }]}
          validateTrigger="onChange"
        >
          <SelectKB
            style={{ width: '100%', height: 32 }}
            options={departmentNames}
            placeholder="選択してください"
            labelRender={selectLabelRender}
            onChange={() =>
              handleInputChange({
                field: 'han_id',
                record,
                name: [record.key, 'han_id'],
              })
            }
          />
        </Form.Item>
      ),
    },

    // Column 工程コード
    {
      title: '工程コード',
      key: 'koutei_code',
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.koutei_code - b?.koutei_code,
      render: (_: any, record: any) => (
        <Form.Item name={[record.key, 'koutei_code']} initialValue={record.koutei_code} className="!mb-0">
          <Input
            placeholder="工程コード"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'koutei_code',
                record,
                name: [record.key, 'koutei_code'],
              })
            }
          />
        </Form.Item>
      ),
    },

    // Column 工程名称
    {
      title: (
        <div>
          工程名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'koutei_name',
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.field3.length - b?.field3.length,
      render: (_: any, record: any) => (
        <Form.Item
          name={[record.key, 'koutei_name']}
          initialValue={record.koutei_name}
          className="!mb-0"
          rules={[{ required: record.koutei_name === '', message: '＊工程名称は必須です' }]}
          validateTrigger="onChange"
        >
          <Input
            placeholder="工程名"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'koutei_name',
                record,
                name: [record.key, 'koutei_name'],
              })
            }
          />
        </Form.Item>
      ),
    },
  ];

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
        DeleteProcess();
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

  const SearchItemComponent = () => {
    return (
      <>
        <SelectKB
          mode="multiple"
          value={hanNameSearch}
          className="w-[150px]"
          options={departmentNames}
          placeholder="部門名"
          labelRender={selectLabelRender}
          onChange={(e) => setHanNameSearch(e)}
        />
        <Input
          value={koteiName}
          className="w-[150px]"
          placeholder="キーワード"
          onChange={(e) => setKoteiName(e.target.value)}
        />
        <Button shape="circle" icon={<SearchOutlined />} onClick={handleSearchProcess} />
      </>
    );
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

export default ProcessNameMaster;
