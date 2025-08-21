'use client';
import TaskGroupMaster from '@/components/organisms/TaskGroupMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { TApiResponse } from '@/types';
import { checkHasCodesDB, concatenateParams, typeNumber, typeString } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';
import { Form } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';

export interface DataTaskGroupMaster {
  befaft_group_id: string | number;
  befaft_group_name: string | null;
  befaft_group_syosai: TaskGroups[];
  [key: string]: TaskGroups[] | string | number | (string | number)[] | null | undefined;
}

export interface TaskGroups {
  befaft_group_syosai_id: string | number;
  syo_kotei_id: number | null;
  seihin_code: string | null;
  kotei_code: string | null;
  syo_kotei_code: string | null;
}

interface Options {
  befaft_group_name: string;
  seihin_code: string;
  kotei_code: string;
  syo_kotei_id: string;
  syo_kotei_code: string;
  seihin_name: string;
  kotei_name: string;
  syo_kotei_name: string;
}

interface TApiResponseWithStores extends TApiResponse {
  data: Options[];
}

type WithFieldNameCode<T> = T & { fieldNameCode: (string | number)[] };
type DataChangeHasCodeDB = WithFieldNameCode<DataTaskGroupMaster>[];

export interface FormSearchTaskGroup {
  befaft_group_name: string[];
  seihin_name: string[];
  kotei_name: string[];
  syo_kotei_name: string[];
}

const Page = () => {
  const [form] = Form.useForm<DataTaskGroupMaster[]>();
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [taskGroupEdits, setTaskGroupEdits] = useState<(number | string)[]>([]);
  const [dataCSV, setDataCSV] = useState<DataTaskGroupMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataTaskGroupMaster, setInitDataTaskGroupMaster] = useState<DataTaskGroupMaster[]>([]);
  const [dataTaskGroupMaster, setDataTaskGroupMaster] = useState<DataTaskGroupMaster[]>([]);
  const [productNames, setProductNames] = useState<{ value: string; label: string; name: string }[]>([]);
  const [groupNames, setGroupNames] = useState<{ value: string; label: string; key: string }[]>([]);
  const [processNames, setProcessNames] = useState<{ value: string; label: string; name: string }[]>([]);
  const [subProcessNames, setSubProcessNames] = useState<{ value: string; label: string; name: string }[]>([]);
  const [formSearch, setFormSearch] = useState<FormSearchTaskGroup>({
    befaft_group_name: [],
    seihin_name: [],
    kotei_name: [],
    syo_kotei_name: [],
  });

  const fetchTaskNameMaster = async (page: number) => {
    const url = Endpoint.TaskGroup;
    const query = concatenateParams({
      url: url,
      query: {
        befaft_group_name: formSearch.befaft_group_name[0] ? formSearch.befaft_group_name : undefined,
        seihin_name: formSearch.seihin_name[0] ? formSearch.seihin_name : undefined,
        kotei_name: formSearch.kotei_name[0] ? formSearch.kotei_name : undefined,
        syo_kotei_name: formSearch.syo_kotei_name[0] ? formSearch.syo_kotei_name : undefined,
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
      const data = initData.data.data as DataTaskGroupMaster[];

      if (data) {
        setDataTaskGroupMaster(data);
        setInitDataTaskGroupMaster(data);
        setTotalPages(initData.data.totalPages);
        setPage(1);
      }
    }
  };

  const fetchGroupsName = async () => {
    try {
      const response = await ApiClientSide.Get<TApiResponseWithStores>(Endpoint.GroupsName);
      const options = response.data.map((i) => {
        return { value: i.befaft_group_name, label: i.befaft_group_name, key: i.befaft_group_name };
      });

      setGroupNames(options);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProcessName = async () => {
    try {
      const response = await ApiClientSide.Get<TApiResponseWithStores>(Endpoint.ProcessName);
      const options = response.data.map((i) => {
        return { value: i.kotei_code, label: i.kotei_code, name: i.kotei_name };
      });

      setProcessNames(options);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProductsName = async () => {
    try {
      const response = await ApiClientSide.Get<TApiResponseWithStores>(Endpoint.ProductsName);

      const options = response.data.map((i) => {
        return { value: i.seihin_code, label: i.seihin_code, name: i.seihin_name };
      });

      setProductNames(options);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSubProcessName = async () => {
    try {
      const response = await ApiClientSide.Get<TApiResponseWithStores>(Endpoint.SubProcessName);
      const options = response.data.map((i) => {
        return { value: i.syo_kotei_id, label: i.syo_kotei_code, name: i.syo_kotei_name };
      });

      setSubProcessNames(options);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAllData = async () => {
    await Promise.all([
      fetchInitData(),
      fetchGroupsName(),
      fetchSubProcessName(),
      fetchProductsName(),
      fetchProcessName(),
    ]);
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const loadMoreData = async () => {
    const response = await fetchTaskNameMaster(page + 1);
    if (response) {
      const data = response.data.data as DataTaskGroupMaster[];
      setDataTaskGroupMaster([...dataTaskGroupMaster, ...data]);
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
  }, [isBottom]);

  /**
   * Add new row to table
   */
  const [countRow, setCountRow] = useState<number>(0);

  const handleAddNewRowTable = () => {
    const data = [...dataTaskGroupMaster];

    setCountRow((prev) => prev + 1);
    data.unshift({
      befaft_group_id: `befaft_group_id-${countRow}`,
      befaft_group_name: null,
      befaft_group_syosai: [
        {
          befaft_group_syosai_id: `befaft_group_syosai_id-${countRow}`,
          syo_kotei_id: null,
          seihin_code: null,
          kotei_code: null,
          syo_kotei_code: '',
        },
      ],
    });

    setDataTaskGroupMaster(data);
    setValueFormData(data);
  };

  /**
   * Add Groups
   */
  const handleAddGroups = (department: DataTaskGroupMaster) => {
    setCountRow((prev) => prev + 1);

    const data = dataTaskGroupMaster.map((i) => {
      if (i.befaft_group_id === department.befaft_group_id) {
        i.befaft_group_syosai.unshift({
          befaft_group_syosai_id: `befaft_group_syosai_id-${countRow}`,
          syo_kotei_id: null,
          seihin_code: null,
          kotei_code: null,
          syo_kotei_code: '',
        });
      }
      return i;
    });

    setDataTaskGroupMaster(data);

    setValueFormData(data);
  };

  /**
   * Import Data CSV
   */
  useEffect(() => {
    const data = [...dataCSV, ...dataTaskGroupMaster];
    setDataTaskGroupMaster(data);
  }, [dataCSV]);

  /**
   * Export Data CSV
   */
  const handleExportCSV = () => {
    //call api export csv
  };

  const setValueFormData = (data: DataTaskGroupMaster[]) => {
    const formValue = Object.values(form.getFieldsValue());

    const matchData = data.map((dataGroup: DataTaskGroupMaster) => {
      const matchingFormGroup = formValue.find(
        (formGroup: DataTaskGroupMaster) => formGroup.befaft_group_id === dataGroup.befaft_group_id,
      );

      if (matchingFormGroup) {
        return {
          ...dataGroup,
          befaft_group_name: matchingFormGroup.befaft_group_name,
          befaft_group_syosai: dataGroup.befaft_group_syosai.map((dataSyosai) => {
            const matchingFormSyosai = matchingFormGroup.befaft_group_syosai.find(
              (formSyosai) => formSyosai.befaft_group_syosai_id === dataSyosai.befaft_group_syosai_id,
            );

            if (matchingFormSyosai) {
              return {
                ...dataSyosai,
                seihin_code: matchingFormSyosai.seihin_code,
                kotei_code: matchingFormSyosai.kotei_code,
                syo_kotei_id: matchingFormSyosai.syo_kotei_id,
              };
            }
            return dataSyosai;
          }),
        };
      }
      return dataGroup;
    });

    form.setFieldsValue(matchData);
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
        await ApiClientSide.Delete(Endpoint.TaskGroup, payload);
      }

      const data = dataTaskGroupMaster.filter((i) => !selectedRowKeys.includes(i.befaft_group_id));
      setDataTaskGroupMaster(data);
      setValueFormData(data);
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
  const handleSearchTaskGroups = async () => {
    try {
      await fetchInitData();
    } catch (error) {
      console.log(error);
    }
  };

  const compareTaskGroups = () => {
    if (!taskGroupEdits[0]) return false;
    const getFilteredData = (data: DataTaskGroupMaster[]) =>
      data
        .filter((item) => typeNumber(item.befaft_group_id) && taskGroupEdits.includes(item.befaft_group_id))
        .map((i) => ({
          befaft_group_name: i.befaft_group_name,
          befaft_group_syosai: i.befaft_group_syosai.map(({ seihin_code, kotei_code, syo_kotei_code }) => ({
            seihin_code,
            kotei_code,
            syo_kotei_code,
          })),
        }));

    const formDataDepartment = Object.values(form.getFieldsValue());
    const currentData = getFilteredData(initDataTaskGroupMaster);
    const newData = getFilteredData(formDataDepartment);
    return !_.isEqual(currentData, newData);
  };

  /**
   * Save Data
   */
  const handleSaveData = async () => {
    const formDataDepartment = Object.values(form.getFieldsValue());

    const dataHasEmpty = formDataDepartment.map((item) => {
      for (let key in item) {
        if (item[key] === null || item[key] === undefined) {
          item[key] = '';
        }
      }
      return item;
    });

    setDataTaskGroupMaster(dataHasEmpty);

    const dataChanges = formDataDepartment
      .map((i, index) => {
        if (taskGroupEdits.includes(i.befaft_group_id)) {
          return { ...i, fieldNameCode: [index, 'befaft_group_name'] };
        }
      })
      .filter((i) => i) as DataChangeHasCodeDB;

    const endpoint = Endpoint.HasTaskGroupsName;
    const fieldPrefix = 'befaft_group_name';
    const fieldId = 'befaft_group_id';
    const isDuplicateCode = await checkHasCodesDB(dataChanges, endpoint, form, fieldPrefix, fieldId);

    await form.validateFields();

    if (!isDuplicateCode) {
      try {
        const newProduct = formDataDepartment
          .filter((i) => typeString(i.befaft_group_id))
          .map((i) => {
            return {
              befaft_group_name: i.befaft_group_name,
              befaft_group_syosai: i.befaft_group_syosai.map((e) => {
                return {
                  kotei_code: e.kotei_code,
                  seihin_code: e.seihin_code,
                  syo_kotei_id: e.syo_kotei_id,
                };
              }),
            };
          });
        //create
        if (newProduct[0]) {
          const payload = {
            befafts: newProduct,
          };
          const response = await ApiClientSide.Post(Endpoint.CreateTaskGroup, payload);
          const updatedDataDepartmentMaster = formDataDepartment.map((item) => {
            const createdDepartment = response.data.find(
              (department: DataTaskGroupMaster) => department.befaft_group_name === item.befaft_group_name,
            );

            if (createdDepartment) {
              const updatedSyosai = item.befaft_group_syosai.map((syosaiItem) => {
                const matchedSyosai = createdDepartment.befaft_group_syosai.find(
                  (deptSyosai: TaskGroups) =>
                    deptSyosai.seihin_code === syosaiItem.seihin_code &&
                    deptSyosai.kotei_code === syosaiItem.kotei_code,
                );

                return matchedSyosai
                  ? { ...syosaiItem, befaft_group_syosai_id: matchedSyosai.befaft_group_syosai_id }
                  : syosaiItem;
              });
              return {
                ...item,
                befaft_group_id: createdDepartment.befaft_group_id,
                befaft_group_syosai: updatedSyosai,
              };
            }
            return item;
          });

          setDataTaskGroupMaster(updatedDataDepartmentMaster);
        }

        //edit
        if (taskGroupEdits[0]) {
          const editeds = formDataDepartment
            .filter((item) => typeNumber(item.befaft_group_id) && taskGroupEdits.includes(item.befaft_group_id))
            .map((i) => {
              return {
                befaft_group_id: i.befaft_group_id,
                befaft_group_name: i.befaft_group_name,
                befaft_group_syosai: i.befaft_group_syosai.map((e) => {
                  return {
                    befaft_group_syosai_id: isNaN(Number(e.befaft_group_syosai_id))
                      ? undefined
                      : e.befaft_group_syosai_id,
                    syo_kotei_id: e.syo_kotei_id,
                    seihin_code: e.seihin_code,
                    kotei_code: e.kotei_code,
                  };
                }),
              };
            });

          const hasEdited = compareTaskGroups();
          if (hasEdited) {
            const payload = {
              befafts: editeds,
            };

            await ApiClientSide.Put(Endpoint.TaskGroup, payload);
          }
        }

        setTaskGroupEdits([]);
        setHasEdited(false);
        setMessage('保存しました');
        setStatusAPI(EStatusHandle.SUCCESS);
      } catch (error) {
        setMessage('保存失敗しました');
        setStatusAPI(EStatusHandle.ERROR);
      }
    }
  };

  useEffect(() => {
    const hasEdited = compareTaskGroups();
    setHasEdited(hasEdited);
  }, [taskGroupEdits]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage('');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <TaskGroupMaster
      form={form}
      dataSource={dataTaskGroupMaster.map((item) => ({ ...item, key: item.befaft_group_id }))}
      addNewRowTable={handleAddNewRowTable}
      importCSV={setDataCSV}
      exportCSV={handleExportCSV}
      setTaskGroupEdits={setTaskGroupEdits}
      handleSearchTaskGroups={handleSearchTaskGroups}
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
      productNames={productNames}
      processNames={processNames}
      subProcessNames={subProcessNames}
      groupNames={groupNames}
      handleAddGroups={handleAddGroups}
      formSearch={formSearch}
      setFormSearch={setFormSearch}
    />
  );
};

export default Page;
