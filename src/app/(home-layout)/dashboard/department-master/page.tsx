'use client';

import React, { useEffect, useState } from 'react';

import { Form } from 'antd';
import _ from 'lodash';

import DepartmentMaster from '@/components/organisms/DepartmentMaster';
import { EStatusHandle } from '@/utils/enum';

// インターフェースの定義
interface Departments {
    han_code: string;
    han_name: string | null;
    han_color: number | undefined;
    han_id: number | string;
    [key: string]: Departments[] | string | number | (string | number)[] | null | undefined;
}

interface DetaDepartmentMaster {
    store_code: string;
    store_name: string | null;
    store_id: string | number;
    han: Departments[];
    [key: string]: Departments[] | string | number | null | undefined;
}

const Page = () => {
    const [form] = Form.useForm();
    const [hasEdited, setHasEdited] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const [statusAPI, setStatusAPI] = useState<string>('');

    // 選択状態の管理
    const [selectStores, setSelectStores] = useState<(number | string)[]>([]);
    const [selectDepartment, setSelectDepartment] = useState<(number | string)[]>([]);
    const [selectAllStores, setSelectAllStores] = useState<boolean>(false);
    const [selectAllDepartment, setSelectAllDepartment] = useState<boolean>(false);
    const [storeEdits, setStoreEdits] = useState<(string | number)[]>([]);

    // 検索フィルター
    const [tenpoNameSearch, setTenpoNameSearch] = useState<string[]>([]);
    const [hanNameSearch, setHanNameSearch] = useState<string[]>([]);

    // セレクトボックスのオプション
    const [storeNames, setStoreNames] = useState<{ value: string; label: string }[]>([
        { value: 'store1', label: '店舗1' },
        { value: 'store2', label: '店舗2' },
        { value: 'store3', label: '店舗3' },
    ]);

    const [departmentNames, setDepartmentNames] = useState<{ value: string; label: string }[]>([
        { value: 'dept1', label: '部門1' },
        { value: 'dept2', label: '部門2' },
        { value: 'dept3', label: '部門3' },
    ]);

    // モックデータ
    const [dataDepartmentMaster, setDataDepartmentMaster] = useState<DetaDepartmentMaster[]>([
        {
            store_id: 1,
            store_code: 'ST001',
            store_name: '東京本店',
            han: [
                {
                    han_id: 101,
                    han_code: 'D001',
                    han_name: '営業部',
                    han_color: 1
                },
                {
                    han_id: 102,
                    han_code: 'D002',
                    han_name: '技術部',
                    han_color: 2
                }
            ]
        },
        {
            store_id: 2,
            store_code: 'ST002',
            store_name: '大阪支店',
            han: [
                {
                    han_id: 201,
                    han_code: 'D003',
                    han_name: '営業部',
                    han_color: 3
                },
                {
                    han_id: 202,
                    han_code: 'D004',
                    han_name: '管理部',
                    han_color: 4
                }
            ]
        }
    ]);

    // storeEdits の変更を監視して hasEdited を更新
    useEffect(() => {
        setHasEdited(storeEdits.length > 0);
    }, [storeEdits]);

    // ダミー関数
    const handleExportCSV = () => console.log('CSVエクスポート');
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

    const handleDelete = () => {
        console.log('削除実行', { selectStores, selectDepartment });
        setMessage('削除しました');
        setStatusAPI(EStatusHandle.SUCCESS);

        // 選択をクリア
        setSelectStores([]);
        setSelectDepartment([]);

        // 2秒後にメッセージをクリア
        setTimeout(() => {
            setMessage('');
        }, 2000);
    };

    const handleAddNewRow = () => {
        const newData = [...dataDepartmentMaster];
        const newId = Date.now();

        newData.unshift({
            store_id: `new-${newId}`,
            store_code: '',
            store_name: '',
            han: [
                {
                    han_id: `han-${newId}`,
                    han_code: '',
                    han_name: '',
                    han_color: undefined
                }
            ]
        });

        setDataDepartmentMaster(newData);
        console.log('新しい行追加');
    };

    const handleAddDepartment = (department: DetaDepartmentMaster) => {
        const newData = dataDepartmentMaster.map(item => {
            if (item.store_id === department.store_id) {
                const newHanId = Date.now();
                item.han.push({
                    han_id: `han-${newHanId}`,
                    han_code: '',
                    han_name: '',
                    han_color: undefined
                });
            }
            return item;
        });

        setDataDepartmentMaster(newData);
        console.log('部門追加', department);
    };

    return (
        <DepartmentMaster
            form={form}
            dataSource={dataDepartmentMaster.map((item) => ({ ...item, key: item.store_id }))}
            addNewRowTable={handleAddNewRow}
            importCSV={setDataDepartmentMaster}
            exportCSV={handleExportCSV}
            setStoreEdits={setStoreEdits}
            handleSearch={() => console.log('検索実行')}
            DeleteProduct={handleDelete}
            saveData={handleSaveData}
            hasEdited={hasEdited}
            onScroll={(isBottom) => isBottom && console.log('スクロール到達')}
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