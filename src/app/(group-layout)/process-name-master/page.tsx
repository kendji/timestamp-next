'use client';

import { useEffect, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import ProcessNameMaster from '@/components/organisms/ProcessNameMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { TApiResponse } from '@/types';
import { checkHasCodesDB, concatenateParams, sortOrder, typeNumber, typeString } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';

interface Store {
  han_name: string;
  han_id: number;
  han_code: string;
}

interface TApiResponseWithStores extends TApiResponse {
  data: Store[];
}
export interface DataProcessNameMaster {
  han_id: number | null;
  koutei_id: string | number;
  koutei_code: string;
  koutei_name: string | null;
  [key: string]: string | number | null | undefined;
}

type WithFieldNameCode<T> = T & { fieldNameCode: (string | number)[] };
type DataChangeHasCodeDB = WithFieldNameCode<DataProcessNameMaster>[];

const Page = () => {
  const [form] = Form.useForm();
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [koteiName, setKoteiName] = useState<string>('');
  const [hanNameSearch, setHanNameSearch] = useState<(string | null)[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [processEdits, setProcessEdits] = useState<(number | string)[]>([]);
  const [dataCSV] = useState<DataProcessNameMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataProcessNameMaster, setInitDataProcessNameMaster] = useState<DataProcessNameMaster[]>([]);
  const [dataProcessNameMaster, setDataProcessNameMaster] = useState<DataProcessNameMaster[]>([]);
  const [departmentNames, setDepartmentNames] = useState<{ value: number; label: string }[]>([]);

  const fetchProcessNameMaster = async (page: number) => {
    const url = Endpoint.Process;
    const query = concatenateParams({
      url: url,
      query: {
        searchValue: koteiName || undefined,
        han_ids: hanNameSearch,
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
    const initData = await fetchProcessNameMaster(1);
    if (initData) {
      const data = initData.data.data as DataProcessNameMaster[];
      const sortIndex = data.map((i) => i.koutei_id);

      setArrangedInOrder(sortIndex);
      if (data) {
        setDataProcessNameMaster(data);
        setInitDataProcessNameMaster(data);
        setTotalPages(initData.data.totalPages);
        setPage(1);
      }
    }
  };

  const fetchInitDataNames = async () => {
    try {
      const response = await ApiClientSide.Get<TApiResponseWithStores>(Endpoint.GetHanNames);

      if (!response.data) return;

      const hanNames = response.data.map((i) => {
        return { value: i.han_id, label: `${i.han_code}: ${i.han_name}` };
      });

      setDepartmentNames(hanNames);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchInitData();
    fetchInitDataNames();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadMoreData = async () => {
    const response = await fetchProcessNameMaster(page + 1);
    if (response) {
      const data = response.data.data as DataProcessNameMaster[];
      setDataProcessNameMaster([...dataProcessNameMaster, ...data]);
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
    const data = [...dataProcessNameMaster];

    setCountRow((prev) => prev + 1);
    data.unshift({
      koutei_id: `row-${countRow}`,
      han_id: null,
      koutei_code: '',
      koutei_name: null,
    });

    const sortIndex = data.map((i) => i.koutei_id);

    setArrangedInOrder(sortIndex);
    setDataProcessNameMaster(data);
  };

  /**
   * Import Data CSV
   */
  useEffect(() => {
    const data = [...dataCSV, ...dataProcessNameMaster];
    setDataProcessNameMaster(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCSV]);

  /**
   * Export Data CSV
   */
  const handleExportCSV = () => {
    //call api export csv
  };

  /**
   *  Delete process
   */
  const DeleteProcess = async () => {
    try {
      const removeItemsDB = selectedRowKeys.filter((i) => typeNumber(i));

      if (removeItemsDB[0]) {
        const payload = {
          ids: removeItemsDB,
        };
        await ApiClientSide.Delete(Endpoint.Process, payload);
      }

      const data = dataProcessNameMaster.filter((i) => !selectedRowKeys.includes(i.koutei_id));
      setDataProcessNameMaster(data);
      setSelectedRowKeys([]);
      setMessage('削除しました');
      setStatusAPI(EStatusHandle.SUCCESS);

      if (dataProcessNameMaster.length <= 15) {
        loadMoreData();
      }
    } catch (error) {
      setMessage('削除失敗しました');
      setStatusAPI(EStatusHandle.ERROR);
    }
  };

  /**
   * handleSearchProcess
   */
  const handleSearchProcess = async () => {
    try {
      await fetchInitData();
    } catch (error) {
      console.log(error);
    }
  };

  const compareProcess = () => {
    if (!processEdits[0]) return false;

    const getData = (data: DataProcessNameMaster[]) =>
      data
        .filter((item) => typeNumber(item.koutei_id) && processEdits.includes(item.koutei_id))
        .map(({ koutei_id, koutei_code, koutei_name, han_id }) => ({ koutei_id, koutei_code, koutei_name, han_id }));

    const data = form.getFieldsValue() as DataProcessNameMaster[];
    const formDataDepartment = sortOrder(arrangedInOrder, Object.values(data), 'koutei_id') as DataProcessNameMaster[];

    const currentData = getData(initDataProcessNameMaster);
    const newData = getData(formDataDepartment);

    return !_.isEqual(currentData, newData);
  };

  /**
   * Save Data
   */
  const handleSaveData = async () => {
    const data = form.getFieldsValue() as DataProcessNameMaster[];

    const formDataDepartment = sortOrder(arrangedInOrder, Object.values(data), 'koutei_id') as DataProcessNameMaster[];

    const dataHasEmpty = formDataDepartment.map((item) => {
      for (const key in item) {
        if (item[key] === null) {
          item[key] = '';
        }
      }
      return item;
    });

    setDataProcessNameMaster(dataHasEmpty);

    const dataChanges = formDataDepartment
      .filter((i) => processEdits.includes(i.koutei_id))
      .map((e) => {
        return { ...e, fieldNameCode: [e.koutei_id, 'koutei_code'] };
      }) as DataChangeHasCodeDB;

    const endpoint = Endpoint.HasProcessCode;
    const fieldPrefix = 'koutei_code';
    const fieldId = 'koutei_id';
    const isDuplicateCode = await checkHasCodesDB(dataChanges, endpoint, form, fieldPrefix, fieldId);

    await form.validateFields();

    if (!isDuplicateCode) {
      try {
        const newProcess = formDataDepartment
          .filter((i) => typeString(i.koutei_id))
          .map((i) => {
            return {
              han_id: i.han_id,
              koutei_code: i.koutei_code,
              koutei_name: i.koutei_name,
            };
          });

        //create
        if (newProcess[0]) {
          const payload = {
            process: newProcess,
          };
          const res = await ApiClientSide.Post(Endpoint.CreateProcess, payload);

          const updatedDataProcessNameMaster = formDataDepartment.map((item) => {
            const createdProcess = res.data.find(
              (process: DataProcessNameMaster) => process.koutei_code === item.koutei_code,
            );

            if (createdProcess) {
              return {
                ...item,
                koutei_id: createdProcess.koutei_id,
              };
            }

            return item;
          });

          setDataProcessNameMaster(updatedDataProcessNameMaster);
        }

        //edit
        if (processEdits[0]) {
          const editeds = formDataDepartment
            .filter((item) => typeNumber(item.koutei_id) && processEdits.includes(item.koutei_id))
            .map((i) => {
              return {
                koutei_id: i.koutei_id,
                han_id: i.han_id,
                koutei_code: i.koutei_code,
                koutei_name: i.koutei_name,
              };
            });

          const hasEdited = compareProcess();
          if (hasEdited) {
            const payload = {
              process: editeds,
            };
            await ApiClientSide.Put(Endpoint.Process, payload);
          }
        }
        setMessage('保存しました');
        setStatusAPI(EStatusHandle.SUCCESS);
        setHasEdited(false);
        setProcessEdits([]);
      } catch (error) {
        setMessage('保存失敗しました');
        setStatusAPI(EStatusHandle.ERROR);
      }
    }
  };

  useEffect(() => {
    const hasEdited = compareProcess();
    setHasEdited(hasEdited);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processEdits]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage('');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <ProcessNameMaster
      form={form}
      koteiName={koteiName}
      setKoteiName={setKoteiName}
      hanNameSearch={hanNameSearch}
      setHanNameSearch={setHanNameSearch}
      dataSource={dataProcessNameMaster.map((item) => ({ ...item, key: item.koutei_id }))}
      addNewRowTable={handleAddNewRowTable}
      // importCSV}
      exportCSV={handleExportCSV}
      setProcessEdits={setProcessEdits}
      handleSearchProcess={handleSearchProcess}
      selectedRowKeys={selectedRowKeys}
      setSelectedRowKeys={setSelectedRowKeys}
      selectAll={selectAll}
      setSelectAll={setSelectAll}
      DeleteProcess={DeleteProcess}
      saveData={handleSaveData}
      hasEdited={hasEdited}
      onScroll={setIsBottom}
      message={message}
      status={statusAPI}
      departmentNames={departmentNames}
    />
  );
};

export default Page;
