'use client';

import { DataTaskNameMaster } from '@/app/(group-layout)/task-name-master/page';
import TaskNameMaster from '@/components/organisms/TaskNameMaster';
import { EStatusHandle } from '@/utils/enum';
import { useState, useEffect, useCallback } from 'react';
import { Form } from 'antd';
import { useFetchMasterData } from '@/hooks/useFetchMasterData';

// モックデータの生成関数
const generateMockTaskNameMasterData = (count: number = 10): DataTaskNameMaster[] => {
    return Array.from({ length: count }, (_, index) => ({
        sagyo_id: index + 1,
        sagyo_code: `CODE-${index + 1}`,
        sagyo_name: `作業名称 ${index + 1}`,
        description: `詳細 ${index + 1}`
    }));
};

const Page = () => {
    const [form] = Form.useForm();
    const [hasEdited, setHasEdited] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const [statusAPI, setStatusAPI] = useState<string>('');
    const [textSearch, setTextSearch] = useState<string>('');

    // 選択状態の管理
    const [selectStores, setSelectStores] = useState<(number | string)[]>([]);
    const [selectDepartment, setSelectDepartment] = useState<(number | string)[]>([]);
    const [selectAllStores, setSelectAllStores] = useState<boolean>(false);
    const [selectAllDepartment, setSelectAllDepartment] = useState<boolean>(false);
    const [storeEdits, setStoreEdits] = useState<(string | number)[]>([]);

    const [page, setPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [isBottom, setIsBottom] = useState<boolean>(false);
    const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
    const [selectAll, setSelectAll] = useState<boolean>(false);
    const [taskNameEdits, setTaskNameEdits] = useState<(number | string)[]>([]);
    const [dataCSV, setDataCSV] = useState<DataTaskNameMaster[]>([]);

    // データ状態
    const [dataTaskNameMaster, setDataTaskNameMaster] = useState<DataTaskNameMaster[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // APIから取得したデータ
    const dataSource = useFetchMasterData('s_m_sagyo_mst', '2001');

    // APIデータの変換処理
    useEffect(() => {
        console.log('dataSource 変更:', dataSource);

        // dataSourceが存在する場合のみ処理
        if (dataSource) {
            setIsLoading(false);

            try {
                const dataArray = Array.isArray(dataSource) ? dataSource : [dataSource];

                if (dataArray.length > 0 && dataArray[0] !== null) {
                    // nullチェックを行いながらデータ変換
                    const transformedData = dataArray
                        .filter(item => item != null)
                        .map((item) => ({
                            sagyo_id: item?.sagyo_id || '',
                            sagyo_code: item?.sagyo_code || '',
                            sagyo_name: item?.sagyo_name || '',
                            description: item?.description || '',
                        }));

                    console.log('変換後のAPIデータ:', transformedData);

                    if (transformedData.length > 0) {
                        setDataTaskNameMaster(transformedData);
                        return; // APIデータがある場合は早期リターン
                    }
                }
            } catch (error) {
                console.error('データ変換エラー:', error);
            }

            // APIデータが無い、空、またはエラーの場合はモックデータを使用
            console.log('APIデータがないため、モックデータを使用します');
            const mockData = generateMockTaskNameMasterData(5);
            setDataTaskNameMaster(mockData);
        }
    }, [dataSource]);

    // モック削除関数
    const handleDeleteProduct = useCallback(() => {
        // 選択されたキーに基づいてデータをフィルタリング
        const updatedData = dataTaskNameMaster.filter(
            (item) => !selectedRowKeys.includes(item.sagyo_id)
        );

        setDataTaskNameMaster(updatedData);
        setSelectedRowKeys([]);
        setMessage('削除しました');
        setStatusAPI(EStatusHandle.SUCCESS);
    }, [selectedRowKeys, dataTaskNameMaster]);

    // モック保存関数
    const handleSaveData = () => {
        console.log('データ保存', { storeEdits });
        setMessage('保存しました');
        setStatusAPI(EStatusHandle.SUCCESS);
        setStoreEdits([]);

        // 2秒後にメッセージをクリア
        setTimeout(() => {
            setMessage('');
        }, 2000);
    };

    // CSVエクスポートのモック
    const handleExportCSV = () => {
        console.log('CSVエクスポート', dataTaskNameMaster);
        setMessage('CSVをエクスポートしました');
        setStatusAPI(EStatusHandle.SUCCESS);
    };

    // ローディング中はローディング表示を返す
    if (isLoading) {
        return <div>データ読み込み中...</div>;
    }

    return (
        <TaskNameMaster
            form={form}
            textSearch={textSearch}
            setTextSearch={setTextSearch}
            dataSource={dataTaskNameMaster.map((item) => ({ ...item, key: item.sagyo_id }))}
            addNewRowTable={() => console.log('検索')}
            importCSV={setDataCSV}
            exportCSV={handleExportCSV}
            setTaskNameEdits={setTaskNameEdits}
            handleSearchTaskName={() => console.log('検索')}
            selectedRowKeys={selectedRowKeys}
            setSelectedRowKeys={setSelectedRowKeys}
            selectAll={selectAll}
            setSelectAll={setSelectAll}
            DeleteProduct={handleDeleteProduct}
            saveData={handleSaveData}
            hasEdited={hasEdited}
            onScroll={setIsBottom}
            message={message}
            status={statusAPI}
        />
    );
};

export default Page;