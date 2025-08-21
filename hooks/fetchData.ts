import { ENDPOINT } from "@/app/api/shared/common/ENDPOINT";

// apiClient.ts - 共通API呼び出し処理
const endpoint: string = ENDPOINT + "api/shared";

// リトライに関する設定
const MAX_RETRY_COUNT = 3;
const RETRY_DELAY_MS = 500; // ミリ秒単位

// 指定時間待機するユーティリティ関数
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchData = async (masterName: string, id: string, usePath?: string) => {
    console.log("fetchData関数が呼ばれました", { masterName, id, usePath });

    // カスタムパスが提供されている場合はそれを使用、そうでなければデフォルトパスを構築
    const url = usePath
        ? `${endpoint}${usePath}`
        : `${endpoint}/${masterName}/?id=${id}`;

    let retryCount = 0;

    while (retryCount <= MAX_RETRY_COUNT) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }

            const result = await response.json();
            if (result.status !== "success") {
                throw new Error(`API returned error status: ${result.status}`);
            }

            return result.data;
        } catch (error) {
            if (retryCount === MAX_RETRY_COUNT) {
                console.error(`Error fetching data from ${url} after ${MAX_RETRY_COUNT} retries:`, error);
                throw error; // 最大リトライ回数に達したらエラーを上位に伝播
            }

            // リトライカウントを増やして再試行
            retryCount++;
            console.warn(`Retry attempt ${retryCount}/${MAX_RETRY_COUNT} for ${url} after error: ${error}`);

            // 待機してから次のリトライ（指数バックオフを適用するとさらに良い）
            await sleep(RETRY_DELAY_MS * retryCount);
        }
    }

    // ここに到達することはないはずだが、TypeScriptの型チェックを満たすため
    throw new Error("Unexpected end of fetchData");
};