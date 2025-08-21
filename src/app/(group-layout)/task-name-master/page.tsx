'use client';
import { useEffect, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import TaskNameMaster from '@/components/organisms/TaskNameMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { checkHasCodesDB, concatenateParams, sortOrder, typeNumber, typeString } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';

export interface DataTaskNameMaster {
  sagyo_id: number | string;
  sagyo_code: string;
  sagyo_name: string | null;
  [key: string]: string | number | null | undefined;
}

type WithFieldNameCode<T> = T & { fieldNameCode: (string | number)[] };
type DataChangeHasCodeDB = WithFieldNameCode<DataTaskNameMaster>[];

const Page = () => {
  const [form] = Form.useForm();
  const [textSearch, setTextSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [taskNameEdits, setTaskNameEdits] = useState<(number | string)[]>([]);
  const [dataCSV, setDataCSV] = useState<DataTaskNameMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataTaskNameMaster, setInitDataTaskNameMaster] = useState<DataTaskNameMaster[]>([]);
  const [dataTaskNameMaster, setDataTaskNameMaster] = useState<DataTaskNameMaster[]>([]);

  const fetchTaskNameMaster = async (page: number) => {
    const url = Endpoint.Tasks;
    const query = concatenateParams({
      url: url,
      query: {
        searchValue: textSearch || undefined,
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
    const initData = await fetchTaskNameMaster(1);
    if (initData) {
      const data = initData.data.data as DataTaskNameMaster[];
      if (data) {
        setDataTaskNameMaster(data);
        setInitDataTaskNameMaster(data);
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
    const response = await fetchTaskNameMaster(page + 1);
    if (response) {
      const data = response.data.data as DataTaskNameMaster[];
      setDataTaskNameMaster([...dataTaskNameMaster, ...data]);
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
    const data = [...dataTaskNameMaster];

    setCountRow((prev) => prev + 1);
    data.unshift({
      sagyo_id: `row-${countRow}`,
      sagyo_code: '',
      sagyo_name: null,
    });

    const sortIndex = data.map((i) => i.sagyo_id);

    setArrangedInOrder(sortIndex);
    setDataTaskNameMaster(data);
  };

  /**
   * Import Data CSV
   */
  useEffect(() => {
    const data = [...dataCSV, ...dataTaskNameMaster];
    setDataTaskNameMaster(data);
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
        await ApiClientSide.Delete(Endpoint.Tasks, payload);
      }

      const data = dataTaskNameMaster.filter((i) => !selectedRowKeys.includes(i.sagyo_id));
      setDataTaskNameMaster(data);
      setSelectedRowKeys([]);
      setMessage('削除しました');
      setStatusAPI(EStatusHandle.SUCCESS);
    } catch (error) {
      setMessage('削除失敗しました');
      setStatusAPI(EStatusHandle.ERROR);
    }
  };

  /**
   * search Task Name
   */
  const handleSearchTaskName = async () => {
    try {
      await fetchInitData();
    } catch (error) {
      console.log(error);
    }
  };

  const compareProduct = () => {
    if (!taskNameEdits[0]) return false;

    const getData = (data: DataTaskNameMaster[]) =>
      data
        .filter((item) => typeNumber(item.sagyo_id) && taskNameEdits.includes(item.sagyo_id))
        .map(({ sagyo_id, sagyo_code, sagyo_name }) => ({ sagyo_id, sagyo_code, sagyo_name }));

    const data = form.getFieldsValue() as DataTaskNameMaster[];
    const formDataDepartment = sortOrder(arrangedInOrder, Object.values(data), 'sagyo_id') as DataTaskNameMaster[];

    const currentData = getData(initDataTaskNameMaster);
    const newData = getData(formDataDepartment);

    return !_.isEqual(currentData, newData);
  };

  /**
   * Save Data
   */
  const handleSaveData = async () => {
    const data = form.getFieldsValue() as DataTaskNameMaster[];
    const formDataDepartment = sortOrder(arrangedInOrder, Object.values(data), 'sagyo_id') as DataTaskNameMaster[];

    const dataHasEmpty = formDataDepartment.map((item) => {
      for (const key in item) {
        if (item[key] === null) {
          item[key] = '';
        }
      }
      return item;
    });

    setDataTaskNameMaster(dataHasEmpty);

    const dataChanges = formDataDepartment
      .filter((i) => taskNameEdits.includes(i.sagyo_id))
      .map((e) => {
        return { ...e, fieldNameCode: [e.sagyo_id, 'sagyo_code'] };
      }) as DataChangeHasCodeDB;

    const endpoint = Endpoint.HasTaskCode;
    const fieldPrefix = 'sagyo_code';
    const fieldId = 'sagyo_id';
    const isDuplicateCode = await checkHasCodesDB(dataChanges, endpoint, form, fieldPrefix, fieldId);

    await form.validateFields();

    if (!isDuplicateCode) {
      try {
        const newProduct = formDataDepartment
          .filter((i) => typeString(i.sagyo_id))
          .map((i) => {
            return { sagyo_code: i.sagyo_code, sagyo_name: i.sagyo_name };
          });
        //create
        if (newProduct[0]) {
          const payload = {
            tasks: newProduct,
          };
          const response = await ApiClientSide.Post(Endpoint.CreateTask, payload);

          const updatedDataTaskNameMaster = formDataDepartment.map((item) => {
            const createdTask = response.data.find(
              (department: DataTaskNameMaster) => department.sagyo_code === item.sagyo_code,
            );

            if (createdTask) {
              return {
                ...item,
                sagyo_id: createdTask.sagyo_id,
              };
            }

            return item;
          });

          setDataTaskNameMaster(updatedDataTaskNameMaster);
        }
        //edit
        if (taskNameEdits[0]) {
          const editeds = formDataDepartment
            .filter((item) => typeNumber(item.sagyo_id) && taskNameEdits.includes(item.sagyo_id))
            .map((i) => {
              return {
                sagyo_id: i.sagyo_id,
                sagyo_code: i.sagyo_code,
                sagyo_name: i.sagyo_name,
              };
            });
          const hasEdited = compareProduct();
          if (hasEdited) {
            const payload = {
              tasks: editeds,
            };
            await ApiClientSide.Put(Endpoint.Tasks, payload);
          }
        }
        setMessage('保存しました');
        setStatusAPI(EStatusHandle.SUCCESS);
        setHasEdited(false);
        setTaskNameEdits([]);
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
  }, [taskNameEdits]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage('');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <TaskNameMaster
      form={form}
      textSearch={textSearch}
      setTextSearch={setTextSearch}
      dataSource={dataTaskNameMaster.map((item) => ({ ...item, key: item.sagyo_id }))}
      addNewRowTable={handleAddNewRowTable}
      importCSV={setDataCSV}
      exportCSV={handleExportCSV}
      setTaskNameEdits={setTaskNameEdits}
      handleSearchTaskName={handleSearchTaskName}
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
