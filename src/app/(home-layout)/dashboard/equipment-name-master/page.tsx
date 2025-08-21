'use client';

import { useEffect, useRef, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import EquipmentNameMaster from '@/components/organisms/EquipmentNameMaster';
import { DataEquipmentNameMaster } from '@/app/(group-layout)/equipment-name-master/page';
import { useFetchMasterData } from '@/hooks/useFetchMasterData';

const generateMockDataEquipmentNameMasterData = (count: number = 10): DataEquipmentNameMaster[] => {
    return Array.from({ length: count }, (_, index) => ({
        souchi_id: index + 1,
        souchi_code: `CODE-${index + 1}`,
        souchi_name: `装置名称 ${index + 1}`,
        daisu: index + 1,
        status: '1',
        // 必要に応じて追加のプロパティを設定
        description: `詳細 ${index + 1}`
    }));
};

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

    // s_m_souchi_mst 4001
    // モックデータの状態
    const [dataProductNameMaster, setDataProductNameMaster] = useState<DataEquipmentNameMaster[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // APIから取得したデータ
    const dataSource = useFetchMasterData('s_m_souchi_mst', '4001');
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
                            souchi_id: item.souchi_id,
                            souchi_code: item.souchi_code,
                            souchi_name: item.souchi_name,
                            daisu: item.daisu,
                            status: item.status,
                        }));
                    console.log('変換後のAPIデータ:', transformedData);

                    if (transformedData.length > 0) {
                        setDataProductNameMaster(transformedData);
                        return; // APIデータがある場合は早期リターン
                    }
                }
            } catch (error) {
                console.error('データ変換エラー:', error);
            }
            // APIデータが無い、空、またはエラーの場合はモックデータを使用
            console.log('APIデータがないため、モックデータを使用します');
            const data = generateMockDataEquipmentNameMasterData(5);
            setDataProductNameMaster(data);
            setInitDataProductNameMaster(data);
        }
    }, [dataSource]);

    return (
        <EquipmentNameMaster
            form={form}
            textSearch={textSearch}
            statusSearch={statusSearch}
            setTextSearch={setTextSearch}
            setStatusSearch={setStatusSearch}
            dataSource={dataProductNameMaster.map((item, index) => ({ ...item, key: index }))}
            addNewRowTable={() => { }}
            importCSV={setDataCSV}
            exportCSV={() => { }}
            productEdits={productEdits}
            setProductEdits={setProductEdits}
            handleSearch={() => { }}
            selectedRowKeys={selectedRowKeys}
            setSelectedRowKeys={setSelectedRowKeys}
            selectAll={selectAll}
            setSelectAll={setSelectAll}
            setDataProductNameMaster={setDataProductNameMaster}
            DeleteProduct={() => { }}
            saveData={() => { }}
            hasEdited={hasEdited}
            onScroll={setIsBottom}
            message={message}
            status={statusAPI}
        />
    );
};

export default Page;
