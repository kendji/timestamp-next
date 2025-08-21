import { DataProductNameMaster } from "@/app/(group-layout)/product-name-master/page";

/**
 * 製品データを一貫した形式に変換する関数
 * @param data 元のデータ（配列または単一オブジェクト）
 * @returns 変換された製品データの配列（各要素にkeyプロパティ追加）
 */
export const transformProductConsistance = (data: any): (DataProductNameMaster & { key: number | string })[] => {
    if (!data) {
        console.error('データがありません。テストデータを返します。');
        // テストデータを返す（型定義に合致する形式）
        const testData: DataProductNameMaster & { key: number } = {
            seihin_id: 5,
            seihin_code: 'P005',
            seihin_name: 'テスト製品A',
            seihin_color: 1,
            key: 5 // 返り値の形式に合わせてkeyを追加
        };
        return [testData];
    }

    // データが配列かどうかチェック
    const dataArray = Array.isArray(data) ? data : [data];

    // 配列の各要素に対して型チェックと変換を行う
    return dataArray.map(item => {
        // 必須プロパティの存在確認と型変換
        if (item.seihin_id === undefined || item.seihin_code === undefined) {
            throw new Error('必須プロパティ(seihin_id, seihin_code)が不足しています');
        }

        const result: DataProductNameMaster & { key: number | string } = {
            seihin_id: item.seihin_id,
            seihin_code: String(item.seihin_code),
            seihin_name: item.seihin_name !== undefined ? String(item.seihin_name) : null,
            seihin_color: item.seihin_color !== undefined ? Number(item.seihin_color) : null,
            key: item.seihin_id
        };

        return result;
    });
};