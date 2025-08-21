'use client';

import { useEffect, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import SubProcessNameMaster from '@/components/organisms/SubProcessNameMaster';
import { DataSubProcessNameMaster } from '@/app/(group-layout)/sub-process-name-master/page';
import { TSelectOption } from '@/types';

function generateMockSubProcessNameMasterData(count: number = 10): DataSubProcessNameMaster[] {
    return Array.from({ length: count }, (_, index) => ({
        syo_koutei_id: index + 1,
        koutei_id: index + 1,
        syo_koutei_code: `CODE-${index + 1}`,
        syo_koutei_name: `工程名称 ${index + 1}`,
        main_sub: `メインサブ ${index + 1}`,
    }));
}

// 工程IDのモックデータ生成関数
function generateMockKoteiIdOptions(count: number = 10): TSelectOption[] {
    return Array.from({ length: count }, (_, index) => ({
        value: index + 1,
        label: `CODE-${index + 1}: 工程 ${index + 1}`
    }));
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
    const [koteiIdOptions, setKoteiIdOptions] = useState<Array<TSelectOption>>([]);

    const [dataProductNameMaster, setDataProductNameMaster] = useState<DataSubProcessNameMaster[]>([]);

    // 元々SubProcessNameMasterにあったgetKoteiIdOptionsを移動
    const getKoteiIdOptions = async () => {
        try {
            // 実際のAPI呼び出しの場合
            // const response = await ApiClientSide.Get(Endpoint.ProcessNames);
            // const koteiList: Array<{ koutei_id: number; koutei_name: string; koutei_code: string }> = response.data;
            // const options = koteiList.map((e) => ({ value: e.koutei_id, label: `${e.koutei_code}: ${e.koutei_name}` }));

            // モックデータを使用
            const options = generateMockKoteiIdOptions(5);
            setKoteiIdOptions(options);
        } catch (error) {
            setKoteiIdOptions([]);
        }
    };

    useEffect(() => {
        // 小工程データのモックデータをセット
        const mockData = generateMockSubProcessNameMasterData(5);
        setDataProductNameMaster(mockData);
        setInitDataProductNameMaster(mockData);

        // 工程IDのモックデータをセット（コンポーネントから移動したgetKoteiIdOptionsを呼び出す）
        getKoteiIdOptions();
    }, []);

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
                // コンポーネントのpropsにkoteiIdOptionsを追加
                koteiIdOptions={koteiIdOptions}
            />
        </div>
    );
};

export default Page;