'use client';

import React, { useEffect, useState } from 'react';

import { SearchOutlined } from '@ant-design/icons';
import { Input, Button, Checkbox, Form } from 'antd';
import type { FormInstance, TableColumnsType } from 'antd';
import { useRouter } from 'next/navigation';

import { DataSubProcessNameMaster } from '@/app/(group-layout)/sub-process-name-master/page';
import SelectKB from '@/components/atoms/SelectKB';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableMaster from '@/components/molecules/TableMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { TSelectOption } from '@/types';
import { selectLabelRender } from '@/utils/common/helper';
import { Endpoint } from '@/utils/endPoint';
import { EModalType, SubprocessMainSubOptions } from '@/utils/enum';

interface SubProcessNameMasterProps {
  dataSource: DataSubProcessNameMaster[];
  koteiIdSearch: (number | null)[];
  textSearch: string;
  mainSubSearch: (string | null)[];
  addNewRowTable: () => void;
  exportCSV: () => void;
  saveData: () => void;
  setKoteiIdSearch: React.Dispatch<React.SetStateAction<(number | null)[]>>;
  setTextSearch: React.Dispatch<React.SetStateAction<string>>;
  setMainSubSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  DeleteProduct: () => void;
  importCSV: React.Dispatch<React.SetStateAction<DataSubProcessNameMaster[]>>;
  selectedRowKeys: (string | number)[];
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  setDataProductNameMaster: React.Dispatch<React.SetStateAction<DataSubProcessNameMaster[]>>;
  productEdits: (string | number)[];
  setProductEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearch: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
  koteiIdOptions: Array<TSelectOption>;
}

const SubProcessNameMaster: React.FC<SubProcessNameMasterProps> = ({
  dataSource,
  selectedRowKeys,
  selectAll,
  productEdits,
  koteiIdSearch,
  textSearch,
  mainSubSearch,
  setSelectAll,
  addNewRowTable,
  importCSV,
  exportCSV,
  saveData,
  DeleteProduct,
  setSelectedRowKeys,
  setDataProductNameMaster,
  setProductEdits,
  setKoteiIdSearch,
  setTextSearch,
  setMainSubSearch,
  onScroll,
  handleSearch,
  hasEdited,
  message,
  status,
  form,
  koteiIdOptions,
}) => {
  const titlePage = '小工程名称マスタ';
  const router = useRouter();

  // const [koteiIdOptions, setKoteiIdOptions] = useState<Array<TSelectOption>>([]);

  // const getKoteiIdOptions = async () => {
  //   try {
  //     const response = await ApiClientSide.Get(Endpoint.ProcessNames);
  //     const koteiList: Array<{ koutei_id: number; koutei_name: string; koutei_code: string }> = response.data;
  //     const options = koteiList.map((e) => ({ value: e.koutei_id, label: `${e.koutei_code}: ${e.koutei_name}` }));
  //     setKoteiIdOptions(options);
  //   } catch (error) {
  //     setKoteiIdOptions([]);
  //   }
  // };

  // useEffect(() => {
  //   getKoteiIdOptions();
  // }, []);

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.syo_koutei_id));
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

    if (dataSource[key].syo_koutei_id) {
      const prdEdits = Array.from(new Set([...productEdits, dataSource[key].syo_koutei_id]));
      setProductEdits(prdEdits);
    }
  };

  const handleInputChange = (field: string, record: DataSubProcessNameMaster, value: string | number | null) => {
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
      sorter: (a: any, b: any) => a?.syo_koutei_id - b?.syo_koutei_id,
      render: (_: any, record: any) => (
        <Checkbox
          checked={selectedRowKeys.includes(record.syo_koutei_id)}
          onChange={() => handleCheckboxChange(record.syo_koutei_id)}
        />
      ),
    },

    // Column 工程*
    {
      title: (
        <div>
          工程<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-1',
      width: 240,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.koutei_id - b?.koutei_id,
      render: (_: any, record: any) => (
        <Form.Item
          name={`kotei_id_${record.syo_koutei_id}`}
          initialValue={record.koutei_id}
          className="!mb-0"
          rules={[{ required: record.koutei_id === null, message: '＊工程は必須です' }]}
        >
          <SelectKB
            style={{ width: '100%', height: 32 }}
            options={koteiIdOptions}
            placeholder="選択してください"
            labelRender={selectLabelRender}
            onChange={(e) => handleInputChange('koutei_id', record, e)}
          />
        </Form.Item>
      ),
    },

    // Column 小工程コード
    {
      title: '小工程コード',
      key: 'action1',
      className: '!p-1 min-w-[200px]',
      align: 'center' as const,
      width: '40%',
      sorter: (a: any, b: any) => a?.syo_koutei_code - b?.syo_koutei_code,
      render: (_: any, record: any) => (
        <Form.Item
          name={`syo_kotei_code_${record.syo_koutei_id}`}
          initialValue={record.syo_koutei_code}
          className="!mb-0"
          rules={[
            {
              pattern: /^[A-Za-z0-9]{1,20}$/,
              message: '＊小工程コードの入力は半角英数字の20文字以内となります',
            },
            {
              validator: async (_, value) => {
                if (!value || typeof record.syo_koutei_id === 'number') return Promise.resolve();

                const payload = {
                  code: [value],
                };
                const response = await ApiClientSide.Post(Endpoint.HasSyoKoteiCode, payload);

                if (!response?.data?.length) {
                  return Promise.resolve();
                }

                return Promise.reject(new Error('＊すでに使用されているコードです'));
              },
            },
          ]}
        >
          <Input
            placeholder="小工程コード"
            style={{ width: '100%' }}
            onChange={(e) => handleInputChange('syo_koutei_code', record, e.target.value)}
          />
        </Form.Item>
      ),
    },

    // Column 小工程名称*
    {
      title: (
        <div>
          小工程名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-1 min-w-[200px]',
      align: 'center' as const,
      width: '40%',
      sorter: (a: any, b: any) => a?.syo_koutei_name - b?.syo_koutei_name,
      render: (_: any, record: any) => (
        <Form.Item
          name={`syo_koutei_name_${record.syo_koutei_id}`}
          initialValue={record.syo_koutei_name}
          className="!mb-0"
          rules={[
            { required: record.syo_koutei_name === null, message: '＊小工程名称は必須です' },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();

                if (value?.length <= 128) {
                  return Promise.resolve();
                }

                return Promise.reject(new Error('＊小工程名称の入力は128文字以内となります'));
              },
            },
          ]}
          validateTrigger="onChange"
        >
          <Input
            placeholder="小工程名称"
            style={{ width: '100%' }}
            onChange={(e) => handleInputChange('syo_koutei_name', record, e.target.value)}
          />
        </Form.Item>
      ),
    },

    // Column 処理区分*
    {
      title: (
        <div>
          処理区分<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-1',
      width: 240,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.main_sub - b?.main_sub,
      render: (_: any, record: any) => (
        <Form.Item
          name={`main_sub_${record.syo_koutei_id}`}
          initialValue={record.main_sub}
          className="!mb-0"
          rules={[{ required: record.main_sub === null, message: '＊処理区分は必須です' }]}
        >
          <SelectKB
            style={{ width: '100%', height: 32 }}
            options={SubprocessMainSubOptions}
            placeholder="選択してください"
            onChange={(e) => handleInputChange('main_sub', record, e)}
          />
        </Form.Item>
      ),
    },
  ];

  const SearchItemComponent = () => {
    return (
      <>
        <SelectKB
          value={koteiIdSearch}
          mode="multiple"
          className="w-[150px]"
          options={koteiIdOptions}
          placeholder="工程"
          labelRender={selectLabelRender}
          onChange={(e) => setKoteiIdSearch(e)}
        />
        <Input
          value={textSearch}
          className="w-[150px]"
          placeholder="キーワード"
          onChange={(e) => setTextSearch(e.target.value)}
        />
        <SelectKB
          value={mainSubSearch}
          mode="multiple"
          className="w-[150px]"
          options={SubprocessMainSubOptions}
          placeholder="処理区分"
          onChange={(e) => setMainSubSearch(e)}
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

export default SubProcessNameMaster;
