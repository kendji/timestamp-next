'use client';

import { useEffect, useRef, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import MixedGroupMaster from '@/components/organisms/MixedGroupMaster';
import ApiClientSide from '@/libs/apiClientSide';
import { concatenateParams } from '@/utils/common';
import { Endpoint } from '@/utils/endPoint';
import { EStatusHandle } from '@/utils/enum';

export interface DataMixedGroupMaster {
  konsai_group_id: number | string;
  konsai_group_name: string;
  konsai_group_syosai: {
    konsai_set_id: number | string | undefined;
    seihin_id: string | undefined;
    koutei_id: string | undefined;
    syo_koutei_id: number | undefined;
    [key: string]: any;
  }[];
  [key: string]: any;
}

interface IMixedGroupMasterRef {
  fetchMixedGroupNameptions: () => void;
}

const Page = () => {
  const [form] = Form.useForm();
  const [konsaiGroupNameSearch, setKonsaiGroupNameSearch] = useState<(string | null)[]>([]);
  const [seihinNameSearch, setSeihinNameSearch] = useState<(string | null)[]>([]);
  const [koteiNameSearch, setKoteiNameSearch] = useState<(string | null)[]>([]);
  const [syoKoteiNameSearch, setSyoKoteiNameSearch] = useState<(string | null)[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
  const [selectAll, setSelectAll] = useState<boolean>(false);
  const [hasEdited, setHasEdited] = useState<boolean>(false);
  const [productEdits, setProductEdits] = useState<(number | string)[]>([]);
  const [dataCSV, setDataCSV] = useState<DataMixedGroupMaster[]>([]);
  const [message, setMessage] = useState<string>('');
  const [statusAPI, setStatusAPI] = useState<string>('');
  const [initDataProductNameMaster, setInitDataProductNameMaster] = useState<DataMixedGroupMaster[]>([]);
  const [dataProductNameMaster, setDataProductNameMaster] = useState<DataMixedGroupMaster[]>([]);
  const MixedGroupMasterRef = useRef<IMixedGroupMasterRef>(null);

  const fetchProductNameMaster = async (page: number) => {
    const url = Endpoint.MixedGroups;
    const query = concatenateParams({
      url: url,
      query: {
        konsai_group_name: konsaiGroupNameSearch,
        seihin_name: seihinNameSearch,
        koutei_name: koteiNameSearch,
        syo_koutei_name: syoKoteiNameSearch,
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
      const data = initData.data.data as DataMixedGroupMaster[];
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
      const data = response.data.data as DataMixedGroupMaster[];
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
  const countRowChild = useRef(0);
  const handleAddNewRowTable = () => {
    setDataProductNameMaster((prev) => [
      {
        konsai_group_id: `row-${countRow.current}`,
        konsai_group_name: '',
        konsai_group_syosai: [
          {
            konsai_set_id: `group-${countRowChild.current}`,
            seihin_id: undefined,
            koutei_id: undefined,
            syo_koutei_id: undefined,
          },
        ],
      },
      ...prev,
    ]);
    countRow.current += 1;
    countRowChild.current += 1;
  };

  const handleAddNewRowChild = (konsai_group_id: number | string) => {
    const newData = dataProductNameMaster.map((e) => {
      if (e.konsai_group_id === konsai_group_id)
        return {
          ...e,
          konsai_group_syosai: [
            {
              konsai_set_id: `group-${countRowChild.current}`,
              seihin_id: undefined,
              koutei_id: undefined,
              syo_koutei_id: undefined,
            },
            ...e.konsai_group_syosai,
          ],
        };

      return e;
    });
    setDataProductNameMaster(newData);
    countRowChild.current += 1;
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
        await ApiClientSide.Delete(Endpoint.MixedGroups, payload);
      }

      const data = dataProductNameMaster.filter((i) => !selectedRowKeys.includes(i.konsai_group_id));
      setDataProductNameMaster(data);
      setSelectedRowKeys([]);
      setMessage('削除しました');
      setStatusAPI(EStatusHandle.SUCCESS);
      // fetchInitData();
      await MixedGroupMasterRef.current?.fetchMixedGroupNameptions();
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
        .filter((item) => typeof item.konsai_group_id === 'number' && productEdits.includes(item.konsai_group_id))
        .map((i) => {
          return {
            konsai_group_id: i.konsai_group_id,
            konsai_group_name: i.konsai_group_name,
            konsai_group_syosai: i.konsai_group_syosai.map((e) => ({
              seihin_id: e.seihin_id,
              koutei_id: e.koutei_id,
              syo_koutei_id: e.syo_koutei_id,
            })),
          };
        });

      const newData = dataProductNameMaster
        .filter((item) => typeof item.konsai_group_id === 'number' && productEdits.includes(item.konsai_group_id))
        .map((i) => {
          return {
            konsai_group_id: i.konsai_group_id,
            konsai_group_name: i.konsai_group_name,
            konsai_group_syosai: i.konsai_group_syosai.map((e) => ({
              seihin_id: e.seihin_id,
              koutei_id: e.koutei_id,
              syo_koutei_id: e.syo_koutei_id,
            })),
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

      if (Array.isArray(item.konsai_group_syosai)) {
        item.konsai_group_syosai = item.konsai_group_syosai.map((syosaiItem) => {
          for (const key in syosaiItem) {
            if (syosaiItem[key] === undefined) {
              syosaiItem[key] = null;
            }
          }
          return syosaiItem;
        });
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
          .filter((i) => typeof i.konsai_group_id === 'string')
          .map((i) => {
            return {
              konsai_group_name: i.konsai_group_name,
              konsai_group_syosai: i.konsai_group_syosai.map((e) => ({
                seihin_id: e.seihin_id,
                koutei_id: e.koutei_id,
                syo_koutei_id: e.syo_koutei_id,
              })),
            };
          });
        //create
        if (newProduct[0]) {
          const payload = {
            mixedGroups: newProduct,
          };
          await ApiClientSide.Post(Endpoint.CreateMixedGroups, payload);
        }
        //edit
        if (productEdits[0]) {
          const editeds = dataProductNameMaster
            .filter((item) => typeof item.konsai_group_id === 'number' && productEdits.includes(item.konsai_group_id))
            .map((i) => {
              return {
                konsai_group_id: i.konsai_group_id,
                konsai_group_name: i.konsai_group_name,
                konsai_group_syosai: i.konsai_group_syosai.map((e) => ({
                  konsai_set_id: typeof e.konsai_set_id === 'number' ? e.konsai_set_id : undefined,
                  seihin_id: e.seihin_id,
                  koutei_id: e.koutei_id,
                  syo_koutei_id: e.syo_koutei_id,
                })),
              };
            });
          const hasEdited = compareProduct();
          if (hasEdited) {
            const payload = {
              mixedGroups: editeds,
            };
            await ApiClientSide.Put(Endpoint.MixedGroups, payload);
          }
        }
        setMessage('保存しました');
        setStatusAPI(EStatusHandle.SUCCESS);
        await Promise.allSettled([fetchInitData(), MixedGroupMasterRef.current?.fetchMixedGroupNameptions()]);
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
      <MixedGroupMaster
        ref={MixedGroupMasterRef}
        form={form}
        konsaiGroupNameSearch={konsaiGroupNameSearch}
        seihinNameSearch={seihinNameSearch}
        koteiNameSearch={koteiNameSearch}
        syoKoteiNameSearch={syoKoteiNameSearch}
        setKonsaiGroupNameSearch={setKonsaiGroupNameSearch}
        setSeihinNameSearch={setSeihinNameSearch}
        setKoteiNameSearch={setKoteiNameSearch}
        setSyoKoteiNameSearch={setSyoKoteiNameSearch}
        dataSource={dataProductNameMaster.map((item, index) => ({ ...item, key: index }))}
        addNewRowTable={handleAddNewRowTable}
        addNewRowChild={handleAddNewRowChild}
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
