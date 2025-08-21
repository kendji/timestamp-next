// fetchAllData.ts
import { ENDPOINT } from "@/app/api/shared/common/ENDPOINT";

// 全件取得用のAPIクライアント
const endpoint: string = ENDPOINT + "api/shared";

// リトライに関する設定
const MAX_RETRY_COUNT = 3;
const RETRY_DELAY_MS = 500; // ミリ秒単位

// 指定時間待機するユーティリティ関数
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// fetchAllData.ts の修正版
export const fetchAllData = async (masterName: string) => {
    console.log("fetchAllData関数が呼ばれました", { masterName });

    // 全件取得用のURLを構築
    const url = `${endpoint}/${masterName}/all/`;

    let retryCount = 0;

    while (retryCount <= MAX_RETRY_COUNT) {
        try {
            console.log(`APIリクエスト: ${url}`);
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }

            const result = await response.json();
            console.log(`APIレスポンス (${masterName}):`, result);

            // レスポンス構造の確認と処理
            if (result.status === "error") {
                throw new Error(`API returned error: ${result.message || "Unknown error"}`);
            }

            // データ構造の確認
            if (!result.data) {
                console.warn(`APIレスポンスにデータがありません: ${masterName}`);
                return [];
            }

            // データが配列でない場合は配列に変換
            const data = Array.isArray(result.data) ? result.data : [result.data];
            return data.filter((item: any) => item != null);

        } catch (error) {
            if (retryCount === MAX_RETRY_COUNT) {
                console.error(`Error fetching all data from ${url} after ${MAX_RETRY_COUNT} retries:`, error);
                throw error;
            }

            retryCount++;
            console.warn(`Retry attempt ${retryCount}/${MAX_RETRY_COUNT} for ${url}`);
            await sleep(RETRY_DELAY_MS * retryCount);
        }
    }

    throw new Error("Unexpected end of fetchAllData");
};