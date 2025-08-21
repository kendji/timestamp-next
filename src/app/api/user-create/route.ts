// app/api/user-create/route.ts

import { NextResponse } from "next/server";
import { s_m_user_mstCreateController } from '@/app/api/shared/s_m_user_mst/s_m_user_mstCreateController';

// CORS用の共通ヘッダー
const corsHeaders = {
    'Access-Control-Allow-Origin': '*', // 必要に応じて 'http://localhost:3001' に制限してもOK
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
};

// OPTIONS: プリフライトリクエストへの応答
export async function OPTIONS() {
    return new NextResponse(null, {
        status: 204,
        headers: corsHeaders,
    });
}

// POST: データ受信処理
export async function POST(req: Request) {
    console.log("✅ POSTエンドポイントが呼び出されました");
    try {
        const body = await req.json();
        console.log("受信したデータ:", body);

        // データの保存処理
        const result = await s_m_user_mstCreateController(body);

        const response = NextResponse.json({ success: true, data: result }, { status: 200 });
        Object.entries(corsHeaders).forEach(([key, value]) => {
            response.headers.set(key, value);
        });
        return response;
    } catch (error) {
        console.error('🚨 API Error:', error);
        const errorResponse = NextResponse.json(
            { success: false, error: `Failed to create user: ${error}` },
            { status: 500 }
        );
        Object.entries(corsHeaders).forEach(([key, value]) => {
            errorResponse.headers.set(key, value);
        });
        return errorResponse;
    }
}
