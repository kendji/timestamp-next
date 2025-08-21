'use client';
import { DataTaskGroupMaster, FormSearchTaskGroup, TaskGroups } from '@/app/(group-layout)/task-group-master/page';
import TaskGroupMaster from '@/components/organisms/TaskGroupMaster';
import { Form } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';

// モックデータ生成関数 - DataTaskGroupMaster構造に従ったデータを生成
const generateMockTaskGroupMasterData = (count: number = 5): DataTaskGroupMaster[] => {
    return Array.from({ length: count }, (_, index) => ({
        befaft_group_id: index + 1,
        befaft_group_name: `前後作業省略グループ ${index + 1}`,
        befaft_group_syosai: Array.from({ length: 2 }, (_, childIndex) => ({
            befaft_group_syosai_id: `${index + 1}-${childIndex + 1}`,
            syo_kotei_id: childIndex + 1,
            seihin_code: `S${String(childIndex + 1).padStart(3, '0')}`,
            kotei_code: `K${String(childIndex + 1).padStart(3, '0')}`,
            syo_kotei_code: `SK${String(childIndex + 1).padStart(3, '0')}`
        }))
    }));
};

// オプションデータ生成関数
const generateMockTaskGroupNameOptions = (count: number = 10) => {
    return Array.from({ length: count }, (_, index) => ({
        value: String(index + 1),
        key: String(index + 1),
        label: `前後作業省略グループ ${index + 1}`
    }));
};

const generateMockProductNameOptions = (count: number = 10) => {
    return Array.from({ length: count }, (_, index) => ({
        value: `S${String(index + 1).padStart(3, '0')}`,
        label: `製品 ${index + 1}`,
        name: `製品 ${index + 1}`
    }));
};

const generateMockProcessNameOptions = (count: number = 10) => {
    return Array.from({ length: count }, (_, index) => ({
        value: `K${String(index + 1).padStart(3, '0')}`,
        label: `工程 ${index + 1}`,
        name: `工程 ${index + 1}`
    }));
};

const generateMockSubProcessNameOptions = (count: number = 10) => {
    return Array.from({ length: count }, (_, index) => ({
        value: String(index + 1),
        label: `小工程 ${index + 1}`,
        name: `小工程 ${index + 1}`
    }));
};

const Page = () => {
    const [form] = Form.useForm<DataTaskGroupMaster[]>();
    const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
    const [selectAll, setSelectAll] = useState<boolean>(false);
    const [hasEdited, setHasEdited] = useState<boolean>(false);
    const [taskGroupEdits, setTaskGroupEdits] = useState<(number | string)[]>([]);
    const [dataCSV, setDataCSV] = useState<DataTaskGroupMaster[]>([]);
    const [message, setMessage] = useState<string>('');
    const [statusAPI, setStatusAPI] = useState<string>('');
    const [isBottom, setIsBottom] = useState<boolean>(false);
    const [dataTaskGroupMaster, setDataTaskGroupMaster] = useState<DataTaskGroupMaster[]>([]);

    // 検索フォーム用の状態
    const [formSearch, setFormSearch] = useState<FormSearchTaskGroup>({
        befaft_group_name: [],
        seihin_name: [],
        kotei_name: [],
        syo_kotei_name: [],
    });

    // コンポーネントのOptionsデータ
    const [productNames, setProductNames] = useState<{ value: string; label: string; name: string }[]>([]);
    const [groupNames, setGroupNames] = useState<{ value: string; label: string; key: string }[]>([]);
    const [processNames, setProcessNames] = useState<{ value: string; label: string; name: string }[]>([]);
    const [subProcessNames, setSubProcessNames] = useState<{ value: string; label: string; name: string }[]>([]);

    useEffect(() => {
        // モックデータを生成して状態を設定
        const mockTaskGroupData = generateMockTaskGroupMasterData();
        const mockGroupNameOptions = generateMockTaskGroupNameOptions();
        const mockProductNameOptions = generateMockProductNameOptions();
        const mockProcessNameOptions = generateMockProcessNameOptions();
        const mockSubProcessNameOptions = generateMockSubProcessNameOptions();

        setDataTaskGroupMaster(mockTaskGroupData);
        setGroupNames(mockGroupNameOptions);
        setProductNames(mockProductNameOptions);
        setProcessNames(mockProcessNameOptions);
        setSubProcessNames(mockSubProcessNameOptions);

        console.log('Mock data loaded:', {
            taskGroups: mockTaskGroupData,
            groupNames: mockGroupNameOptions,
            productNames: mockProductNameOptions,
            processNames: mockProcessNameOptions,
            subProcessNames: mockSubProcessNameOptions
        });
    }, []);

    // 新規行追加関数
    const addNewRowTable = () => {
        const newRow: DataTaskGroupMaster = {
            befaft_group_id: `new-${Date.now()}`,
            befaft_group_name: '',
            befaft_group_syosai: [
                {
                    befaft_group_syosai_id: `new-child-${Date.now()}`,
                    syo_kotei_id: null,
                    seihin_code: null,
                    kotei_code: null,
                    syo_kotei_code: null,
                }
            ],
        };

        setDataTaskGroupMaster(prev => [...prev, newRow]);
    };

    // グループに行を追加する関数
    const handleAddGroups = (record: DataTaskGroupMaster) => {
        const updatedData = dataTaskGroupMaster.map(item => {
            if (item.befaft_group_id === record.befaft_group_id) {
                return {
                    ...item,
                    befaft_group_syosai: [
                        ...item.befaft_group_syosai,
                        {
                            befaft_group_syosai_id: `new-child-${Date.now()}`,
                            syo_kotei_id: null,
                            seihin_code: null,
                            kotei_code: null,
                            syo_kotei_code: null,
                        }
                    ]
                };
            }
            return item;
        });

        setDataTaskGroupMaster(updatedData);
    };

    return (
        <TaskGroupMaster
            form={form}
            dataSource={dataTaskGroupMaster.map((item) => ({ ...item, key: item.befaft_group_id }))}
            addNewRowTable={addNewRowTable}
            importCSV={setDataCSV}
            exportCSV={() => { }}
            setTaskGroupEdits={setTaskGroupEdits}
            handleSearchTaskGroups={() => { }}
            selectedRowKeys={selectedRowKeys}
            setSelectedRowKeys={setSelectedRowKeys}
            selectAll={selectAll}
            setSelectAll={setSelectAll}
            DeleteProduct={() => { }}
            saveData={() => { }}
            hasEdited={hasEdited}
            onScroll={setIsBottom}
            message={message}
            status={statusAPI}
            productNames={productNames}
            processNames={processNames}
            subProcessNames={subProcessNames}
            groupNames={groupNames}
            handleAddGroups={handleAddGroups}
            formSearch={formSearch}
            setFormSearch={setFormSearch}
        />
    );
};

export default Page;