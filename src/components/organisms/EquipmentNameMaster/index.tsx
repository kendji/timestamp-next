'use client';

import React, { useState } from 'react';

import { SearchOutlined } from '@ant-design/icons';
import type { FormInstance, TableColumnsType } from 'antd';
import { Input, InputNumber, Button, Checkbox, Form } from 'antd';
import { useRouter } from 'next/navigation';

import { DataEquipmentNameMaster } from '@/app/(group-layout)/equipment-name-master/page';
import SelectKB from '@/components/atoms/SelectKB';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableMaster from '@/components/molecules/TableMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { Endpoint } from '@/utils/endPoint';
import { EModalType, EquipmentStatusOptions } from '@/utils/enum';

interface EquipNameMasterProps {
  dataSource: DataEquipmentNameMaster[];
  textSearch: string;
  statusSearch: (string | null)[];
  addNewRowTable: () => void;
  exportCSV: () => void;
  saveData: () => void;
  setTextSearch: React.Dispatch<React.SetStateAction<string>>;
  setStatusSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  DeleteProduct: () => void;
  importCSV: React.Dispatch<React.SetStateAction<DataEquipmentNameMaster[]>>;
  selectedRowKeys: (string | number)[];
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  setDataProductNameMaster: React.Dispatch<React.SetStateAction<DataEquipmentNameMaster[]>>;
  productEdits: (string | number)[];
  setProductEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearch: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
}

const EquipNameMaster: React.FC<EquipNameMasterProps> = ({
  dataSource,
  selectedRowKeys,
  selectAll,
  productEdits,
  textSearch,
  statusSearch,
  setSelectAll,
  addNewRowTable,
  importCSV,
  exportCSV,
  saveData,
  DeleteProduct,
  setSelectedRowKeys,
  setDataProductNameMaster,
  setProductEdits,
  setTextSearch,
  setStatusSearch,
  onScroll,
  handleSearch,
  hasEdited,
  message,
  status,
  form,
}) => {
  const titlePage = '装置名称マスタ';

  const router = useRouter();

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.souchi_id));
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

  const handleChangeValueProduct = (field: string, key: number, value: string | number | null) => {
    const data = dataSource.map((item) => {
      if (item.key === key) {
        return { ...item, [field]: value };
      }
      return item;
    });

    setDataProductNameMaster(data);

    if (dataSource[key].souchi_id) {
      const prdEdits = Array.from(new Set([...productEdits, dataSource[key].souchi_id]));
      setProductEdits(prdEdits);
    }
  };

  const handleInputChange = (field: string, record: DataEquipmentNameMaster, value: string | number | null) => {
    handleChangeValueProduct(field, Number(record.key), value);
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
      key: 'action1',
      className: '!p-1',
      width: 40,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.souchi_id - b?.souchi_id,
      render: (_: any, record: any) => (
        <Checkbox
          checked={selectedRowKeys.includes(record.souchi_id)}
          onChange={() => handleCheckboxChange(record.souchi_id)}
        />
      ),
    },

    // Column 装置コード*
    {
      title: '装置コード',
      key: 'action1',
      className: '!p-1',
      width: 240,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.souchi_code - b?.souchi_code,
      render: (_: any, record: any) => (
        <Form.Item
          name={`souchi_code_${record.souchi_id}`}
          initialValue={record.souchi_code}
          className="!mb-0"
          rules={[
            {
              pattern: /^[A-Za-z0-9]{1,20}$/,
              message: '＊装置コードの入力は半角英数字の20文字以内となります',
            },
            {
              validator: async (_, value) => {
                if (!value || typeof record.souchi_id === 'number') return Promise.resolve();

                const payload = [value];
                const response = await ApiClientSide.Post(Endpoint.HasSouchiCode, payload);

                if (!response?.data?.length) {
                  return Promise.resolve();
                }

                return Promise.reject(new Error('＊すでに使用されているコードです'));
              },
            },
          ]}
          validateTrigger="onChange"
        >
          <Input
            placeholder="装置コード"
            style={{ width: '100%' }}
            onChange={(e) => handleInputChange('souchi_code', record, e.target.value)}
          />
        </Form.Item>
      ),
    },

    // Column 装置名称*
    {
      title: (
        <div>
          装置名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-1',
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.souchi_name - b?.souchi_name,
      render: (_: any, record: any) => (
        <Form.Item
          name={`souchi_name_${record.souchi_id}`}
          initialValue={record.souchi_name}
          className="!mb-0"
          rules={[
            { required: record.souchi_name === null, message: '＊装置名称は必須です' },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();

                if (value?.length <= 128) {
                  return Promise.resolve();
                }

                return Promise.reject(new Error('＊装置名称の入力は128文字以内となります'));
              },
            },
          ]}
          validateTrigger="onChange"
        >
          <Input
            placeholder="装置名称"
            style={{ width: '100%' }}
            onChange={(e) => handleInputChange('souchi_name', record, e.target.value)}
          />
        </Form.Item>
      ),
    },

    // Column 台数*
    {
      title: (
        <div>
          台数<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-1',
      align: 'center' as const,
      width: 120,
      sorter: (a: any, b: any) => a?.daisu - b?.daisu,
      render: (_: any, record: any) => (
        <Form.Item
          name={`daisu_${record.souchi_id}`}
          initialValue={record.daisu}
          className="!mb-0"
          rules={[
            { required: record.daisu === null, message: '＊台数は必須です' },
            {
              pattern: /^[0-9]{1,5}$/,
              message: '＊台数の入力は半角英数字の5文字以内となります',
            },
          ]}
          validateTrigger="onChange"
        >
          <InputNumber<number>
            style={{ width: '100%' }}
            placeholder="台数"
            onChange={(e) => handleInputChange('daisu', record, e)}
          />
        </Form.Item>
      ),
    },

    // Column ステータス*
    {
      title: 'ステータス',
      key: 'action1',
      className: '!p-1',
      align: 'center' as const,
      width: 200,
      sorter: (a: any, b: any) => a?.status - b?.status,
      render: (_: any, record: any) => (
        <Form.Item name={`status_${record.souchi_id}`} initialValue={record.status} className="!mb-0">
          <SelectKB
            style={{ width: '100%', height: 32 }}
            options={EquipmentStatusOptions}
            placeholder="選択してください"
            onChange={(e) => handleInputChange('status', record, e)}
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
        <SelectKB
          value={statusSearch}
          mode="multiple"
          className="w-[150px]"
          options={EquipmentStatusOptions}
          placeholder="ステータス"
          onChange={(e) => setStatusSearch(e)}
        />
        <Button shape="circle" icon={<SearchOutlined />} onClick={handleSearch} />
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
          importCSV={importCSV}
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

export default EquipNameMaster;
