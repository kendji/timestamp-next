// 新しいファイル: /api/shared/s_m_user_mst/create/route.ts
import { NextRequest, NextResponse } from "next/server";
import { s_m_user_mstCreateController } from '@/app/api/shared/s_m_user_mst/s_m_user_mstCreateController';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        console.log("POST リクエスト受信:", body);

        const result = await s_m_user_mstCreateController(body);
        return NextResponse.json({ success: true, data: result });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ success: false, error: 'Failed to create user' }, { status: 500 });
    }
}