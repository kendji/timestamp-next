// app/api/users/create/route.ts を新たに作成
import { NextResponse } from "next/server";
import { s_m_user_mstCreateController } from '@/app/api/shared/s_m_user_mst/s_m_user_mstCreateController';

export async function POST(req: Request) {
    console.log("✅ 新エンドポイントが呼び出されました");
    try {
        const body = await req.json();
        console.log("受信したデータ:", body);
        // データの保存処理
        const result = await s_m_user_mstCreateController(body);
        return NextResponse.json({ success: true, data: result }, { status: 200 });
    } catch (error) {
        console.error('🚨 API Error:', error);
        return NextResponse.json(
            { success: false, error: `Failed to create user: ${error}` },
            { status: 500 }
        );
    }
}