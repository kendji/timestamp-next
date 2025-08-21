'use client';
import React, { useCallback, useEffect, useState } from 'react';

import { SearchOutlined, PlusSquareOutlined } from '@ant-design/icons';
import { Button, Input, Checkbox, Form } from 'antd';
import type { FormInstance, TableColumnsType } from 'antd';
import clsx from 'clsx';
import debounce from 'lodash/debounce';
import { useRouter } from 'next/navigation';

import { DataDepartmentMaster } from '@/app/(group-layout)/department-master/page';
import SelectColor from '@/components/atoms/SelectColor';
import SelectKB from '@/components/atoms/SelectKB';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableMaster from '@/components/molecules/TableMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { Endpoint } from '@/utils/endPoint';

interface DepartmentMasterProps {
  dataSource: DataDepartmentMaster[];
  addNewRowTable: () => void;
  exportCSV: () => void;
  saveData: () => void;
  DeleteProduct: () => void;
  importCSV: React.Dispatch<React.SetStateAction<DataDepartmentMaster[]>>;
  setStoreEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearch: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
  handleAddDepartment: (department: any) => void;
  selectStores: (number | string)[];
  selectDepartment: (number | string)[];
  selectAllStores: boolean;
  selectAllDepartment: boolean;
  setSelectStores: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  setSelectDepartment: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  setSelectAllStores: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectAllDepartment: React.Dispatch<React.SetStateAction<boolean>>;
  storeNames: { value: string; label: string }[];
  departmentNames: { value: string; label: string }[];
  tenpoNameSearch: string[];
  hanNameSearch: string[];
  setTenpoNameSearch: React.Dispatch<React.SetStateAction<string[]>>;
  setHanNameSearch: React.Dispatch<React.SetStateAction<string[]>>;
}

const DepartmentMaster: React.FC<DepartmentMasterProps> = React.memo(function DepartmentMaster({
  dataSource,
  selectStores,
  selectDepartment,
  selectAllStores,
  selectAllDepartment,
  addNewRowTable,
  // importCSV,
  exportCSV,
  saveData,
  DeleteProduct,
  setSelectStores,
  setSelectDepartment,
  setSelectAllStores,
  setSelectAllDepartment,
  setStoreEdits,
  onScroll,
  handleSearch,
  hasEdited,
  message,
  status,
  form,
  handleAddDepartment,
  storeNames,
  departmentNames,
  tenpoNameSearch,
  hanNameSearch,
  setTenpoNameSearch,
  setHanNameSearch,
}) {
  const router = useRouter();
  const titlePage = '店舗/部門マスタ';

  const [colorOptions, setColorOptions] = useState<{ color_code: string; color_id: number }[]>([]);

  useEffect(() => {
    const getColors = async () => {
      try {
        const response = await ApiClientSide.Get(Endpoint.Colors);
        const data: Array<{ color_code: string; color_id: number }> = response.data;

        setColorOptions(data);
      } catch (error) {
        console.log(error);
      }
    };

    getColors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * CheckBox Stores
   */
  const handleSelectAllStores = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAllStores(checked);
    if (checked) {
      setSelectStores(dataSource.map((row) => row.store_id));
    } else {
      setSelectStores([]);
    }
  };

  const handleCheckboxStores = (key: number | string) => {
    setSelectStores((prev) => {
      if (prev.includes(key)) {
        return prev.filter((item) => item !== key);
      } else {
        return [...prev, key];
      }
    });
  };

  /**
   * CheckBox Department
   */
  const handleSelectAllDepartments = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAllDepartment(checked);
    if (checked) {
      setSelectDepartment(dataSource.map((row) => row.store_id));
    } else {
      setSelectDepartment([]);
    }
  };

  const handleCheckboxDepartments = (key: number | string) => {
    setSelectDepartment((prev) => {
      if (prev.includes(key)) {
        return prev.filter((item) => item !== key);
      } else {
        return [...prev, key];
      }
    });
  };

  /**
   * =======================================
   */

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleChangeValueDepartment = useCallback(
    debounce((record: DataDepartmentMaster) => {
      setStoreEdits((prev) => Array.from(new Set([...prev, record.store_id])));
    }, 300),
    [],
  );

  const handleInputChange = (params: { field: string; record: DataDepartmentMaster; name: (string | number)[] }) => {
    handleChangeValueDepartment(params.record);

    if (params.field === 'store_code' || params.field === 'han_code') {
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
            indeterminate={selectStores.length > 0 && selectStores.length < dataSource.length}
            checked={selectAllStores}
            onChange={(e: any) => handleSelectAllStores(e)}
          />
        </div>
      ),
      key: 'store_id',
      className: '!p-1',
      width: 40,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.key - b?.key,
      render: (_: any, record: any, index: number) => (
        <Form.Item name={[index, 'store_id']} initialValue={record.store_id} className="!mb-0">
          <Checkbox
            checked={selectStores.includes(record.store_id)}
            onChange={() => handleCheckboxStores(record.store_id)}
          />
        </Form.Item>
      ),
    },

    // Column 店舗コード
    {
      title: '店舗コード',
      key: 'store_code',
      className: '!p-1',
      width: 200,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.store_code - b?.store_code,
      render: (_: any, record: any, index: number) => (
        <Form.Item name={[index, 'store_code']} initialValue={record.store_code} className="!mb-0">
          <Input
            placeholder="店舗コード"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'store_code',
                record,
                name: [index, 'store_code'],
              })
            }
          />
        </Form.Item>
      ),
    },

    // Column 店舗名称＊
    {
      title: (
        <div>
          店舗名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'store_name',
      className: '!p-1',
      width: 200,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.store_name - b?.store_name,
      render: (_: any, record: any, index: number) => (
        <Form.Item
          name={[index, 'store_name']}
          initialValue={record.store_name}
          className="!mb-0"
          rules={[{ required: record.store_name === null, message: '＊店舗名称は必須です' }]}
        >
          <Input
            placeholder="店舗名称"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'store_name',
                record,
                name: [index, 'store_name'],
              })
            }
          />
        </Form.Item>
      ),
    },

    {
      title: (
        <div>
          <Checkbox
            indeterminate={selectDepartment.length > 0 && selectDepartment.length < dataSource.length}
            checked={selectAllDepartment}
            onChange={(e: any) => handleSelectAllDepartments(e)}
          />
        </div>
      ),
      key: 'han_id',
      className: '!p-0',
      align: 'center' as const,
      width: 40,
      render: (_: any, record: any, ind: number) => (
        <div className="flex flex-col gap-1 items-center justify-center">
          {record.han.map((item: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center h-20 !px-2 border-gray-table', {
                'border-none': index === record.han.length - 1,
              })}
              key={item.han_id}
            >
              <Form.Item name={[ind, 'han', index, `han_id`]} initialValue={item.han_id} className="!mb-0">
                <Checkbox
                  checked={selectDepartment.includes(item.han_id)}
                  onChange={() => handleCheckboxDepartments(item.han_id)}
                />
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },

    {
      title: '部門コード',
      key: 'han_code',
      className: '!p-0',
      width: 200,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.han_code - b?.han_code,
      render: (_: any, record: any, ind: number) => (
        <div className="flex flex-col gap-1">
          {record.han.map((item: any, index: number) => (
            <div
              className={clsx('border-b flex items-center h-20 !px-2 border-gray-table', {
                'border-none': index === record.han.length - 1,
              })}
              key={item.han_id}
            >
              <Form.Item name={[ind, 'han', index, `han_code`]} initialValue={item.han_code} className="!mb-0 w-full">
                <Input
                  placeholder="部門コード"
                  style={{ width: '100%' }}
                  onChange={() =>
                    handleInputChange({
                      field: 'han_code',
                      record,
                      name: [ind, 'han', index, `han_code`],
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
      title: (
        <div>
          部門名称<span className="text-dark-red">＊</span>
        </div>
      ),
      className: '!p-0',
      width: 200,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.han_name - b?.han_name,
      render: (_: any, record: any, ind: number) => (
        <div className="flex flex-col gap-1">
          {record.han.map((item: any, index: number) => (
            <div
              className={clsx('border-b flex items-center h-20 !px-2 border-gray-table', {
                'border-none': index === record.han.length - 1,
              })}
              key={item.han_id}
            >
              <Form.Item
                name={[ind, 'han', index, `han_name`]}
                initialValue={item.han_name}
                className="!mb-0 w-full"
                rules={[{ required: item.han_name === null, message: '＊部門名称は必須です' }]}
                validateTrigger="onChange"
              >
                <Input
                  placeholder="部門名称"
                  style={{ width: '100%' }}
                  onChange={() =>
                    handleInputChange({
                      field: 'han_name',
                      record,
                      name: [ind, 'han', index, `han_name`],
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
      title: '部門色',
      className: '!p-0',
      width: 160,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.han_color - b?.han_color,
      render: (_: any, record: any, ind: number) => (
        <div className="flex flex-col gap-1">
          {record.han.map((item: any, index: number) => (
            <div
              className={clsx('border-b flex items-center h-20 !px-2 border-gray-table', {
                'border-none': index === record.han.length - 1,
              })}
              key={item.han_id}
            >
              <Form.Item name={[ind, 'han', index, `han_color`]} initialValue={item.han_color} className="!mb-0 w-full">
                <SelectColor
                  colorOptions={colorOptions}
                  style={{ width: '100%', height: 32 }}
                  onChange={() =>
                    handleInputChange({
                      field: 'han_color',
                      record,
                      name: [ind, 'han', index, `han_color`],
                    })
                  }
                  allowClear
                  listHeight={170}
                  placeholder="部門色"
                />
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },

    {
      title: '',
      key: 'plus',
      className: '!p-0',
      width: 80,
      align: 'center' as const,
      render: (_: any, record: any) => (
        <div className="flex flex-col gap-1 items-center justify-center">
          {record.han.map((item: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center h-20 !px-2 border-gray-table', {
                'border-none': index === record.han.length - 1,
              })}
              key={item.han_id}
            >
              <Button onClick={() => handleAddDepartment(record)}>
                <PlusSquareOutlined />
              </Button>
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
          value={tenpoNameSearch}
          mode="multiple"
          className="w-[150px]"
          placeholder="店舗"
          options={storeNames}
          onChange={(e) => setTenpoNameSearch(e)}
        />
        <SelectKB
          value={hanNameSearch}
          mode="multiple"
          className="w-[150px]"
          placeholder="部門"
          options={departmentNames}
          onChange={(e) => setHanNameSearch(e)}
        />
        <Button shape="circle" icon={<SearchOutlined />} onClick={handleSearch} />
      </>
    );
  };

  enum EModalType {
    SAVE = 'SAVE',
    DELETE = 'DELETE',
  }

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
          // importCSV={importCSV}
          exportCSV={exportCSV}
          onDelete={openModalDelete}
          selectedRowKeys={[1]}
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
});

export default DepartmentMaster;
