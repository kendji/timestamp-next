"use client";
import React, { useEffect, useState } from 'react';
import { CoolSettingsData } from '@/app/(group-layout)/cool-settings/page';
import CoolSettings from '@/components/organisms/CoolSettings';
import { useFetchMasterAllData } from '@/hooks/useFetchMasterAllData';
import { ENDPOINT } from '@/app/api/shared/common/ENDPOINT';
import dayjs from 'dayjs';
import { s_m_cool_day_mstCreateRequestDto } from '@/app/api/shared/s_m_cool_day_mst/s_m_cool_day_mstCreateDto';
import { s_m_cool_time_mstCreateRequestDto } from '@/app/api/shared/s_m_cool_time_mst/s_m_cool_time_mstCreateDto';


const CoolSettingsPage = () => {
    const [countRow, setCountRow] = useState<number>(0);
    const [coolSettingsData, setCoolSettingsData] = useState<CoolSettingsData[]>([]);
    const [arrangedInOrder, setArrangedInOrder] = useState<(string | number)[]>([]);
    // 状態管理用の変数を追加
    const [message, setMessage] = useState<string>('');
    const [statusAPI, setStatusAPI] = useState<string>('');
    const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
    const [selectAll, setSelectAll] = useState<boolean>(false);


    // handleAddNewRowTable関数の修正
    const handleAddNewRowTable = () => {
        // 現在のcountRowを使用して一時変数に保存し、その後インクリメント
        const newRowCount = countRow + 1;
        setCountRow(newRowCount);

        // 新しいrowCountを使用して一意のkeyを生成
        const data = [...coolSettingsData];
        data.unshift({
            key: `new-${newRowCount}`, // 既存のキーと被らないように'new-'プレフィックスを追加
            field1: { startDate: '', endDate: '' },
            field2: [''],
            field3: [''],
            field4: [''],
            type: 'Public',
        });

        setArrangedInOrder(data.map((i) => i.key));
        setCoolSettingsData(data);

        console.log(`新しい行を追加: key=new-${newRowCount}`);
    };

    // useFetchMasterAllDataフックを使用して日付と時間のデータを取得
    const { data: dayData, isLoading: isLoadingDays, error: dayError } =
        useFetchMasterAllData('s_m_cool_day_mst');

    const { data: timeData, isLoading: isLoadingTimes, error: timeError } =
        useFetchMasterAllData('s_m_cool_time_mst');

    useEffect(() => {
        // データの読み込みが完了したときに実行
        const loading = isLoadingDays || isLoadingTimes;
        if (loading) return;

        // エラーがある場合はモックデータにフォールバック
        if (dayError || timeError) {
            console.error('APIエラー:', { dayError, timeError });
            setCoolSettingsData(generateMockCoolSettingsData(3));
            return;
        }

        // 両方のデータが正常に取得できた場合、データを変換
        if (dayData && timeData) {
            try {
                const formattedData = transformData(dayData, timeData);
                setCoolSettingsData(formattedData);
            } catch (error) {
                console.error('データ変換エラー:', error);
                setCoolSettingsData(generateMockCoolSettingsData(3));
            }
        } else {
            // データが空の場合はモックデータを使用
            setCoolSettingsData(generateMockCoolSettingsData(3));
        }
    }, [dayData, timeData, isLoadingDays, isLoadingTimes, dayError, timeError]);

    // 日付データと時間データを結合して整形する関数
    const transformData = (dayData: any[], timeData: any[]): CoolSettingsData[] => {
        const result: CoolSettingsData[] = [];

        dayData.forEach((day, index) => {
            const relatedTimeData = timeData.filter(time => time.cool_day_id === day.cool_day_id);

            if (relatedTimeData.length === 0) {
                console.warn(`日付ID ${day.cool_day_id} に関連する時間データが見つかりません`);
            }

            const startTimes = relatedTimeData.map(time => time.cool_from || '');
            const endTimes = relatedTimeData.map(time => time.cool_to || '');
            const ratios = relatedTimeData.map(time => String(time.default_flag || 0));


            // ✅ 時間データの ID を抽出
            const timeIds = relatedTimeData.map(time => time.cool_time_id);

            const startDate = day.day && day.day[0] ? dayjs(day.day[0]).format('YYYY/MM/DD') : '';
            const endDate = day.day && day.day[1] ? dayjs(day.day[1]).format('YYYY/MM/DD') : '';

            const uniqueKey = `db-${day.cool_day_id}-${index}`;

            const coolSettingItem: CoolSettingsData = {
                key: uniqueKey,
                field1: { startDate, endDate },
                field2: startTimes.length > 0 ? startTimes : [''],
                field3: endTimes.length > 0 ? endTimes : [''],
                field4: ratios.length > 0 ? ratios : [''],
                type: 'Public',

                // ✅ 追加
                cool_day_id: day.cool_day_id,
                cool_time_ids: timeIds.length > 0 ? timeIds : [],// ←これを確実に入れる
            };

            result.push(coolSettingItem);
        });

        return result;
    };


    // モックデータを生成する関数（APIが失敗した場合のフォールバック）
    const generateMockCoolSettingsData = (count: number = 3): CoolSettingsData[] => {
        return Array.from({ length: count }, (_, index) => ({
            key: `${index + 1}`,
            field1: { startDate: '2024/12/12', endDate: '2066/12/12' },
            field2: ['08:30', '09:30', '13:00'],
            field3: ['09:00', '12:00', '17:30'],
            field4: ['5', '3', '7'],
            type: 'Public',
        }));
    };

    // 数値型に変換する補助関数
    const toNumber = (value: string | number | undefined | null, defaultValue = 0): number => {
        const num = Number(value);
        return isNaN(num) ? defaultValue : num;
    };

    // 引数なしの保存処理関数に修正
    // coolSettingsDataを使うように修正した保存処理関数
    // 保存処理を修正 - 正しいレスポンス構造に対応
    // さらに強化されたデバッグログを追加した保存処理
    const handleSaveData = async (): Promise<boolean> => {
        try {
            console.clear();
            console.log('%c===== 保存処理開始 =====', 'font-weight: bold; color: blue; font-size: 16px');
            console.log('保存するデータ全体:', coolSettingsData);
            console.log('選択されている行キー:', selectedRowKeys);

            if (selectedRowKeys.length === 0) {
                console.log('保存するデータが選択されていません');
                return false;
            }

            const selectedItems = coolSettingsData.filter(item =>
                selectedRowKeys.includes(item.key)
            );

            if (selectedItems.length === 0) {
                console.log('有効なデータが選択されていません');
                return false;
            }

            const results = [];

            for (const item of selectedItems) {
                if (typeof item.field1 !== 'object' || !item.field1.startDate || !item.field1.endDate) {
                    console.warn("❌ 日付が不正なためスキップ", item);
                    continue;
                }

                const startDate = dayjs(item.field1.startDate).toDate();
                const endDate = dayjs(item.field1.endDate).toDate();

                const cool_day_dto = {
                    cool_day_id: 0,
                    day: [startDate, endDate],
                    default_flag: true
                };

                const dayResponse = await fetch(ENDPOINT + 'api/shared/s_m_cool_day_mst/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(cool_day_dto),
                });

                const dayText = await dayResponse.text();
                let dayResult;
                try {
                    dayResult = JSON.parse(dayText);
                } catch (err) {
                    console.error("❌ 日付レスポンスのJSONパースに失敗:", err);
                    results.push({ success: false, error: 'JSONパースエラー', item });
                    continue;
                }

                if (!dayResult.success || !dayResult.data?.cool_day_id) {
                    console.error("❌ 日付保存に失敗、またはID取得失敗:", dayResult);
                    results.push({ success: false, error: '保存失敗またはID取得失敗', item });
                    continue;
                }

                const cool_day_id = dayResult.data.cool_day_id;
                console.log(`✅ 日付保存成功: cool_day_id=${cool_day_id}`);

                // 時間保存開始
                const field2Array = Array.isArray(item.field2) ? item.field2 : [''];
                const field3Array = Array.isArray(item.field3) ? item.field3 : [''];
                const field4Array = Array.isArray(item.field4) ? item.field4 : [''];

                let timeSuccess = true;
                let timeResults: any[] = [];

                console.log("⏱ 保存対象の時間データ:", {
                    field2: field2Array,
                    field3: field3Array,
                    field4: field4Array
                });

                for (let i = 0; i < field2Array.length; i++) {
                    const from = field2Array[i]?.trim?.() || '';
                    const to = field3Array[i]?.trim?.() || '';
                    const ratio = field4Array[i];

                    if (from === '' && to === '') {
                        console.log(`⏩ 時間データ[${i}]は空のためスキップ`);
                        continue;
                    }

                    const cool_time_dto = {
                        cool_time_id: 0,
                        cool_day_id,
                        cool_from: from,
                        cool_to: to,
                        default_flag: toNumber(ratio || '0')
                    };

                    console.log(`📤 時間データ[${i}]保存開始:`, cool_time_dto);

                    try {
                        const timeResponse = await fetch(ENDPOINT + 'api/shared/s_m_cool_time_mst/', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(cool_time_dto),
                        });

                        const timeText = await timeResponse.text();
                        let timeResult;
                        try {
                            timeResult = JSON.parse(timeText);
                            if (typeof timeResult.success === 'undefined') {
                                timeResult.success = timeResult.status === 'success' || timeResult.code === 'DB_HIT';
                            }

                            console.log(`📥 時間データ[${i}]の保存結果:`, timeResult);

                            timeResults.push({
                                index: i,
                                success: timeResult.success,
                                result: timeResult
                            });

                            if (!timeResult.success) {
                                console.error(`❌ 時間データ[${i}]の保存に失敗`);
                                timeSuccess = false;
                            }

                        } catch (jsonError) {
                            console.error(`❌ 時間データ[${i}] JSONパース失敗`, jsonError);
                            timeResults.push({
                                index: i,
                                success: false,
                                error: jsonError
                            });
                            timeSuccess = false;
                        }

                    } catch (timeError) {
                        console.error(`❌ 時間データ[${i}]の送信エラー`, timeError);
                        timeResults.push({
                            index: i,
                            success: false,
                            error: timeError
                        });
                        timeSuccess = false;
                    }
                }

                results.push({
                    success: true,
                    timeSuccess,
                    timeResults
                });
            }

            // 結果まとめて表示
            const fullSuccess = results.filter(r => r.success && r.timeSuccess !== false).length;
            const partialSuccess = results.filter(r => r.success && r.timeSuccess === false).length;
            const failures = results.filter(r => !r.success).length;

            let message = '';
            if (fullSuccess > 0) message += `${fullSuccess}件のデータを完全に保存しました。\n`;
            if (partialSuccess > 0) message += `${partialSuccess}件のデータは日付のみ保存されました。\n`;
            if (failures > 0) message += `${failures}件のデータは保存に失敗しました。\n`;

            console.log(message || '保存処理が完了しました');

            return fullSuccess > 0 && failures === 0;

        } catch (error: any) {
            console.error("❌ 保存処理中に例外:", error);
            console.log("保存処理中にエラーが発生しました: " + (error.message || "不明なエラー"));
            return false;
        }
    };

    const handleUpdateData = async (): Promise<boolean> => {
        try {
            console.clear();
            console.log('%c===== 更新処理開始 =====', 'font-weight: bold; color: orange; font-size: 16px');
            console.log('更新対象データ:', coolSettingsData);
            console.log('選択された行キー:', selectedRowKeys);

            if (selectedRowKeys.length === 0) {
                console.log('更新するデータが選択されていません');
                return false;
            }

            const selectedItems = coolSettingsData.filter(item =>
                selectedRowKeys.includes(item.key)
            );

            console.log("🔍 選択アイテム:", selectedItems);

            const results: { success: boolean; item: any; message?: string }[] = [];

            for (const item of selectedItems) {
                if (!item.cool_day_id) {
                    results.push({ success: false, item, message: 'cool_day_id がありません' });
                    continue;
                }

                // --- 1. Cool Day 更新処理 ---
                const updateDayDto = {
                    cool_day_id: item.cool_day_id,
                    day: [
                        dayjs(typeof item.field1 === 'object' ? item.field1.startDate : item.field1).toDate(),
                        dayjs(typeof item.field1 === 'object' ? item.field1.endDate : item.field1).toDate(),

                    ],
                    default_flag: true,
                };

                console.log(`🔧 cool_day_id=${item.cool_day_id} の日付更新データ:`, updateDayDto);

                const dayRes = await fetch(ENDPOINT + 'api/shared/s_m_cool_day_mst/', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updateDayDto),
                });

                const dayResult = await dayRes.json();
                console.log(`✅ cool_day_id=${item.cool_day_id} 更新結果:`, dayResult);

                // if (!dayResult || dayResult.status !== 'success') {
                //     results.push({ success: false, item, message: 'Cool Day 更新失敗' });
                //     continue;
                // }

                // --- 2. Cool Time 更新処理 ---
                const timeResults = [];
                let allTimeSuccess = true;

                console.log("🔍 更新対象の時間データ:", {
                    field2: item.field2,
                    field3: item.field3,
                    field4: item.field4
                });
                // ✅ 時間データの ID を抽出
                const timeIds = item.cool_time_ids || [];
                console.log("🔍 時間データのID:", timeIds);

                for (let i = 0; i < item.field2.length; i++) {
                    const timeId = item.cool_time_ids?.[i]; // ← ここが undefined のままだとスキップされる！

                    if (timeId === undefined) {
                        console.warn(`⚠ cool_time_id が undefined: item=${item.key}, index=${i}`);
                        continue;
                    }

                    const updateTimeDto = {
                        cool_time_id: timeId,
                        cool_day_id: item.cool_day_id,
                        cool_from: item.field2[i],
                        cool_to: item.field3[i],
                        default_flag: toNumber(item.field4[i]),
                    };

                    console.log(`🔧 cool_time_id=${timeId} の更新データ:`, updateTimeDto);

                    const timeRes = await fetch(ENDPOINT + 'api/shared/s_m_cool_time_mst/', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(updateTimeDto),
                    });

                    const timeResult = await timeRes.json();
                    console.log(`📥 cool_time_id=${timeId} の結果:`, timeResult);

                    const isSuccess =
                        timeResult &&
                        (
                            timeResult.status === 'success' ||
                            timeResult.success === true ||
                            (timeRes.status >= 200 && timeRes.status < 300)
                        );

                    if (!isSuccess) {
                        allTimeSuccess = false;
                        timeResults.push({ success: false, index: i, error: timeResult });
                    } else {
                        timeResults.push({ success: true, index: i });
                    }

                }

                results.push({
                    success: allTimeSuccess,
                    item,
                    message: allTimeSuccess ? '更新成功' : '時間更新に失敗あり'
                });
            }

            // --- 結果サマリー ---
            const fullSuccess = results.filter(r => r.success).length;
            const failureCount = results.filter(r => !r.success).length;

            let message = '';
            if (fullSuccess > 0) message += `${fullSuccess}件のデータを正常に更新しました。\n`;
            if (failureCount > 0) message += `${failureCount}件のデータでエラーが発生しました。\n`;

            console.log(message || '更新処理が完了しました。');
            return failureCount === 0;

        } catch (error: any) {
            console.error("❌ 更新処理中のエラー:", error);
            console.log("更新中にエラーが発生しました: " + (error.message || "不明なエラー"));
            return false;
        }
    };

    const handleDeleteData = async (): Promise<boolean> => {
        try {
            if (selectedRowKeys.length === 0) {
                console.log('削除するデータが選択されていません');
                return false;
            }

            const selectedItems = coolSettingsData.filter(item =>
                selectedRowKeys.includes(item.key)
            );

            console.log("🗑 削除対象アイテム:", selectedItems);

            const results: { success: boolean; item: any; message?: string }[] = [];

            for (const item of selectedItems) {
                const dayDeleteRes = await fetch(ENDPOINT + 'api/shared/s_m_cool_day_mst/', {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ cool_day_id: item.cool_day_id }),
                });

                const dayResult = await dayDeleteRes.json();
                console.log(`🗑 cool_day_id=${item.cool_day_id} 削除結果:`, dayResult);

                // cool_time_ids が存在している場合だけ処理する
                const timeDeleteResults = [];

                let allTimeSuccess = true;
                for (const timeId of item.cool_time_ids || []) {
                    const timeRes = await fetch(ENDPOINT + 'api/shared/s_m_cool_time_mst/', {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ cool_time_id: timeId }),
                    });

                    const timeResult = await timeRes.json();
                    console.log(`🗑 cool_time_id=${timeId} 削除結果:`, timeResult);

                    const isSuccess = timeResult?.status === 'success' || timeResult?.success === true;
                    if (!isSuccess) {
                        allTimeSuccess = false;
                    }

                    timeDeleteResults.push({ timeId, result: timeResult, success: isSuccess });
                }

                results.push({
                    success: (dayResult?.status === 'success' || dayResult?.success === true) && allTimeSuccess,
                    item,
                    message: allTimeSuccess ? '削除成功' : '一部時間削除に失敗'
                });
            }

            // --- 結果まとめ ---
            const fullSuccess = results.filter(r => r.success).length;
            const failureCount = results.filter(r => !r.success).length;

            let message = '';
            if (fullSuccess > 0) message += `${fullSuccess}件のデータを正常に削除しました。\n`;
            if (failureCount > 0) message += `${failureCount}件のデータで削除エラーが発生しました。\n`;

            console.log(message || '削除処理が完了しました。');

            return failureCount === 0;

        } catch (error: any) {
            console.error("❌ 削除処理中のエラー:", error);
            console.log("削除中にエラーが発生しました: " + (error.message || "不明なエラー"));
            return false;
        }
    };


    if (isLoadingDays || isLoadingTimes) {
        return <div>データを読み込み中...</div>;
    }

    return (
        <CoolSettings
            dataSource={coolSettingsData}
            addNewRowTable={handleAddNewRowTable}
            onSave={() => handleSaveData()}
            onUpdate={() => handleUpdateData()}
            DeleteData={() => handleDeleteData()}
            selectAll={selectAll}
            setSelectAll={setSelectAll}
            setSelectedRowKeys={setSelectedRowKeys}
            selectedRowKeys={selectedRowKeys}
            setCoolSettingsData={setCoolSettingsData}

        // message={message}
        // status={statusAPI}
        />
    );
};

export default CoolSettingsPage;