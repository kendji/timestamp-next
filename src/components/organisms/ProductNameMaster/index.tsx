'use client';
import React, { useCallback, useEffect, useState } from 'react';

import { SearchOutlined } from '@ant-design/icons';
import { Input, Button, Checkbox, Form } from 'antd';
import type { FormInstance, TableColumnsType } from 'antd';
import debounce from 'lodash/debounce';
import { useRouter } from 'next/navigation';

import { DataProductNameMaster } from '@/app/(group-layout)/product-name-master/page';
import SelectColor from '@/components/atoms/SelectColor';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableMaster from '@/components/molecules/TableMaster';
// import ApiClientSide from '@/libs/apiClientSide';
// import { Endpoint } from '@/utils/endPoint';
import { EModalType } from '@/utils/enum';
// import { set } from 'lodash';

interface ProductNameMasterProps {
  dataSource: DataProductNameMaster[];
  colorSource: { color_code: string; color_id: number }[];
  textSearch: string;
  colorSearch: (string | null)[];
  addNewRowTable: () => void;
  exportCSV: () => void;
  saveData: () => void;
  updateData: () => void;
  setTextSearch: React.Dispatch<React.SetStateAction<string>>;
  setColorSearch: React.Dispatch<React.SetStateAction<(string | null)[]>>;
  DeleteProduct: () => void;
  importCSV: React.Dispatch<React.SetStateAction<DataProductNameMaster[]>>;
  selectedRowKeys: (string | number)[];
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  setProductEdits: React.Dispatch<React.SetStateAction<(string | number)[]>>;
  handleSearchProduct?: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  hasEdited: boolean;
  message: string;
  status: string;
  form: FormInstance<any>;
}

const ProductNameMaster: React.FC<ProductNameMasterProps> = ({
  dataSource,
  colorSource,
  selectedRowKeys,
  selectAll,
  textSearch,
  colorSearch,
  setSelectAll,
  addNewRowTable,
  importCSV,
  exportCSV,
  saveData,
  updateData,
  DeleteProduct,
  setSelectedRowKeys,
  setProductEdits,
  setTextSearch,
  setColorSearch,
  onScroll,
  // handleSearchProduct,
  hasEdited,
  message,
  status,
  form,
}) => {
  const router = useRouter();
  const titlePage = '製品名称マスタ';

  const [colorOptions, setColorOptions] = useState<{ color_code: string; color_id: number }[]>([]);

  const [filteredData, setFilteredData] = useState<DataProductNameMaster[]>([]);

  useEffect(() => {
    // 初回表示時は全データ表示
    setFilteredData(dataSource);
  }, [dataSource]);

  const handleSearchProduct = () => {
    const keyword = textSearch.toLowerCase().trim();
    const selectedCodes = colorSearch.filter(c => c !== null); // color_codeが入ってる

    // color_code → color_id に変換
    const selectedColorIds = colorSource
      .filter(color => selectedCodes.includes(color.color_code))
      .map(color => color.color_id);

    console.log('keyword:', keyword);
    console.log('selectedColorIds:', selectedColorIds);

    const result = dataSource.filter(item => {
      if (item.seihin_code != null && item.seihin_name != null) {
        const codeMatch = item.seihin_code.toLowerCase().includes(keyword);
        const nameMatch = item.seihin_name.toLowerCase().includes(keyword);
        const colorMatch =
          selectedColorIds.length === 0 || selectedColorIds.includes(item.seihin_color || 0);

        return (codeMatch || nameMatch) && colorMatch;
      }
      return false;
    });

    console.log('result:', result);
    setFilteredData(result);
  };



  useEffect(() => {
    setColorOptions(colorSource);
  }, [colorSource]); // 依存配列に colorSource を指定

  const handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.seihin_id));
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
    debounce((record: DataProductNameMaster) => {
      setProductEdits((prev) => Array.from(new Set([...prev, record.seihin_id])));
    }, 300),
    [],
  );

  const handleInputChange = (params: { field: string; record: DataProductNameMaster; name: string[] }) => {
    handleChangeValueProduct(params.record);
    if (params.field === 'seihin_code') {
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
      key: 'seihin_id',
      width: 40,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.seihin_id - b?.seihin_id,
      render: (_: any, record: any) => (
        <Form.Item name={[record.key, 'seihin_id']} initialValue={record.seihin_id} className="!mb-0">
          <Checkbox
            checked={selectedRowKeys.includes(record.seihin_id)}
            onClick={() => {
              // フォームの全体データを取得
              const values = form.getFieldsValue();
              const rowData = values[record.key];

              // 表示しているフォーム項目のデータを alert
              console.log(`seihin_id: ${rowData?.seihin_id}\nseihin_code: ${rowData?.seihin_code}\nseihin_name: ${rowData?.seihin_name}\nseihin_color: ${rowData?.seihin_color}`);
            }}
            onChange={() => handleCheckboxChange(record.seihin_id)}
          />
        </Form.Item>
      ),

    },
    // Column 製品コード
    {
      title: <div>製品コード</div>,
      key: 'seihin_code',
      width: 360,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.seihin_code - b?.seihin_code,
      render: (_: any, record: any) => (
        <Form.Item name={[record.key, 'seihin_code']} initialValue={record.seihin_code} className="!mb-0">
          <Input
            placeholder="製品コード"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'seihin_code',
                record,
                name: [record.key, 'seihin_code'],
              })
            }
          />
        </Form.Item>
      ),
    },

    // Column 製品名称*
    {
      title: (
        <div>
          製品名称<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'seihin_name',
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.seihin_name - b?.seihin_name,
      render: (_: any, record: any) => (
        <Form.Item
          name={[record.key, 'seihin_name']}
          initialValue={record.seihin_name}
          className="!mb-0"
          rules={[{ required: true, message: '＊製品名称は必須です' }]}
        >
          <Input
            placeholder="製品名称"
            style={{ width: '100%' }}
            onChange={() =>
              handleInputChange({
                field: 'seihin_name',
                record,
                name: [record.key, 'seihin_name'],
              })
            }
          />
        </Form.Item>
      ),
    },

    // Column 製品の色
    {
      title: <div>製品の色</div>,
      key: 'seihin_color',
      width: 200,
      align: 'center' as const,
      sorter: (a: any, b: any) => a?.seihin_color - b?.seihin_color,
      render: (_: any, record: any) => (
        <Form.Item name={[record.key, 'seihin_color']} initialValue={record.seihin_color} className="!mb-0">
          <SelectColor
            colorOptions={colorOptions}
            style={{ width: '100%', height: 32 }}
            onChange={() =>
              handleInputChange({
                field: 'seihin_color',
                record,
                name: [record.key, 'seihin_color'],
              })
            }
            allowClear
            listHeight={170}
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

        <SelectColor
          mode="multiple"
          colorOptions={colorOptions}
          valueType="string"
          value={colorSearch}
          className="min-w-[150px] max-w-[500px] min-h-8"
          onChange={(e) => setColorSearch(e)}
          placeholder="製品の色"
          allowClear
        />
        <Button
          shape="circle"
          icon={<SearchOutlined />}
          onClick={handleSearchProduct} />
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
        saveData();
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
            dataSource: filteredData,
          }}
          saveData={saveData}
          updateData={updateData}
          SearchItemComponent={SearchItemComponent()}
          addNewRowTable={addNewRowTable}
          importCSV={importCSV}
          exportCSV={exportCSV}
          onDelete={DeleteProduct}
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

export default ProductNameMaster;
