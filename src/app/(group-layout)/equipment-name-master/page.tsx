'use client';

import { useEffect, useRef, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import EquipmentNameMaster from '@/components/organisms/EquipmentNameMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { concatenateParams } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';

export interface DataEquipmentNameMaster {
  souchi_id: number | string;
  souchi_code: string;
  souchi_name: string;
  daisu: number | null | undefined;
  status: string;
  [key: string]: string | number | null | undefined;
}

const Page = () => {
  const [form] = Form.useForm();
  const [textSearch, setTextSearch] = useState<string>('');
  const [statusSearch, setStatusSearch] = useState<(string | null)[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [productEdits, setProductEdits] = useState<(number | string)[]>([]);
  const [dataCSV, setDataCSV] = useState<DataEquipmentNameMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataProductNameMaster, setInitDataProductNameMaster] = useState<DataEquipmentNameMaster[]>([]);
  const [dataProductNameMaster, setDataProductNameMaster] = useState<DataEquipmentNameMaster[]>([]);

  const fetchProductNameMaster = async (page: number) => {
    const url = Endpoint.Equipment;
    const query = concatenateParams({
      url: url,
      query: {
        searchValue: textSearch || undefined,
        status: statusSearch,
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
      const data = initData.data.data as DataEquipmentNameMaster[];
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
      const data = response.data.data as DataEquipmentNameMaster[];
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
  const countRow = useRef(0);
  const handleAddNewRowTable = () => {
    setDataProductNameMaster((prev) => [
      {
        souchi_id: `row-${countRow.current}`,
        souchi_code: '',
        souchi_name: '',
        daisu: undefined,
        status: '',
      },
      ...prev,
    ]);
    countRow.current += 1;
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
        await ApiClientSide.Delete(Endpoint.Equipment, payload);
      }

      const data = dataProductNameMaster.filter((i) => !selectedRowKeys.includes(i.souchi_id));
      setDataProductNameMaster(data);
      setSelectedRowKeys([]);
      setMessage('削除しました');
      setStatusAPI(EStatusHandle.SUCCESS);
      // fetchInitData();
    } catch (error) {
      setMessage('削除失敗しました');
      setStatusAPI(EStatusHandle.ERROR);
    }
  };

  /**
   * handleSearch
   */
  const handleSearch = async () => {
    try {
      await fetchInitData();
    } catch (error) {
      console.log(error);
    }
  };

  const compareProduct = () => {
    if (productEdits[0]) {
      const currentData = initDataProductNameMaster
        .filter((item) => typeof item.souchi_id === 'number' && productEdits.includes(item.souchi_id))
        .map((i) => {
          return {
            souchi_id: i.souchi_id,
            souchi_code: i.souchi_code,
            souchi_name: i.souchi_name,
            daisu: i.daisu,
            status: i.status,
          };
        });

      const newData = dataProductNameMaster
        .filter((item) => typeof item.souchi_id === 'number' && productEdits.includes(item.souchi_id))
        .map((i) => {
          return {
            souchi_id: i.souchi_id,
            souchi_code: i.souchi_code,
            souchi_name: i.souchi_name,
            daisu: i.daisu,
            status: i.status,
          };
        });
      const hasEdited = !_.isEqual(currentData, newData);
      return hasEdited;
    }
    return false;
  };

  /**
   * Save Data
   */
  const handleSaveData = async () => {
    const dataHasEmpty = dataProductNameMaster.map((item) => {
      for (const key in item) {
        if (item[key] === '' || item[key] === undefined) {
          item[key] = null;
        }
      }
      return item;
    });

    setDataProductNameMaster(dataHasEmpty);

    try {
      try {
        await form.validateFields();
      } catch (error) {
        console.log();
      }

      const errors = form.getFieldsError();

      const notPassValidator = errors.some((i) => i.errors[0]);
      if (!notPassValidator) {
        const newProduct = dataProductNameMaster
          .filter((i) => typeof i.souchi_id === 'string')
          .map((i) => {
            return { souchi_code: i.souchi_code, souchi_name: i.souchi_name, daisu: i.daisu, status: i.status };
          });
        //create
        if (newProduct[0]) {
          const payload = {
            equipments: newProduct,
          };
          await ApiClientSide.Post(Endpoint.CreateEquipment, payload);
        }
        //edit
        if (productEdits[0]) {
          const editeds = dataProductNameMaster
            .filter((item) => typeof item.souchi_id === 'number' && productEdits.includes(item.souchi_id))
            .map((i) => {
              return {
                souchi_id: i.souchi_id,
                souchi_code: i.souchi_code,
                souchi_name: i.souchi_name,
                daisu: i.daisu,
                status: i.status,
              };
            });
          const hasEdited = compareProduct();
          if (hasEdited) {
            const payload = {
              equipments: editeds,
            };
            await ApiClientSide.Put(Endpoint.Equipment, payload);
          }
        }
        setMessage('保存しました');
        setStatusAPI(EStatusHandle.SUCCESS);
        await fetchInitData();
      }
    } catch (error) {
      setMessage('保存失敗しました');
      setStatusAPI(EStatusHandle.ERROR);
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
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <EquipmentNameMaster
      form={form}
      textSearch={textSearch}
      statusSearch={statusSearch}
      setTextSearch={setTextSearch}
      setStatusSearch={setStatusSearch}
      dataSource={dataProductNameMaster.map((item, index) => ({ ...item, key: index }))}
      addNewRowTable={handleAddNewRowTable}
      importCSV={setDataCSV}
      exportCSV={handleExportCSV}
      productEdits={productEdits}
      setProductEdits={setProductEdits}
      handleSearch={handleSearch}
      selectedRowKeys={selectedRowKeys}
      setSelectedRowKeys={setSelectedRowKeys}
      selectAll={selectAll}
      setSelectAll={setSelectAll}
      setDataProductNameMaster={setDataProductNameMaster}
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
