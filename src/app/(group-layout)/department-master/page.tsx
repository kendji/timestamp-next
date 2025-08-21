'use client';

import React, { useEffect, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import DepartmentMaster from '@/components/organisms/DepartmentMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { TApiResponse } from '@/types';
import { checkHasCodesDB, concatenateParams, typeNumber, typeString } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';

interface Bumon {
  han_name: string;
}

interface Store {
  store_name: string;
  han: Bumon[];
}

interface TApiResponseWithStores extends TApiResponse {
  data: Store[];
}

export interface Departments {
  [key: string]: Departments[] | string | number | (string | number)[] | null | undefined;
  han_code: string;
  han_name: string | null;
  han_color: number | undefined;
  han_id: number | string;
}

export interface DepartmentsFieldName extends Departments {
  fieldNameCode: (string | number)[];
}

export interface DataDepartmentMaster {
  [key: string]: Departments[] | string | number | null | undefined;
  store_code: string;
  store_name: string | null;
  store_id: string | number;
  han: Departments[];
}

type WithFieldNameCode<T> = T & { fieldNameCode: (string | number)[] };
type DataChangeHasCodeDB = WithFieldNameCode<DataDepartmentMaster>[];

const Page = () => {
  const [form] = Form.useForm<DataDepartmentMaster[]>();
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [selectStores, setSelectStores] = useState<(number | string)[]>([]);
  const [selectAllStores, setSelectAllStores] = useState<boolean>(false);
  const [selectDepartment, setSelectDepartment] = useState<(number | string)[]>([]);
  const [selectAllDepartment, setSelectAllDepartment] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [storeEdits, setStoreEdits] = useState<(string | number)[]>([]);
  const [dataCSV, setDataCSV] = useState<DataDepartmentMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataDepartmentMaster, setInitDataDepartmentMaster] = useState<DataDepartmentMaster[]>([]);
  const [dataDepartmentMaster, setDataDepartmentMaster] = useState<DataDepartmentMaster[]>([]);
  const [storeNames, setStoreNames] = useState<{ value: string; label: string }[]>([]);
  const [departmentNames, setDepartmentNames] = useState<{ value: string; label: string }[]>([]);
  const [tenpoNameSearch, setTenpoNameSearch] = useState<string[]>([]);
  const [hanNameSearch, setHanNameSearch] = useState<string[]>([]);

  const fetchDataDepartmentMaster = async (page: number) => {
    const url = Endpoint.Stores;
    const query = concatenateParams({
      url: url,
      query: {
        storeNames: tenpoNameSearch,
        departmentNames: hanNameSearch,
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
    const initData = await fetchDataDepartmentMaster(1);
    if (initData) {
      const data = initData.data.data as DataDepartmentMaster[];

      if (data) {
        setDataDepartmentMaster(data);
        setInitDataDepartmentMaster(data);
        setTotalPages(initData.data.totalPages);
        setPage(1);
      }
    }
  };

  const fetchInitDataNames = async () => {
    try {
      const response = await ApiClientSide.Get<TApiResponseWithStores>(Endpoint.Names);

      if (!response.data) return;

      const stores = response.data.map((i) => {
        return { value: i.store_name, label: i.store_name };
      });

      const departments = response.data.flatMap((item) =>
        item.han.map((b) => {
          return { value: b.han_name, label: b.han_name };
        }),
      );

      setStoreNames(stores);
      setDepartmentNames(departments);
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
    const response = await fetchDataDepartmentMaster(page + 1);
    if (response) {
      const data = response.data.data as DataDepartmentMaster[];
      setDataDepartmentMaster([...dataDepartmentMaster, ...data]);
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
  const setValueFormData = (data: DataDepartmentMaster[]) => {
    const formValue = Object.values(form.getFieldsValue());

    const matchData = data.map((dataGroup: DataDepartmentMaster) => {
      const matchingFormGroup = formValue.find(
        (formGroup: DataDepartmentMaster) => formGroup.store_id === dataGroup.store_id,
      );

      if (matchingFormGroup) {
        return {
          ...dataGroup,
          store_name: matchingFormGroup.store_name,
          store_code: matchingFormGroup.store_code,
          han: dataGroup.han.map((dataSyosai) => {
            const matchingFormSyosai = matchingFormGroup.han.find(
              (formSyosai) => formSyosai.han_id === dataSyosai.han_id,
            );

            if (matchingFormSyosai) {
              return {
                ...dataSyosai,
                han_code: matchingFormSyosai.han_code,
                han_name: matchingFormSyosai.han_name,
                han_color: matchingFormSyosai.han_color,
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

  const handleAddNewRowTable = () => {
    const data = [...dataDepartmentMaster];

    setCountRow((prev) => prev + 1);
    data.unshift({
      store_id: `tenpo-id-${countRow}`,
      store_code: '',
      store_name: '',
      han: [
        {
          han_code: '',
          han_name: '',
          han_color: undefined,
          han_id: `han-id-${countRow}`,
        },
      ],
    });

    setDataDepartmentMaster(data);
    setValueFormData(data);
  };

  /**
   * Add Department
   */
  const handleAddDepartment = (department: DataDepartmentMaster) => {
    setCountRow((prev) => prev + 1);
    const data = dataDepartmentMaster.map((i) => {
      if (i.store_id === department.store_id) {
        i.han.unshift({
          han_code: '',
          han_name: '',
          han_color: undefined,
          han_id: countRow + 1000,
        });
      }
      return i;
    });

    setDataDepartmentMaster(data);
    setValueFormData(data);
  };

  /**
   * Import Data CSV
   */
  useEffect(() => {
    const data = [...dataCSV, ...dataDepartmentMaster];
    setDataDepartmentMaster(data);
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
      const removeStoreDB = selectStores.filter((i) => typeNumber(i));
      const removeDepartmentDB = selectDepartment.filter((i) => typeNumber(i));

      if (removeStoreDB[0]) {
        const payload = {
          ids: removeStoreDB,
        };
        await ApiClientSide.Delete(Endpoint.Stores, payload);
      }

      if (removeDepartmentDB[0]) {
        const payload = {
          ids: removeDepartmentDB,
        };
        await ApiClientSide.Delete(Endpoint.Departments, payload);
      }

      const data = dataDepartmentMaster.filter((i) => {
        if (selectStores.includes(i.store_id)) {
          return false;
        }
        i.han = i.han.filter((b) => !selectDepartment.includes(b.han_id));
        return i.han.length > 0;
      });

      setDataDepartmentMaster(data);
      setValueFormData(data);
      setSelectStores([]);
      setSelectDepartment([]);
      setMessage('削除しました');
      setStatusAPI(EStatusHandle.SUCCESS);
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

  const compareDepartments = () => {
    if (!storeEdits[0]) return false;
    const getFilteredData = (data: DataDepartmentMaster[]) =>
      data
        .filter((item) => typeNumber(item.store_id) && storeEdits.includes(item.store_id))
        .map((i) => ({
          store_code: i.store_code,
          store_name: i.store_name,
          han: i.han.map(({ han_code, han_name, han_color }) => ({ han_code, han_name, han_color })),
        }));

    const formDataDepartment = Object.values(form.getFieldsValue());

    const currentData = getFilteredData(initDataDepartmentMaster);

    const newData = getFilteredData(formDataDepartment);

    return !_.isEqual(currentData, newData);
  };

  /**
   * Save Data
   */
  const handleSaveData = async () => {
    const formDataDepartment = Object.values(form.getFieldsValue());

    const dataHasEmpty = formDataDepartment.map((item) => {
      if (item.store_name === '') {
        item.store_name = null;
      }
      item.han.forEach((i) => {
        if (i.han_name === /* document why this block is empty */ '') {
          i.han_name = null;
        }
      });
      return item;
    });

    setDataDepartmentMaster(dataHasEmpty);

    const dataChanges = formDataDepartment
      .map((i, index) => {
        if (storeEdits.includes(i.store_id)) {
          return { ...i, fieldNameCode: [index, 'store_code'] };
        }
      })
      .filter((i) => i) as DataChangeHasCodeDB;

    const dataDepartmentChanges = dataChanges.flatMap((item, index) =>
      item.han.map((han, ind) => {
        return { ...han, fieldNameCode: [index, 'han', ind, 'han_code'] };
      }),
    ) as DepartmentsFieldName[];

    const fieldId = 'store_id';
    const fieldHanId = 'han_id';

    const isDuplicateTenpoCode = await checkHasCodesDB(dataChanges, Endpoint.HasTenpoCode, form, 'store_code', fieldId);
    const isDuplicateHanCode = await checkHasCodesDB(
      dataDepartmentChanges,
      Endpoint.HasHanCode,
      form,
      'han_code',
      fieldHanId,
    );

    await form.validateFields();
    if (!isDuplicateTenpoCode && !isDuplicateHanCode) {
      try {
        const newProduct = formDataDepartment
          .filter((i) => typeString(i.store_id))
          .map((i) => {
            return {
              store_code: i.store_code,
              store_name: i.store_name,
              han: i.han.map((e) => {
                return { han_code: e.han_code, han_name: e.han_name, han_color: e.han_color };
              }),
            };
          });
        //create
        if (newProduct[0]) {
          const payload = {
            stores: newProduct,
          };
          const response = await ApiClientSide.Post(Endpoint.CreateStores, payload);
          const updatedDataDepartmentMaster = formDataDepartment.map((item) => {
            const createdDepartment = response.data.find(
              (department: DataDepartmentMaster) => department.store_code === item.store_code,
            );
            if (createdDepartment) {
              const updatedBumon = item.han.map((bumonItem) => {
                const matchedBumon = createdDepartment.han.find(
                  (deptBumon: Departments) => deptBumon.han_code === bumonItem.han_code,
                );
                return matchedBumon ? { ...bumonItem, han_id: matchedBumon.han_id } : bumonItem;
              });
              return {
                ...item,
                store_id: createdDepartment.store_id,
                han: updatedBumon,
              };
            }
            return item;
          });
          setDataDepartmentMaster(updatedDataDepartmentMaster);
        }
        //edit
        if (storeEdits[0]) {
          const editeds = formDataDepartment
            .filter((item) => typeNumber(item.store_id) && storeEdits.includes(item.store_id))
            .map((i) => {
              return {
                store_id: i.store_id,
                store_code: i.store_code,
                store_name: i.store_name,
                han: i.han.map((e) => {
                  return {
                    han_id: isNaN(Number(e.han_id)) ? undefined : e.han_id,
                    han_code: e.han_code,
                    han_name: e.han_name,
                    han_color: e.han_color,
                  };
                }),
              };
            });
          const hasEdited = compareDepartments();
          if (hasEdited) {
            const payload = {
              stores: editeds,
            };
            await ApiClientSide.Put(Endpoint.Stores, payload);
          }
        }
        setStoreEdits([]);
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
    const hasEdited = compareDepartments();
    setHasEdited(hasEdited);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeEdits]);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage('');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <DepartmentMaster
      form={form}
      dataSource={dataDepartmentMaster.map((item) => ({ ...item, key: item.store_id }))}
      addNewRowTable={handleAddNewRowTable}
      importCSV={setDataCSV}
      exportCSV={handleExportCSV}
      setStoreEdits={setStoreEdits}
      handleSearch={handleSearch}
      DeleteProduct={DeleteProduct}
      saveData={handleSaveData}
      hasEdited={hasEdited}
      onScroll={setIsBottom}
      message={message}
      status={statusAPI}
      handleAddDepartment={handleAddDepartment}
      selectStores={selectStores}
      selectDepartment={selectDepartment}
      selectAllStores={selectAllStores}
      selectAllDepartment={selectAllDepartment}
      setSelectStores={setSelectStores}
      setSelectDepartment={setSelectDepartment}
      setSelectAllStores={setSelectAllStores}
      setSelectAllDepartment={setSelectAllDepartment}
      storeNames={storeNames}
      departmentNames={departmentNames}
      tenpoNameSearch={tenpoNameSearch}
      hanNameSearch={hanNameSearch}
      setTenpoNameSearch={setTenpoNameSearch}
      setHanNameSearch={setHanNameSearch}
    />
  );
};

export default Page;
