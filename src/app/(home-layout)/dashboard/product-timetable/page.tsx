"use client"
import { useEffect, useState } from 'react';

import ProductTimeTable from '@/components/organisms/ProductTimeTables';
import React from 'react'
import { useFetchMasterAllData } from '@/hooks/useFetchMasterAllData';

// 期待されるマスタ
// s_m_seihin_mst	seihin_name 製品名称
export interface SeihinNameTableData {
    seihin_id: number | string; // 製品ID
    seihin_name: string; // 製品名称
    [key: string]: string | number | null | undefined
}
// s_m_production	nouki_datetime 納期日時
// s_m_production	production_amount 案件数
export interface ProductNameTableData {
    production_id: number | string; // 連番						
    seihin_id: number | string; // 製品ID
    production_amount: number;
    nouki_datetime: Date;
    [key: string]: Date | string | number | null | undefined
}
// s_m_koutei_mst	koutei_name 工程名称
// s_m_koutei_mst	koutei_code 工程コード
export interface KouteiNameTableData {
    koutei_id: number | string,
    han_id: string | string, // 部門テーブルのID
    koutei_code: string, // unique制限
    koutei_name: string, // 工程名
    [key: string]: string | number | null | undefined

}
// s_m_syokoutei_mst	syokoutei_name 小工程名称
// s_m_syokoutei_mst	syokoutei_code 小工程コード
export interface SyokouteiNameTableData {
    syo_koutei_id: number | string; //連番
    koutei_id: number | string; //工程ID
    syo_koutei_code: string; //小工程コード
    syo_koutei_name: string; //小工程名
    [key: string]: string | number | null | undefined
}
// s_d_achievements_gannt	proc_from～proc_to  実績ガント
export interface AchievementsGanntTableData {
    achievements_gannt_id: number | string,
    proc_from: Date,
    proc_to: Date,
}
// s_d_gannt	proc_from～proc_to 計画ガント
// s_d_gannt	lock_flag ロックガント
// s_d_gannt	proc_kijun_date 危険計画ガント
export interface GanntTableData {
    gannt_id: number | string; // 連番		
    kouteihyo_id: number | string; // 工程表ID						
    proc_from: Date;
    proc_to: Date;
    proc_kijun_date: Date;
    lock_flag: boolean;
    [key: string]: Date | string | number | null | undefined | boolean;
}

// おそらく必要なマスタ
//  s_d_kouteihyo
export interface KouteihyoTableData {
    kouteihyo_id: number | string; // 連番
    production_id: number | string; //案件テーブルのID									
    syo_koutei_group_id: number | string;
    [key: string]: string | number | null | undefined
}
// {
//     product: "ホットサンド",
//     deliveryDate: "3/8 21:32",
//     quantity: "100",
//     processType: "K成型 kt-01",
//     processes: [
//         { type: "粉軽量", code: "SK-0111", start: 9, duration: 1.5, status: "normal" },
//         { type: "ミキシング", code: "SK-0112", start: 13, duration: 2, status: "striped" },
//         { type: "成型", code: "SK-0113", start: 14, duration: 6, status: "normal" },
//     ],
// },

export interface ProductTimeTableData {
    product: string; // 製品名
    deliveryDate: string; // 例: "3/8 21:32"
    quantity: number | string; // 案件数
    processType?: string; // 工程（K成型など）

    processes: {
        type: string; // 小工程名
        code: string; // 小工程コード
        start: number; // ex. 13（時）
        duration: number; // ex. 1.5（時間）
        status: 'normal' | 'striped' | 'error' | 'warning'; // ex. 実績アリなら"striped"
    }[];
}


const Page = () => {
    const [countRow, setCountRow] = useState<number>(0);
    // マスタデータを取得する
    const { data: seihinData, isLoading: isLoadingSeihins, error: seihinerror } = useFetchMasterAllData('');
    const seihinNameValue = seihinData?.map((item: SeihinNameTableData) => {
        return {
            seihin_id: item.seihin_id,
            seihin_name: item.seihin_name,
        };
    });
    const { data: productData, isLoading: isLoadingProduct, error: producterror } = useFetchMasterAllData('');
    const productNameValue = productData?.map((item: ProductNameTableData) => {
        return {
            production_id: item.production_id,
            production_amount: item.production_amount,
            nouki_datetime: item.nouki_datetime,
        };
    });
    const { data: kouteiData, isLoading: isLoadingKoutei, error: kouteierror } = useFetchMasterAllData('');
    const kouteiNameValue = kouteiData?.map((item: KouteiNameTableData) => {
        return {
            koutei_id: item.koutei_id,
            han_id: item.han_id,
            koutei_code: item.koutei_code,
            koutei_name: item.koutei_name,
        };
    });
    const { data: syokouteiData, isLoading: isLoadingSyokoutei, error: syokouteierror } = useFetchMasterAllData('');
    const syokouteiNameValue = syokouteiData?.map((item: SyokouteiNameTableData) => {
        return {
            syo_koutei_id: item.syo_koutei_id,
            koutei_id: item.koutei_id,
            syo_koutei_code: item.syo_koutei_code,
            syo_koutei_name: item.syo_koutei_name,
        };
    });
    const { data: achievementsGanntData, isLoading: isLoadingAchievementsGannt, error: achievementsGannterror } = useFetchMasterAllData('');
    const achievementsGanntValue = achievementsGanntData?.map((item: AchievementsGanntTableData) => {
        return {
            achievements_gannt_id: item.achievements_gannt_id,
            proc_from: item.proc_from,
            proc_to: item.proc_to,
        };
    });
    const { data: ganntData, isLoading: isLoadingGannt, error: gannterror } = useFetchMasterAllData('');
    const ganntValue = ganntData?.map((item: GanntTableData) => {
        return {
            gannt_id: item.gannt_id,
            kouteihyo_id: item.kouteihyo_id,
            proc_from: item.proc_from,
            proc_to: item.proc_to,
            proc_kijun_date: item.proc_kijun_date,
            lock_flag: item.lock_flag,
        };
    });
    const { data: kouteihyoData, isLoading: isLoadingKouteihyo, error: kouteihyoerror } = useFetchMasterAllData('');
    const kouteihyoValue = kouteihyoData?.map((item: KouteihyoTableData) => {
        return {
            kouteihyo_id: item.kouteihyo_id,
            production_id: item.production_id,
            syo_koutei_group_id: item.syo_koutei_group_id,
        };
    });


    // データの読み込みが完了したときに実行
    useEffect(() => { }, []);

    // 新しい行を追加する関数
    const handleAddNewRowTable = () => { }


    const getMockProductTimeTableData = (): ProductTimeTableData[] => {
        return [
            {
                product: "ホットサンド",
                deliveryDate: "3/8 21:32",
                quantity: "100",
                processType: "K成型 kt-01",
                processes: [
                    { type: "粉軽量", code: "SK-0111", start: 9, duration: 1.5, status: "normal" },
                    { type: "ミキシング", code: "SK-0112", start: 13, duration: 2, status: "striped" },
                    { type: "成型", code: "SK-0113", start: 14, duration: 6, status: "normal" },
                ],
            },
            {
                product: "ホットサンド",
                deliveryDate: "3/8 21:32",
                quantity: "100",
                processType: "K成型 kt-01",
                processes: [
                    { type: "粉軽量", code: "SK-0111", start: 11, duration: 5, status: "normal" },
                    { type: "ミキシング", code: "SK-0112", start: 14, duration: 2, status: "normal" },
                ],
            },
            {
                product: "ホットサンド",
                deliveryDate: "3/8 21:32",
                quantity: "100",
                processType: "K成型 kt-01",
                processes: [
                    { type: "粉軽量", code: "SK-0111", start: 11, duration: 2, status: "normal" },
                    { type: "ミキシング", code: "SK-0112", start: 13, duration: 2, status: "striped" },
                    { type: "成型", code: "SK-0113", start: 16, duration: 3, status: "normal" },
                ],
            },
        ];
    };

    const mockData = getMockProductTimeTableData();


    // // モックデータを生成する関数（APIが失敗した場合のフォールバック）
    // const generateMockCoolSettingsData = (count: number = 3): CoolSettingsData[] => {
    //     return Array.from({ length: count }, (_, index) => ({
    //         key: `${index + 1}`,
    //         field1: { startDate: '2024/12/12', endDate: '2066/12/12' },
    //         field2: ['08:30', '09:30', '13:00'],
    //         field3: ['09:00', '12:00', '17:30'],
    //         field4: ['5', '3', '7'],
    //         type: 'Public',
    //     }));
    // };

    // 数値型に変換する補助関数
    const toNumber = (value: string | number | undefined | null, defaultValue = 0): number => {
        const num = Number(value);
        return isNaN(num) ? defaultValue : num;
    };

    // データを変換する関数
    const transformData = (Data1: any[], Data2: any[]) => { }

    //保存関数
    const handleSaveData = async (): Promise<boolean> => {
        return true
    }
    //更新関数
    const handleUpdateData = async (): Promise<boolean> => {
        return true
    }
    //削除関数
    const handleDeleteData = async (): Promise<boolean> => {
        return true
    }


    return (
        <div>
            <ProductTimeTable
                dataSource={mockData}
            />
        </div>
    )
}

export default Page;
