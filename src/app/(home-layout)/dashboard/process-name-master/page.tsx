'use client';

import { useEffect, useState } from 'react';
import { Form } from 'antd';

import ProcessNameMaster from '@/components/organisms/ProcessNameMaster';
import { DataProcessNameMaster } from '@/app/(group-layout)/process-name-master/page';
import { useFetchMasterData } from '@/hooks/useFetchMasterData';

interface Store {
    han_name: string;
    han_id: number;
    han_code: string;
}

// // モックデータの生成関数
// const generateMockStoreData = (count: number = 10): Store[] => {
//     return Array.from({ length: count }, (_, index) => ({
//         han_id: index + 1,
//         han_code: `CODE-${index + 1}`,
//         han_name: `部門名称 ${index + 1}`,
//     }));
// }
// //s_m_han_mst id: 1

// const generateMockProcessNameMasterData = (count: number = 10): DataProcessNameMaster[] => {
//     return Array.from({ length: count }, (_, index) => ({
//         han_id: index + 1,
//         koutei_id: `CODE-${index + 1}`,
//         koutei_code: `CODE-${index + 1}`,
//         koutei_name: `工程名称 ${index + 1}`,
//         // 必要に応じて追加のプロパティを設定
//         description: `詳細 ${index + 1}`
//     }));
// }
// //s_m_koutei_mst id: 101 => han_id:1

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
    const [departmentNames, setDepartmentNames] = useState<{ value: number; label: string }[]>([]);
    const [dataProcessNameMaster, setDataProcessNameMaster] = useState<DataProcessNameMaster[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // APIからデータを取得
    const storeData = useFetchMasterData('s_m_han_mst', '1');
    const processData = useFetchMasterData('s_m_koutei_mst', '101');

    useEffect(() => {
        if (storeData && processData) {
            setIsLoading(false);

            try {
                // APIデータを適切な配列形式に変換
                const storeArray = Array.isArray(storeData) ? storeData : [storeData];
                const processArray = Array.isArray(processData) ? processData : [processData];

                // nullやundefinedをフィルタリング
                const filteredStoreArray = storeArray.filter(item => item != null);
                const filteredProcessArray = processArray.filter(item => item != null);

                console.log('Store data:', filteredStoreArray);
                console.log('Process data:', filteredProcessArray);

                // Store型に変換
                const stores: Store[] = filteredStoreArray.map(store => ({
                    han_id: store.han_id || 0,
                    han_code: store.han_code || '',
                    han_name: store.han_name || '',
                }));

                // 部門名の選択肢を生成
                const hanNames = stores.map((store) => ({
                    value: store.han_id,
                    label: `${store.han_code}: ${store.han_name}`
                }));

                setDepartmentNames(hanNames);

                // DataProcessNameMaster型に変換
                const processDataMapped: DataProcessNameMaster[] = filteredProcessArray.map(process => {
                    // 対応する部門を見つける
                    const matchingStore = stores.find(store =>
                        store.han_id === (typeof process.han_id === 'string' ?
                            parseInt(process.han_id, 10) : process.han_id)
                    );

                    return {
                        han_id: process.han_id || null,
                        koutei_id: process.koutei_id || '',
                        koutei_code: process.koutei_code || '',
                        koutei_name: process.koutei_name || null,
                        han_name: matchingStore ? matchingStore.han_name : null,
                    };
                });

                console.log('Processed data:', processDataMapped);

                if (processDataMapped.length > 0) {
                    setDataProcessNameMaster(processDataMapped);
                    setInitDataProcessNameMaster(processDataMapped);
                } else {
                    // APIデータが無い場合はモックデータを使用
                    console.log('APIデータが空のため、モックデータを使用します');
                    fallbackToMockData();
                }
            } catch (error) {
                console.error('データ変換エラー:', error);
                fallbackToMockData();
            }
        }
    }, [storeData, processData]);

    // モックデータにフォールバックする関数
    const fallbackToMockData = () => {
        // モックデータから部門名の選択肢を生成
        const mockStoreData = generateMockStoreData(5);

        const hanNames = mockStoreData.map((store) => ({
            value: store.han_id,
            label: `${store.han_code}: ${store.han_name}`
        }));

        setDepartmentNames(hanNames);

        // プロセスデータも同時に生成して設定
        const mockProcessData = generateMockProcessNameMasterData(5);

        // プロセスデータに部門名を追加
        const updatedProcessData = mockProcessData.map(process => {
            const matchingStore = mockStoreData.find(store => store.han_id === process.han_id);

            return {
                ...process,
                han_name: matchingStore ? matchingStore.han_name : null
            };
        });

        setDataProcessNameMaster(updatedProcessData);
        setInitDataProcessNameMaster(updatedProcessData);
    };

    // モックデータの生成関数
    const generateMockStoreData = (count: number = 10): Store[] => {
        return Array.from({ length: count }, (_, index) => ({
            han_id: index + 1,
            han_code: `CODE-${index + 1}`,
            han_name: `部門名称 ${index + 1}`,
        }));
    }

    const generateMockProcessNameMasterData = (count: number = 10): DataProcessNameMaster[] => {
        return Array.from({ length: count }, (_, index) => ({
            han_id: index + 1,
            koutei_id: `CODE-${index + 1}`,
            koutei_code: `CODE-${index + 1}`,
            koutei_name: `工程名称 ${index + 1}`,
            // 必要に応じて追加のプロパティを設定
            description: `詳細 ${index + 1}`
        }));
    }

    if (isLoading) {
        return <div>データ読み込み中...</div>;
    }

    return (
        <ProcessNameMaster
            form={form}
            koteiName={koteiName}
            setKoteiName={setKoteiName}
            hanNameSearch={hanNameSearch}
            setHanNameSearch={setHanNameSearch}
            dataSource={dataProcessNameMaster.map((item) => ({ ...item, key: item.koutei_id }))}
            addNewRowTable={() => { }}
            exportCSV={() => { }}
            setProcessEdits={setProcessEdits}
            handleSearchProcess={() => { }}
            selectedRowKeys={selectedRowKeys}
            setSelectedRowKeys={setSelectedRowKeys}
            selectAll={selectAll}
            setSelectAll={setSelectAll}
            DeleteProcess={() => { }}
            saveData={() => { }}
            hasEdited={hasEdited}
            onScroll={setIsBottom}
            message={message}
            status={statusAPI}
            departmentNames={departmentNames}
        />
    );
};

export default Page;