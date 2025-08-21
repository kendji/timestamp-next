'use client';

import React, { useEffect, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import ProductNameMaster from '@/components/organisms/ProductNameMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { checkHasCodesDB, concatenateParams, sortOrder, typeNumber, typeString } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';

export interface DataProductNameMaster {
  seihin_id: number | string;
  seihin_code: string;
  seihin_name: string | null;
  seihin_color?: number | null;
  [key: string]: string | number | null | undefined;
}

type WithFieldNameCode<T> = T & { fieldNameCode: (string | number)[] };
type DataChangeHasCodeDB = WithFieldNameCode<DataProductNameMaster>[];

const Page = () => {
  const [form] = Form.useForm();
  const [textSearch, setTextSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [colorSearch, setColorSearch] = useState<(string | null)[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [productEdits, setProductEdits] = useState<(number | string)[]>([]);
  const [dataCSV, setDataCSV] = useState<DataProductNameMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataProductNameMaster, setInitDataProductNameMaster] = useState<DataProductNameMaster[]>([]);
  const [dataProductNameMaster, setDataProductNameMaster] = useState<DataProductNameMaster[]>([]);

  const fetchProductNameMaster = async (page: number) => {
    const url = Endpoint.Products;
    const query = concatenateParams({
      url: url,
      query: {
        searchValue: textSearch || undefined,
        color: colorSearch,
        page: page,
        pageSize: 20,
      },
    });

    try {
      const response = await ApiClientSide.Get(query);
      return response;
    } catch (error) {
      console.log(error);
    }
  };

  const fetchInitData = async () => {
    const initData = await fetchProductNameMaster(1);
    if (initData) {
      const data = initData.data.data as DataProductNameMaster[];

      const sortIndex = data.map((i) => i.seihin_id);

      setArrangedInOrder(sortIndex);

      if (data) {
        setDataProductNameMaster(data);
        setInitDataProductNameMaster(data);
        setTotalPages(initData.data.totalPages);
        setPage(1);
      }
    }
  };

  useEffect(() => {
    fetchInitData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadMoreData = async () => {
    const response = await fetchProductNameMaster(page + 1);
    if (response) {
      const data = response.data.data as DataProductNameMaster[];
      setDataProductNameMaster([...dataProductNameMaster, ...data]);
      setTotalPages(response.data.totalPages);
      setPage(page + 1);
    }
  };

  /**
   * Load more data
   */
  useEffect(() => {
    if (isBottom && page <= totalPages) {
      loadMoreData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBottom]);

  /**
   * Add new row to table
   */
  const [countRow, setCountRow] = useState<number>(0);
  const [arrangedInOrder, setArrangedInOrder] = useState<(string | number)[]>([]);
  const handleAddNewRowTable = () => {
    const data = [...dataProductNameMaster];

    setCountRow((prev) => prev + 1);
    data.unshift({
      seihin_id: `row-${countRow}`,
      seihin_code: '',
      seihin_name: null,
      seihin_color: null,
    });

    const sortIndex = data.map((i) => i.seihin_id);

    setArrangedInOrder(sortIndex);
    setDataProductNameMaster(data);
  };

  /**
   * Import Data CSV
   */
  useEffect(() => {
    const data = [...dataCSV, ...dataProductNameMaster];
    setDataProductNameMaster(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCSV]);

  /**
   * Export Data CSV
   */
  const handleExportCSV = () => {
    //call api export csv
  };

  /**
   *  Delete Product
   */
  const DeleteProduct = async () => {
    try {
      const removeItemsDB = selectedRowKeys.filter((i) => typeof i === 'number');

      if (removeItemsDB[0]) {
        const payload = {
          ids: removeItemsDB,
        };
        await ApiClientSide.Delete(Endpoint.Products, payload);
      }

      const data = dataProductNameMaster.filter((i) => !selectedRowKeys.includes(i.seihin_id));
      setDataProductNameMaster(data);
      setSelectedRowKeys([]);
      setMessage('削除しました');
      setStatusAPI(EStatusHandle.SUCCESS);
    } catch (error) {
      setMessage('削除失敗しました');
      setStatusAPI(EStatusHandle.ERROR);
    }
  };

  /**
   * handleSearchProduct
   */
  const handleSearchProduct = async () => {
    try {
      await fetchInitData();
    } catch (error) {
      console.log(error);
    }
  };

  const compareProduct = () => {
    if (!productEdits[0]) return false;

    const getData = (data: DataProductNameMaster[]) =>
      data
        .filter((item) => typeNumber(item.seihin_id) && productEdits.includes(item.seihin_id))
        .map(({ seihin_id, seihin_code, seihin_name, seihin_color }) => ({
          seihin_id,
          seihin_code,
          seihin_name,
          seihin_color,
        }));

    const data = form.getFieldsValue() as DataProductNameMaster[];
    const formDataDepartment = sortOrder(arrangedInOrder, Object.values(data), 'seihin_id') as DataProductNameMaster[];

    const currentData = getData(initDataProductNameMaster);
    const newData = getData(formDataDepartment);

    return !_.isEqual(currentData, newData);
  };

  /**
   * Save Data
   */
  const handleSaveData = async () => {
    const data = form.getFieldsValue() as DataProductNameMaster[];
    const formDataDepartment = sortOrder(arrangedInOrder, Object.values(data), 'seihin_id') as DataProductNameMaster[];
    const dataHasEmpty = formDataDepartment.map((item) => {
      for (const key in item) {
        if (item[key] === null) {
          item[key] = '';
        }
      }
      return item;
    });
    setDataProductNameMaster(dataHasEmpty);
    const dataChanges = formDataDepartment
      .filter((i) => productEdits.includes(i.seihin_id))
      .map((e) => {
        return { ...e, fieldNameCode: [e.seihin_id, 'seihin_code'] };
      }) as DataChangeHasCodeDB;
    const endpoint = Endpoint.HasSehinCode;
    const fieldPrefix = 'seihin_code';
    const fieldId = 'seihin_id';

    const isDuplicateCode = await checkHasCodesDB(dataChanges, endpoint, form, fieldPrefix, fieldId);

    await form.validateFields();
    if (!isDuplicateCode) {
      try {
        const newProduct = formDataDepartment
          .filter((i) => typeString(i.seihin_id))
          .map((i) => {
            return { seihin_code: i.seihin_code, seihin_name: i.seihin_name, seihin_color: i.seihin_color };
          });
        //create
        if (newProduct[0]) {
          const payload = {
            products: newProduct,
          };
          const response = await ApiClientSide.Post(Endpoint.CreateProduct, payload);
          const updatedDataProductNameMaster = formDataDepartment.map((item) => {
            const createdProduct = response.data.find(
              (department: DataProductNameMaster) => department.seihin_code === item.seihin_code,
            );
            if (createdProduct) {
              return {
                ...item,
                seihin_id: createdProduct.seihin_id,
              };
            }
            return item;
          });
          setDataProductNameMaster(updatedDataProductNameMaster);
        }
        //edit
        if (productEdits[0]) {
          const editeds = formDataDepartment
            .filter((item) => typeNumber(item.seihin_id) && productEdits.includes(item.seihin_id))
            .map((i) => {
              return {
                seihin_id: i.seihin_id,
                seihin_code: i.seihin_code,
                seihin_name: i.seihin_name,
                seihin_color: i.seihin_color,
              };
            });
          const hasEdited = compareProduct();
          if (hasEdited) {
            const payload = {
              products: editeds,
            };
            await ApiClientSide.Put(Endpoint.Products, payload);
          }
        }
        setMessage('保存しました');
        setStatusAPI(EStatusHandle.SUCCESS);
        setHasEdited(false);
        setProductEdits([]);
      } catch (error) {
        setMessage('保存失敗しました');
        setStatusAPI(EStatusHandle.ERROR);
      }
    }
  };

  useEffect(() => {
    const hasEdited = compareProduct();
    setHasEdited(hasEdited);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productEdits]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <ProductNameMaster
      form={form}
      textSearch={textSearch}
      colorSearch={colorSearch}
      setTextSearch={setTextSearch}
      setColorSearch={setColorSearch}
      dataSource={dataProductNameMaster.map((item) => ({ ...item, key: item.seihin_id }))}
      addNewRowTable={handleAddNewRowTable}
      importCSV={setDataCSV}
      exportCSV={handleExportCSV}
      setProductEdits={setProductEdits}
      handleSearchProduct={handleSearchProduct}
      selectedRowKeys={selectedRowKeys}
      setSelectedRowKeys={setSelectedRowKeys}
      selectAll={selectAll}
      setSelectAll={setSelectAll}
      DeleteProduct={DeleteProduct}
      saveData={handleSaveData}
      hasEdited={hasEdited}
      onScroll={setIsBottom}
      message={message}
      status={statusAPI}
    />
  );
};

export default Page;
