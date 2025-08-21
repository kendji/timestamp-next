'use client';
import React from 'react';

import ProductDetailSettings from '@/components/organisms/ProductDetailSettings';
import { DataProductDetailSettings } from '@/app/(group-layout)/product-detail-settings/page';

// const optionFake = [
//     { value: 'A', label: 'A' },
//     { value: 'B', label: 'B' },
// ];

export interface options {
    product: productOption[];
    color: colorOption[];
    procsess: processOption[];
    department: departmentOption[];
    subprocesgroup: subProcessGroupOption[];
    subprocess: subProcessOption[];
    task: taskOption[];
    equipment: equipmentOption[];
    preparation: preparationOption[];
    mixture: mixedOption[];
    subprocesdetail: subProcessDetailOption[];
}

interface productOption {
    seihin_id: string | number;
    seihin_code: string;
    seihin_name: string;
}

interface colorOption {
    color_id: string | number;
    color_code: string;
}

interface processOption {
    koutei_id: string | number;
    kotei_name: string;
}

interface departmentOption {
    han_id: string | number;
    han_name: string;
}

interface subProcessGroupOption {
    syo_koutei_group_id: string | number;
    syo_koutei_group_name: string;
}

// b:前処理/m:メイン処理/a:後処理									
enum progress {
    '前処理',
    'メイン処理',
    '後処理',
}

interface subProcessOption {
    syo_kotei_id: string | number;
    syo_koutei_name: string;
    main_sub: progress;
}

interface taskOption {
    sagyo_id: string | number;
    sagyo_name: string;
}

interface equipmentOption {
    souchi_id: string | number;
    souchi_name: string;
}

interface preparationOption {
    befaft_group_id: string | number;
    befaft_group_name: string;
}

interface mixedOption {
    konasai_group_id: string | number;
    konasai_group_name: string;
}

interface subProcessDetailOption {
    syo_koutei_group_set_id: string | number;
    // syo_koutei_group_id							
    std_proc_syohin_su: number;
    min_proc_syohin_su: number;
    std_proc_sokudo: number;
    hituyo_ninzu: number;
    highskill_ninzu: number;
}

interface gantchartMaster {
    proc_from: Date;
    start_days: string
    proc_to: Date;
    end_days: string;
}

const Page = () => {
    console.log('ProductDetailSettings page');
    const data: DataProductDetailSettings[] = Array.from({ length: 2 }, (_, index) => ({
        key: `${index + 1}`,
        field1: ['製品A（A-000000001）'],
        field2: ['製品A（A-000000001）', '製品A（A-000000001）'],
        field3: ['製品A（A-000000001）', '製品A（A-000000001）'],
        field4: ['2024/12/12 08:30', '2024/02/12 19:30'],
        field5: ['2024/12/12 08:30', '2024/02/12 19:30'],
        field6: [1, 2, 3, 4, 5, 6],
    }));

    //製品名称
    const productOptions: productOption[] = [
        { seihin_id: 1, seihin_code: 'A-000000001', seihin_name: '製品A' },
        { seihin_id: 2, seihin_code: 'B-000000002', seihin_name: '製品B' },
    ];

    //色
    const colorOptions: colorOption[] = [
        { color_id: 1, color_code: 'Re-000000001' },
        { color_id: 2, color_code: 'Bu-000000002' },
    ];

    //部門
    const departmentOptions: departmentOption[] = [
        { han_id: 1, han_name: '部門A' },
        { han_id: 2, han_name: '部門B' },
    ];

    //工程
    const processOptions: processOption[] = [
        { koutei_id: 1, kotei_name: '工程A' },
        { koutei_id: 2, kotei_name: '工程B' },
    ];

    //小工程グループ
    const subProcessGroupOptions: subProcessGroupOption[] = [
        { syo_koutei_group_id: 1, syo_koutei_group_name: '小工程G_A' },
        { syo_koutei_group_id: 2, syo_koutei_group_name: '小工程G_B' },
    ];

    //小工程
    const subProcessOptions: subProcessOption[] = [
        { syo_kotei_id: 1, syo_koutei_name: '小工程A', main_sub: progress['前処理'] },
        { syo_kotei_id: 2, syo_koutei_name: '小工程B', main_sub: progress['メイン処理'] },
        { syo_kotei_id: 3, syo_koutei_name: '小工程C', main_sub: progress['後処理'] },
    ];

    //作業
    const taskOptions: taskOption[] = [
        { sagyo_id: 1, sagyo_name: '作業A' },
        { sagyo_id: 2, sagyo_name: '作業B' },
    ];

    //装置
    const equipmentOptions: equipmentOption[] = [
        { souchi_id: 1, souchi_name: '装置A' },
        { souchi_id: 2, souchi_name: '装置B' },
    ];

    //準備
    const preparationOptions: preparationOption[] = [
        { befaft_group_id: 1, befaft_group_name: '準備A' },
        { befaft_group_id: 2, befaft_group_name: '準備B' },
    ];

    //混載
    const mixedOptions: mixedOption[] = [
        { konasai_group_id: 1, konasai_group_name: '混載A' },
        { konasai_group_id: 2, konasai_group_name: '混載B' },
    ];

    //小工程詳細
    const subProcessDetailOptions: subProcessDetailOption[] = [
        { syo_koutei_group_set_id: 1, std_proc_syohin_su: 10, min_proc_syohin_su: 3, std_proc_sokudo: 5, hituyo_ninzu: 12, highskill_ninzu: 5 },
    ];
    // optionsに詰めてまとめてPropsに渡す
    const options: options = {
        product: productOptions,
        color: colorOptions,
        department: departmentOptions,
        procsess: processOptions,
        subprocesgroup: subProcessGroupOptions,
        subprocess: subProcessOptions,
        task: taskOptions,
        equipment: equipmentOptions,
        preparation: preparationOptions,
        mixture: mixedOptions,
        subprocesdetail: subProcessDetailOptions
    };

    console.log(options);

    return <ProductDetailSettings dataSource={data} options={options} />;
};

export default Page;
