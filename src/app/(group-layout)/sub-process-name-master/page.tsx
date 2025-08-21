'use client';

import { useEffect, useRef, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import SubProcessNameMaster from '@/components/organisms/SubProcessNameMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { concatenateParams } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';

export interface DataSubProcessNameMaster {
  syo_koutei_id: string | number;
  koutei_id: number | null | undefined;
  syo_koutei_code: string;
  syo_koutei_name: string;
  main_sub: string | undefined;
  [key: string]: string | number | null | undefined;
}

const Page = () => {
  const [form] = Form.useForm();
  const [koteiIdSearch, setKoteiIdSearch] = useState<(number | null)[]>([]);
  const [textSearch, setTextSearch] = useState<string>('');
  const [mainSubSearch, setMainSubSearch] = useState<(string | null)[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [productEdits, setProductEdits] = useState<(number | string)[]>([]);
  const [dataCSV, setDataCSV] = useState<DataSubProcessNameMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataProductNameMaster, setInitDataProductNameMaster] = useState<DataSubProcessNameMaster[]>([]);
  const [dataProductNameMaster, setDataProductNameMaster] = useState<DataSubProcessNameMaster[]>([]);

  const fetchProductNameMaster = async (page: number) => {
    const url = Endpoint.Subprocess;
    const query = concatenateParams({
      url: url,
      query: {
        searchValue: textSearch || undefined,
        koutei_id: koteiIdSearch,
        main_sub: mainSubSearch,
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
      const data = initData.data.data as DataSubProcessNameMaster[];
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
      const data = response.data.data as DataSubProcessNameMaster[];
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
        syo_koutei_id: `row-${countRow.current}`,
        koutei_id: undefined,
        syo_koutei_code: '',
        syo_koutei_name: '',
        main_sub: undefined,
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
        await ApiClientSide.Delete(Endpoint.Subprocess, payload);
      }

      const data = dataProductNameMaster.filter((i) => !selectedRowKeys.includes(i.syo_koutei_id));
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
        .filter((item) => typeof item.syo_koutei_id === 'number' && productEdits.includes(item.syo_koutei_id))
        .map((i) => {
          return {
            syo_koutei_id: i.syo_koutei_id,
            koutei_id: i.koutei_id,
            syo_koutei_code: i.syo_koutei_code,
            syo_koutei_name: i.syo_koutei_name,
            main_sub: i.main_sub,
          };
        });

      const newData = dataProductNameMaster
        .filter((item) => typeof item.syo_koutei_id === 'number' && productEdits.includes(item.syo_koutei_id))
        .map((i) => {
          return {
            syo_koutei_id: i.syo_koutei_id,
            koutei_id: i.koutei_id,
            syo_koutei_code: i.syo_koutei_code,
            syo_koutei_name: i.syo_koutei_name,
            main_sub: i.main_sub,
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
          .filter((i) => typeof i.syo_koutei_id === 'string')
          .map((i) => {
            return {
              koutei_id: i.koutei_id,
              syo_koutei_code: i.syo_koutei_code,
              syo_koutei_name: i.syo_koutei_name,
              main_sub: i.main_sub,
            };
          });
        //create
        if (newProduct[0]) {
          const payload = {
            subprocess: newProduct,
          };
          await ApiClientSide.Post(Endpoint.CreateSubprocess, payload);
        }
        //edit
        if (productEdits[0]) {
          const editeds = dataProductNameMaster
            .filter((item) => typeof item.syo_koutei_id === 'number' && productEdits.includes(item.syo_koutei_id))
            .map((i) => {
              return {
                syo_koutei_id: i.syo_koutei_id,
                koutei_id: i.koutei_id,
                syo_koutei_code: i.syo_koutei_code,
                syo_koutei_name: i.syo_koutei_name,
                main_sub: i.main_sub,
              };
            });
          const hasEdited = compareProduct();
          if (hasEdited) {
            const payload = {
              subprocess: editeds,
            };
            await ApiClientSide.Put(Endpoint.Subprocess, payload);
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
    <div>
      <SubProcessNameMaster
        form={form}
        koteiIdSearch={koteiIdSearch}
        textSearch={textSearch}
        mainSubSearch={mainSubSearch}
        setKoteiIdSearch={setKoteiIdSearch}
        setTextSearch={setTextSearch}
        setMainSubSearch={setMainSubSearch}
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
    </div>
  );
};

export default Page;
