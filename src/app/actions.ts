'use server';

import { s_m_user_mstCreateController } from '@/app/api/shared/s_m_user_mst/s_m_user_mstCreateController';
import { s_m_user_mstCreateRequestDto } from '@/app/api/shared/s_m_user_mst/CreateDto';

export async function createUser(data: s_m_user_mstCreateRequestDto) {
    // コンソールに出力を追加
    console.log('🚨 Server Action: createUser 呼び出し開始');
    console.log('🚨 受信データ:', JSON.stringify(data, null, 2));

    try {
        // エラーハンドリングを強化
        if (!data) {
            console.error('🚨 データが空です');
            return {
                success: false,
                error: 'データが空です'
            };
        }

        // コントローラーの呼び出し
        console.log('🚨 コントローラー呼び出し前');
        const result = await s_m_user_mstCreateController(data);
        console.log('🚨 コントローラー呼び出し後, 結果:', result);

        // nullチェック
        if (result === null || result === undefined) {
            console.error('🚨 ユーザー作成結果が null または undefined でした', data);
            return {
                success: false,
                error: 'ユーザーの作成に失敗しました: 空の応答',
                data
            };
        }

        // 成功したデータを返す
        return {
            success: true,
            data: result
        };
    } catch (error) {
        console.error('🚨 Server Action エラー:', error);
        return {
            success: false,
            error: String(error),
            data
        };
    }
}