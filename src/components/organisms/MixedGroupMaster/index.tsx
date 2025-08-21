'use client';
import React, { forwardRef, useImperativeHandle, useState } from 'react';

import { PlusSquareOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Checkbox, Form, Input } from 'antd';
import type { FormInstance, TableColumnsType } from 'antd';
import { CheckboxChangeEvent } from 'antd/es/checkbox';
import clsx from 'clsx';
import { useRouter } from 'next/navigation';

import { DataMixedGroupMaster } from '@/app/(group-layout)/mixed-group-master/page';
import SelectKB from '@/components/atoms/SelectKB';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableMaster from '@/components/molecules/TableMaster';
import ApiClientSide from '@/libs/apiClientSide';
import {
  SubprocessName,
  TMixedGroupName,
  TProcessName,
  TProductName,
} from '@/services/masterDataService';
import { selectLabelRender } from '@/utils/common/helper';
import { Endpoint } from '@/utils/endPoint';
import { EModalType } from '@/utils/enum';

interface MixedGroupMasterProps {
  dataSource: DataMixedGroupMaster[];
  konsaiGroupNameSearch: (string | null)[];
  seihinNameSearch: (string | null)[];
  koteiNameSearch: (string | null)[];
  syoKoteiNameSearch: (string | null)[];
  setKonsaiGroupNameSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  setSeihinNameSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  setKoteiNameSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  setSyoKoteiNameSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  addNewRowTable: () => void;
  addNewRowChild: (konsai_group_id: string | number) => void;
  exportCSV: () => void;
  saveData: () => void;
  DeleteProduct: () => void;
  importCSV: React.Dispatch<React.SetStateAction<DataMixedGroupMaster[]>>;
  selectedRowKeys: (string | number)[];
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  setDataProductNameMaster: React.Dispatch<React.SetStateAction<DataMixedGroupMaster[]>>;
  productEdits: (string | number)[];
  setProductEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearch: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
  // 追加: API関連のデータをPropsで受け取る
  konsaiGroupNameOptions: Array<TMixedGroupName>;
  seihinNameOptions: Array<TProductName>;
  koteiNameOptions: Array<TProcessName>;
  syoKoteiNameOptions: Array<SubprocessName>;
}

const MixedGroupMaster = forwardRef(function MixedGroupMaster(
  {
    dataSource,
    selectedRowKeys,
    selectAll,
    productEdits,
    konsaiGroupNameSearch,
    seihinNameSearch,
    koteiNameSearch,
    syoKoteiNameSearch,
    setKonsaiGroupNameSearch,
    setSeihinNameSearch,
    setKoteiNameSearch,
    setSyoKoteiNameSearch,
    setSelectAll,
    addNewRowTable,
    addNewRowChild,
    importCSV,
    exportCSV,
    saveData,
    DeleteProduct,
    setSelectedRowKeys,
    setDataProductNameMaster,
    setProductEdits,
    onScroll,
    handleSearch,
    hasEdited,
    message,
    status,
    form,
    // 追加: API関連のデータをPropsから受け取る
    konsaiGroupNameOptions = [],
    seihinNameOptions = [],
    koteiNameOptions = [],
    syoKoteiNameOptions = [],
  }: MixedGroupMasterProps,
  ref,
) {
  const router = useRouter();
  const titlePage = '混載グループマスタ';
  // MixedGroupMasterコンポーネントの先頭に追加
  console.log('MixedGroupMaster received dataSource:', dataSource);

  // API呼び出し部分は削除
  // useEffect(() => {...}) 削除

  // propsからデータを受け取るようにしたので、このメソッドは親コンポーネントでインターフェースのみ維持
  useImperativeHandle(ref, () => ({
    fetchMixedGroupNameptions: () => { },
  }));

  const handleSelectAllChange = (e: CheckboxChangeEvent) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.konsai_group_id));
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

  const handleChangeValueProduct = (field: string, key: number, value: any) => {
    const data = dataSource.map((item) => {
      if (item.key === key) {
        return { ...item, [field]: value };
      }
      return item;
    });

    setDataProductNameMaster(data);

    if (dataSource[key].konsai_group_id) {
      const prdEdits = Array.from(new Set([...productEdits, dataSource[key].konsai_group_id]));
      setProductEdits(prdEdits);
    }
  };

  const handleInputChange = (field: string, record: DataMixedGroupMaster, value: string | number | null) => {
    handleChangeValueProduct(field, Number(record.key), value);
  };

  const handleInputChildChange = (
    field: string,
    record: DataMixedGroupMaster,
    index: number,
    value: string | number | null,
  ) => {
    const newKonsaiGroupSyosai = record['konsai_group_syosai'].map((e, ind) => {
      if (index === ind) return { ...e, [field]: value };
      return e;
    });

    handleChangeValueProduct('konsai_group_syosai', Number(record.key), newKonsaiGroupSyosai);
  };

  // 残りのコードは同じままでOK

  const columns: TableColumnsType = [
    {
      title: (
        <div>
          <Checkbox
            indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < dataSource.length}
            checked={selectAll}
            onChange={(e) => handleSelectAllChange(e)}
          />

          {selectAll}
        </div>
      ),
      key: 'action1',
      className: '!p-1',
      width: 40,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.konsai_group_id - b?.konsai_group_id,
      render: (_: any, record: any) => (
        <Checkbox
          checked={selectedRowKeys.includes(record.konsai_group_id)}
          onChange={() => handleCheckboxChange(record.konsai_group_id)}
        />
      ),
    },

    //混載グループ名称*
    {
      title: (
        <div>
          混載グループ名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: '省略グループ名称',
      className: '!p-1 relative',
      align: 'center' as const,
      width: 240,
      sorter: (a: any, b: any) => a?.konsai_group_name - b?.konsai_group_name,
      render: (_: any, record: any) => (
        <Form.Item
          name={`konsai_group_name_${record.konsai_group_id}`}
          initialValue={record.konsai_group_name}
          className="!mb-0"
          rules={[
            { required: record.konsai_group_name === null, message: '＊混載グループ名称は必須です' },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();

                if (value?.length <= 128) {
                  return Promise.resolve();
                }

                return Promise.reject(new Error('＊混載グループ名称の入力は128文字以内となります'));
              },
            },
            {
              validator: async (_, value) => {
                if (!value || typeof record.konsai_group_id === 'number') return Promise.resolve();

                const payload = [value];

                const response = await ApiClientSide.Post(Endpoint.HasMixedGroupName, payload);

                if (!response?.data?.length) {
                  return Promise.resolve();
                }

                return Promise.reject(new Error('＊すでに使用されている混載グループ名称です'));
              },
            },
          ]}
          validateTrigger="onChange"
        >
          <Input
            placeholder="検索プルダウン"
            style={{ width: '100%' }}
            onChange={(e) => handleInputChange('konsai_group_name', record, e.target.value)}
          />
        </Form.Item>
      ),
    },

    // 製品カラム
    {
      title: (
        <div>
          製品<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'seihin',  // keyを統一した命名規則にする
      className: '!p-0 relative',
      align: 'center' as const,
      width: 160,
      render: (_: any, record: any) => {
        console.log('製品カラム: record.konsai_group_syosai=', record.konsai_group_syosai);
        console.log('製品カラム: seihinNameOptions=', seihinNameOptions);

        return (
          <div className="flex flex-col items-center justify-center">
            {(record.konsai_group_syosai || []).map((item: any, index: number) => (
              <div
                className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                  'border-none': index === (record.konsai_group_syosai || []).length - 1,
                })}
                key={item.konsai_set_id || `seihin-${index}`}
              >
                <Form.Item
                  name={`seihin_id_${record.konsai_group_id}_${index}`}  // name属性を簡略化
                  initialValue={item.seihin_id}
                  className="!mb-0"
                  rules={[{ required: true, message: '＊製品は必須です' }]}
                >
                  <SelectKB
                    style={{ width: '100%', height: 32 }}
                    options={(seihinNameOptions || []).map((e) => ({
                      label: `${e.seihin_code || ''}: ${e.seihin_name || ''}`,
                      value: String(e.seihin_id) // 数値から文字列に変換
                    }))}
                    placeholder="選択してください"
                    labelRender={selectLabelRender}
                    onChange={(e) => handleInputChildChange('seihin_id', record, index, e)}
                  />
                </Form.Item>
              </div>
            ))}
          </div>
        );
      }
    },

    // 工程カラム
    {
      title: (
        <div>
          工程<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'koutei',  // keyを統一した命名規則にする
      className: '!p-0 relative',
      align: 'center' as const,
      width: 160,
      render: (_: any, record: any) => {
        console.log('工程カラム: record.konsai_group_syosai=', record.konsai_group_syosai);
        console.log('工程カラム: koteiNameOptions=', koteiNameOptions);

        return (
          <div className="flex flex-col items-center justify-center">
            {(record.konsai_group_syosai || []).map((item: any, index: number) => (
              <div
                className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                  'border-none': index === (record.konsai_group_syosai || []).length - 1,
                })}
                key={item.konsai_set_id || `koutei-${index}`}
              >
                <Form.Item
                  name={`koutei_id_${record.konsai_group_id}_${index}`}  // name属性を簡略化
                  initialValue={item.koutei_id}
                  className="!mb-0"
                  rules={[{ required: true, message: '＊工程は必須です' }]}
                >
                  <SelectKB
                    style={{ width: '100%', height: 32 }}
                    options={(koteiNameOptions || []).map((e) => ({
                      label: `${e.koutei_code || ''}: ${e.koutei_name || ''}`,
                      value: String(e.koutei_id) // 数値から文字列に変換
                    }))}
                    placeholder="選択してください"
                    labelRender={selectLabelRender}
                    onChange={(e) => handleInputChildChange('koutei_id', record, index, e)}
                  />
                </Form.Item>
              </div>
            ))}
          </div>
        );
      }
    },

    //小工程*
    {
      title: (
        <div>
          小工程<span className="text-dark-red">＊</span>
        </div>
      ),
      key: '小工程',
      className: '!p-0 relative',
      align: 'center' as const,
      width: 160,
      sorter: (a: any, b: any) => a?.konsai_group_syosai - b?.konsai_group_syosai,
      render: (_: any, record: any) => (
        <div className="flex flex-col items-center justify-center">
          {record.konsai_group_syosai.map((item: any, index: number) => (
            <div
              className={clsx('w-full border-b flex flex-col justify-center !px-1 !py-1 gap-2 border-gray-table', {
                'border-none': index === record.konsai_group_syosai.length - 1,
              })}
              key={item.konsai_set_id}
            >
              <Form.Item
                name={`syo_koutei_id_${record.konsai_group_syosai}_${item.konsai_set_id}`}
                initialValue={item.syo_koutei_id}
                className="!mb-0"
                rules={[{ required: item.syo_koutei_id === null, message: '＊小工程は必須です' }]}
              >
                <SelectKB
                  style={{ width: '100%', height: 32 }}
                  options={(syoKoteiNameOptions || []).map((e) => ({
                    label: `${e.syo_koutei_code || ''}: ${e.syo_koutei_name || ''}`,
                    value: e.syo_koutei_id,  // 文字列であることを期待
                  }))}
                  placeholder="選択してください"
                  labelRender={selectLabelRender}
                  onChange={(e) => handleInputChildChange('syo_koutei_id', record, index, e)}
                />
              </Form.Item>
            </div>
          ))}
        </div>
      ),
    },

    {
      title: '',
      key: 'action',
      align: 'center' as const,
      width: 80,
      className: '!p-0',
      render: (_: any, record: any) => (
        <div className="flex flex-col items-center justify-center">
          {record.konsai_group_syosai.map((item: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !py-1 border-gray-table h-10', {
                'border-none': index === record.konsai_group_syosai.length - 1,
              })}
              key={item.konsai_set_id}
            >
              <Button onClick={() => addNewRowChild(record.konsai_group_id)}>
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
          value={konsaiGroupNameSearch}
          mode="multiple"
          className="w-[200px]"
          placeholder="検索プルダウン"
          options={konsaiGroupNameOptions.map((e) => ({
            label: e.konsai_group_name,
            value: e.konsai_group_name,
          }))}
          onChange={(e) => setKonsaiGroupNameSearch(e)}
        />
        <SelectKB
          value={seihinNameSearch}
          mode="multiple"
          className="w-[150px]"
          placeholder="製品"
          options={seihinNameOptions.map((e) => ({
            value: e.seihin_name,
            label: `${e.seihin_code}: ${e.seihin_name}`,
          }))}
          labelRender={selectLabelRender}
          onChange={(e) => setSeihinNameSearch(e)}
        />
        <SelectKB
          value={koteiNameSearch}
          mode="multiple"
          className="w-[150px]"
          placeholder="工程"
          options={koteiNameOptions.map((e) => ({ value: e.koutei_name, label: `${e.koutei_code}: ${e.koutei_name}` }))}
          allowClear
          labelRender={selectLabelRender}
          onChange={(e) => setKoteiNameSearch(e)}
        />
        <SelectKB
          value={syoKoteiNameSearch}
          mode="multiple"
          className="w-[150px]"
          placeholder="小工程"
          options={syoKoteiNameOptions.map((e) => ({
            value: e.syo_koutei_name,
            label: `${e.syo_koutei_code}: ${e.syo_koutei_name}`,
          }))}
          labelRender={selectLabelRender}
          onChange={(e) => setSyoKoteiNameSearch(e)}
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
});

export default MixedGroupMaster;