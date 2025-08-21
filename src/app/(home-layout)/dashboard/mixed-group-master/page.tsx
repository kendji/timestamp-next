'use client';

import { useEffect, useRef, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import MixedGroupMaster from '@/components/organisms/MixedGroupMaster';
import {
    SubprocessName,
    TMixedGroupName,
    TProcessName,
    TProductName,
} from '@/services/masterDataService';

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

// モックデータ生成関数
const generateMockMixedGroupData = (count: number = 5): DataMixedGroupMaster[] => {
    return Array.from({ length: count }, (_, index) => ({
        konsai_group_id: index + 1,
        konsai_group_name: `混載グループ ${index + 1}`,
        konsai_group_syosai: Array.from({ length: 2 }, (_, childIndex) => ({
            konsai_set_id: `${index + 1}-${childIndex + 1}`,
            seihin_id: `${childIndex + 1}`,
            koutei_id: `${childIndex + 2}`,
            syo_koutei_id: childIndex + 3,
        })),
        key: index,
    }));
};

export type KonsaiGroupData = {
    konsai_group_name: string;
    konsai_group_id: string;
};

export type SeihinData = {
    seihin_name: string | number;
    seihin_id: number;
    seihin_code: string;
};

export type KouteiData = { koutei_name: string; koutei_id: number; koutei_code: string };

export type SyokouteiData = {
    syo_koutei_name: string;
    syo_koutei_id: number;
    syo_koutei_code: string;
};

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

    // オプションステート（コンポーネントから移動）
    const [konsaiGroupNameOptions, setKonsaiGroupNameOptions] = useState<KonsaiGroupData[]>([]);
    const [seihinNameOptions, setSeihinNameOptions] = useState<SeihinData[]>([]);
    const [koteiNameOptions, setKoteiNameOptions] = useState<KouteiData[]>([]);
    const [syoKoteiNameOptions, setSyoKoteiNameOptions] = useState<SyokouteiData[]>([]);

    const MixedGroupMasterRef = useRef<IMixedGroupMasterRef>(null);

    // コンポーネントからAPI呼び出しを移動
    useEffect(() => {
        const fetchAllOptions = async () => {
            try {
                // モックデータ - 型を正確に合わせる
                const konsaiGroupData: KonsaiGroupData[] = Array.from({ length: 5 }, (_, index) => ({
                    konsai_group_id: String(index + 1), // string型に変換
                    konsai_group_name: `混載グループ ${index + 1}`
                }));

                const seihinData: SeihinData[] = Array.from({ length: 5 }, (_, index) => ({
                    seihin_id: index + 1, // 数値型に修正
                    seihin_code: `S${String(index + 1).padStart(3, '0')}`,
                    seihin_name: `製品 ${index + 1}` // string型
                }));

                const koteiData: KouteiData[] = Array.from({ length: 5 }, (_, index) => ({
                    koutei_id: index + 1, // 数値型に修正
                    koutei_code: `K${String(index + 1).padStart(3, '0')}`,
                    koutei_name: `工程 ${index + 1}`
                }));

                const syoKoteiData: SyokouteiData[] = Array.from({ length: 5 }, (_, index) => ({
                    syo_koutei_id: index + 1, // 数値型に修正
                    syo_koutei_code: `SK${String(index + 1).padStart(3, '0')}`,
                    syo_koutei_name: `小工程 ${index + 1}`
                }));

                setKonsaiGroupNameOptions(konsaiGroupData);
                setSeihinNameOptions(seihinData as unknown as TProductName[]); // 型アサーション
                setKoteiNameOptions(koteiData as unknown as TProcessName[]); // 型アサーション
                setSyoKoteiNameOptions(syoKoteiData as unknown as SubprocessName[]); // 型アサーション

                // モックデータをセット
                const mockData = generateMockMixedGroupData();
                console.log('Generated mock data:', mockData);
                setDataProductNameMaster(mockData);
                setInitDataProductNameMaster(mockData);
            } catch (error) {
                console.error(error);
            }
        };

        fetchAllOptions();
    }, []);

    // fetchMixedGroupNameptions関数も同様に修正
    const fetchMixedGroupNameptions = async () => {
        try {
            // モックデータ - 型を正確に合わせる
            const konsaiGroupData: KonsaiGroupData[] = Array.from({ length: 5 }, (_, index) => ({
                konsai_group_id: String(index + 1),
                konsai_group_name: `混載グループ ${index + 1}`
            }));

            setKonsaiGroupNameOptions(konsaiGroupData);
        } catch (error) {
            console.error(error);
        }
    };

    // 行追加機能
    const addNewRowTable = () => {
        const newRow: DataMixedGroupMaster = {
            konsai_group_id: `new-${Date.now()}`,
            konsai_group_name: '',
            konsai_group_syosai: [
                {
                    konsai_set_id: `new-child-${Date.now()}`,
                    seihin_id: undefined,
                    koutei_id: undefined,
                    syo_koutei_id: undefined,
                }
            ],
        };

        setDataProductNameMaster(prev => [...prev, newRow]);
    };

    // 子行追加機能
    const addNewRowChild = (konsai_group_id: string | number) => {
        const updatedData = dataProductNameMaster.map(item => {
            if (item.konsai_group_id === konsai_group_id) {
                return {
                    ...item,
                    konsai_group_syosai: [
                        ...item.konsai_group_syosai,
                        {
                            konsai_set_id: `new-child-${Date.now()}`,
                            seihin_id: undefined,
                            koutei_id: undefined,
                            syo_koutei_id: undefined,
                        }
                    ]
                };
            }
            return item;
        });

        setDataProductNameMaster(updatedData);
    };
    // 独自の型からコンポーネントが期待する型への変換関数
    const convertToTProductName = (data: SeihinData[]): TProductName[] => {
        return data.map(item => ({
            seihin_id: item.seihin_id, // 数値から文字列への変換
            seihin_code: item.seihin_code,
            seihin_name: String(item.seihin_name), // 確実に文字列にする
            // 必要に応じて他のプロパティも変換
        }));
    };

    // 工程データ変換関数
    const convertToTProcessName = (data: KouteiData[]): TProcessName[] => {
        return data.map(item => ({
            koutei_id: item.koutei_id, // 数値を文字列に変換
            koutei_code: item.koutei_code,
            koutei_name: item.koutei_name,
        }));
    };

    // 小工程データ変換関数
    const convertToSubprocessName = (data: SyokouteiData[]): SubprocessName[] => {
        return data.map(item => ({
            syo_koutei_id: item.syo_koutei_id, // 数値を文字列に変換
            syo_koutei_code: item.syo_koutei_code,
            syo_koutei_name: item.syo_koutei_name,
        }));
    };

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
                addNewRowTable={addNewRowTable}
                addNewRowChild={addNewRowChild}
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
                // 新しく追加したpropsを渡す
                konsaiGroupNameOptions={konsaiGroupNameOptions}
                seihinNameOptions={convertToTProductName(seihinNameOptions)}
                // konsaiGroupNameOptions={konsaiGroupNameOptions}
                // seihinNameOptions={convertToTProductName(seihinNameOptions)}
                koteiNameOptions={convertToTProcessName(koteiNameOptions)}
                syoKoteiNameOptions={convertToSubprocessName(syoKoteiNameOptions)}
            // seihinNameOptions={seihinNameOptions}
            // koteiNameOptions={koteiNameOptions}
            // syoKoteiNameOptions={syoKoteiNameOptions}
            />
        </div>
    );
};

export default Page;