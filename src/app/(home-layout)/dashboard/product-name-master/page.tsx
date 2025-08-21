"use client";
import React, { useEffect, useState } from 'react';
import ProductNameMaster from '@/components/organisms/ProductNameMaster';
import { Form } from 'antd';
import { DataProductNameMaster } from '@/app/(group-layout)/product-name-master/page';
import { useFetchMasterAllData } from '@/hooks/useFetchMasterAllData';
import { ENDPOINT } from '@/app/api/shared/common/ENDPOINT';

const Page = () => {
    console.log("Pageコンポーネントがレンダリングされました");
    const [form] = Form.useForm();

    const [dataProductNameMaster, setDataProductNameMaster] = useState<DataProductNameMaster[]>([]);
    const [textSearch, setTextSearch] = useState<string>('');
    const [colorSearch, setColorSearch] = useState<(string | null)[]>([]);
    const [selectedRowKeys, setSelectedRowKeys] = useState<(number | string)[]>([]);
    const [selectAll, setSelectAll] = useState<boolean>(false);
    const [hasEdited, setHasEdited] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');
    const [statusAPI, setStatusAPI] = useState<string>('');
    const [productEdits, setProductEdits] = useState<(number | string)[]>([]);
    const [colorOptions, setColorOptions] = useState<{ color_code: string; color_id: number }[]>([]);
    const [countRow, setCountRow] = useState<number>(0);
    const [arrangedInOrder, setArrangedInOrder] = useState<(string | number)[]>([]);

    const handleAddNewRowTable = () => {
        const data = [...dataProductNameMaster];
        setCountRow((prev) => prev + 1);
        data.unshift({
            seihin_id: `row-${countRow}`,
            seihin_code: '',
            seihin_name: '',
            seihin_color: null,
            key: `row-${countRow}`
        });
        setArrangedInOrder(data.map((i) => i.seihin_id));
        setDataProductNameMaster(data);
    };

    const { data: productData, isLoading: isLoadingProducts, error: productError } = useFetchMasterAllData('s_m_seihin_mst');
    const { data: colorData, isLoading: isLoadingColors, error: colorError } = useFetchMasterAllData('s_m_color_mst');

    const isDuplicateSeihinCode = (code: string, id?: number | string): boolean => {
        return dataProductNameMaster.some(item =>
            item.seihin_code === code && item.seihin_id !== id
        );
    };

    useEffect(() => {
        const loading = isLoadingProducts || isLoadingColors;
        if (loading) return;
        if (productError || colorError) {
            console.error('APIエラー:', { productError, colorError });
            fallbackToMockData();
            return;
        }
        if (productData && colorData) {
            try {
                // 使用されている色IDを収集
                const usedColorIds = new Set(productData.map(p => p.seihin_color).filter(Boolean));

                // 色データを整形
                const filteredColors = colorData.filter(color => usedColorIds.has(color.color_id));
                setColorOptions(filteredColors.map(color => ({
                    color_id: color.color_id,
                    color_code: color.color_code || ''
                })));

                // 🔽 古いデータを優先してユニークにする
                const uniqueProductsMap = new Map<number | string, any>();
                productData.forEach(item => {
                    if (!uniqueProductsMap.has(item.seihin_id)) {
                        uniqueProductsMap.set(item.seihin_id, item); // 最初に見つけたものだけ保持
                    }
                });
                const uniqueProductList = Array.from(uniqueProductsMap.values());

                // 製品データを整形
                const transformedData = uniqueProductList.map(item => ({
                    seihin_id: item.seihin_id,
                    seihin_code: item.seihin_code || '',
                    seihin_name: item.seihin_name || '', // ← 加工しない
                    seihin_color: usedColorIds.has(item.seihin_color) ? item.seihin_color : null,
                    key: item.seihin_id,
                }));

                setDataProductNameMaster(transformedData);

            } catch (error) {
                console.error('データ変換エラー:', error);
                fallbackToMockData();
            }
        } else {
            fallbackToMockData();
        }
    }, [productData, colorData, isLoadingProducts, isLoadingColors, productError, colorError]);

    const fallbackToMockData = () => {
        const mockColorOptions = [
            { color_id: 1, color_code: 'FF0000' },
            { color_id: 2, color_code: '00FF00' },
            { color_id: 3, color_code: '0000FF' },
            { color_id: 4, color_code: 'FFFF00' },
            { color_id: 5, color_code: '00BFFF' }
        ];
        setColorOptions(mockColorOptions);
        const mockProductData = generateMockProductNameMasterData(10);
        setDataProductNameMaster(mockProductData);
    };

    const generateMockProductNameMasterData = (count: number = 10): DataProductNameMaster[] => {
        return Array.from({ length: count }, (_, index) => ({
            seihin_id: `${index + 1}`,
            seihin_code: `PROD-${index + 1}`,
            seihin_name: `製品名 ${index + 1}`,
            key: `${index + 1}`,
            seihin_color: (index % 5) + 1,
        }));
    };

    const handleImportCSV = (data: any) => console.log('CSVインポート', data);
    const handleExportCSV = () => console.log('CSVエクスポート');

    // データ保存処理
    const handleSaveData = async () => {
        try {
            await form.validateFields();
        } catch (validationError) {
            console.warn("バリデーションエラー:", validationError);
            setMessage("入力に不備があります");
            setStatusAPI("error");
            return;
        }
        ;
        try {
            if (selectedRowKeys.length === 0) {
                //form.validateFields(); // フォームのバリデーションを実行
                setMessage('保存するデータが選択されていません');
                setStatusAPI('error');
                return;
            }

            const formValues = form.getFieldsValue(true);
            console.log('フォーム値:', formValues);

            const validProducts: any[] = [];
            const invalidKeys: (string | number)[] = [];

            selectedRowKeys.forEach(key => {
                const stringKey = String(key);
                const rowData = formValues[stringKey];

                if (!rowData) {
                    invalidKeys.push(key);
                    return;
                }

                const { seihin_code, seihin_name, seihin_color } = rowData;

                if (isDuplicateSeihinCode(seihin_code, key)) {
                    form.setFields([{
                        name: [stringKey, 'seihin_code'],
                        errors: ['同じ製品コードが既に存在します'],
                    }]);
                    invalidKeys.push(key);
                    return;
                }

                validProducts.push({
                    seihin_id: key,
                    seihin_code: seihin_code || '',
                    seihin_name: seihin_name || '',
                    seihin_color: seihin_color ?? null,
                });
            });

            if (validProducts.length === 0) {
                setMessage('フォームに有効なデータが存在しません');
                setStatusAPI('error');
                return;
            }

            const productResults = await Promise.all(
                validProducts.map(async product => {
                    const response = await fetch(ENDPOINT + 'api/shared/s_m_seihin_mst/', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(product),
                    });
                    return await response.json();
                })
            );

            const allSuccess = productResults.every(result => result.success);

            if (allSuccess && invalidKeys.length === 0) {
                setMessage('すべてのデータが正常に保存されました');
                setStatusAPI('success');
                setHasEdited(false);
                return true;
            } else {
                const failedResults = productResults.filter(r => !r.success);
                const messages = [];

                if (failedResults.length > 0) {
                    messages.push(`API保存失敗: ${failedResults.length}件`);
                }
                if (invalidKeys.length > 0) {
                    messages.push(`フォーム未入力: ${invalidKeys.join(', ')}`);
                }

                setMessage(messages.join(' / '));
                setStatusAPI('error');
                console.error('保存エラー詳細:', { failedResults, invalidKeys });

                return false;
            }
        } catch (error) {
            console.error('保存処理中に例外が発生:', error);
            setMessage('保存処理中にエラーが発生しました');
            setStatusAPI('error');
        }
    };

    // 製品更新処理
    const handleUpdateData = async () => {
        try {
            await form.validateFields();
        } catch (validationError) {
            console.warn("バリデーションエラー:", validationError);
            setMessage("入力に不備があります");
            setStatusAPI("error");
            return;
        }
        ;
        try {
            if (selectedRowKeys.length === 0) {
                setMessage('更新するデータが選択されていません');
                setStatusAPI('error');
                return;
            }

            const formValues = form.getFieldsValue(true);
            console.log('フォーム値:', formValues);

            const validUpdates: any[] = [];
            const invalidKeys: (string | number)[] = [];

            selectedRowKeys.forEach(key => {
                const stringKey = String(key);
                const rowData = formValues[stringKey];

                // 編集されていない or フォームに存在しない → スキップ
                if (!rowData || !productEdits.includes(key)) {
                    if (!rowData) invalidKeys.push(key); // エラーメッセージ用
                    return;
                }

                const { seihin_code, seihin_name, seihin_color } = rowData;

                if (isDuplicateSeihinCode(seihin_code, key)) {
                    form.setFields([{
                        name: [stringKey, 'seihin_code'],
                        errors: ['同じ製品コードが既に存在します'],
                    }]);
                    invalidKeys.push(key);
                    return;
                }

                validUpdates.push({
                    seihin_id: key,
                    seihin_code: seihin_code || '',
                    seihin_name: seihin_name || '',
                    seihin_color: seihin_color ?? null,
                });
            });

            if (validUpdates.length === 0) {
                setMessage('更新対象の有効なデータが存在しません');
                setStatusAPI('error');
                return;
            }

            const updateResults = await Promise.all(
                validUpdates.map(async product => {
                    const response = await fetch(ENDPOINT + 'api/shared/s_m_seihin_mst/', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(product),
                    });
                    return await response.json();
                })
            );

            const allSuccess = updateResults.every(result => result.success);

            if (allSuccess && invalidKeys.length === 0) {
                setMessage('すべてのデータが正常に更新されました');
                setStatusAPI('success');
                setHasEdited(false);

                return true;
            } else {
                const failedResults = updateResults.filter(r => !r.success);
                const messages = [];

                if (failedResults.length > 0) {
                    messages.push(`API更新失敗: ${failedResults.length}件`);
                }
                if (invalidKeys.length > 0) {
                    messages.push(`フォーム未入力: ${invalidKeys.join(', ')}`);
                }

                setMessage(messages.join(' / '));
                setStatusAPI('error');
                console.error('更新エラー詳細:', { failedResults, invalidKeys });

                return false;
            }

        } catch (error) {
            console.error('更新処理中に例外が発生:', error);
            setMessage('更新処理中にエラーが発生しました');
            setStatusAPI('error');
        }
    };

    // 製品削除処理
    // const handleDeleteProduct = async () => { };
    const handleDeleteProduct = async () => {
        try {
            if (selectedRowKeys.length === 0) {
                setMessage('削除するデータが選択されていません');
                setStatusAPI('error');
                return;
            }

            const deleteResults = await Promise.all(
                selectedRowKeys.map(async (id) => {
                    const response = await fetch(ENDPOINT + 'api/shared/s_m_seihin_mst/', {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ seihin_id: id }), // ← 単一削除想定
                    });
                    return await response.json();
                })
            );

            const allSuccess = deleteResults.every(result => result.success);

            if (allSuccess) {
                setMessage('選択されたデータを正常に削除しました');
                setStatusAPI('success');

                // UIから削除する（任意）
                setDataProductNameMaster(prev =>
                    prev.filter(item => !selectedRowKeys.includes(item.seihin_id))
                );
                setSelectedRowKeys([]);
                setHasEdited(false);

                return true;
            } else {
                const failed = deleteResults.filter(r => !r.success);
                setMessage(`削除に失敗したデータが ${failed.length} 件あります`);
                setStatusAPI('error');
                console.error('削除失敗詳細:', failed);

                return false;
            }
        } catch (error) {
            console.error('削除中に例外が発生:', error);
            setMessage('削除処理中にエラーが発生しました');
            setStatusAPI('error');
        }
    };

    const handleSetProductEdits = (edits: any) => setProductEdits(edits);
    const handleSearchProduct = () => console.log('検索実行');

    if (isLoadingProducts || isLoadingColors) {
        return <div>データを読み込み中...</div>;
    }

    return (
        <ProductNameMaster
            form={form}
            textSearch={textSearch}
            colorSearch={colorSearch}
            setTextSearch={setTextSearch}
            setColorSearch={setColorSearch}
            dataSource={dataProductNameMaster}
            colorSource={colorOptions}
            addNewRowTable={handleAddNewRowTable}
            importCSV={handleImportCSV}
            exportCSV={handleExportCSV}
            setProductEdits={handleSetProductEdits}
            handleSearchProduct={handleSearchProduct}
            selectedRowKeys={selectedRowKeys}
            setSelectedRowKeys={setSelectedRowKeys}
            selectAll={selectAll}
            setSelectAll={setSelectAll}
            DeleteProduct={handleDeleteProduct}
            saveData={handleSaveData}
            updateData={handleUpdateData}
            hasEdited={hasEdited}
            onScroll={() => console.log('スクロール')}
            message={message}
            status={statusAPI}
        />
    );
};

export default Page;
