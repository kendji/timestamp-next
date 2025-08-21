import { NextRequest, NextResponse } from "next/server";
import { s_m_syo_koutei_group_setFindByIdUseCase } from "./s_m_syo_koutei_group_setFindByIdUseCase";
import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";
import { s_m_syo_koutei_group_settDeleteController } from "./s_m_syo_koutei_group_setDeleteController";
import { s_m_syo_koutei_group_setUpdateController } from "./s_m_syo_koutei_group_setUpdateController";
import { s_m_syo_koutei_group_setCreateController } from "./s_m_syo_koutei_group_setCreateController";
// import { s_m_koutei_setfindByIdController } from "./s_m_koutei_set_idController";

export async function GET(req: NextRequest) {
    console.log("`GET` 関数が呼ばれました");
    // リクエストのURLパラメータを取得
    const searchParams = req.nextUrl.searchParams;
    console.log("API リクエストを受信:", searchParams);

    // IDを取得して数値に変換
    const idParam = searchParams.get("id");
    const id = idParam ? parseInt(idParam, 10) : null;
    console.log("`usecase.execute()` を実行. ID:", id);

    // IDが無効な場合はエラーを返す
    if (id === null || isNaN(id)) {
        return NextResponse.json(
            { status: "error", code: "E400", error: "無効なID" },
            { status: 400 }
        );
    }

    // ユースケースの実行（IDを明示的に設定）
    const usecase = new s_m_syo_koutei_group_setFindByIdUseCase(new s_m_syo_koutei_group_setRepository());
    // 正しくリクエストオブジェクトを作成
    const response = await usecase.execute({ syo_koutei_group_set_id: id });

    if (!response) {
        return NextResponse.json(
            { status: "error", code: "ED001", error: "Data not found" },
            { status: 404 }
        );
    }

    return NextResponse.json({ status: "success", code: "S001", data: response });
}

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
        const result = await s_m_syo_koutei_group_setCreateController(body);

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
export async function PUT(req: Request) {
    console.log("✅ PUTエンドポイントが呼び出されました");
    try {
        const body = await req.json();
        console.log("更新データ:", body);

        // コントローラー経由でデータを更新
        const result = await s_m_syo_koutei_group_setUpdateController(body);

        if (!result) {
            throw new Error("更新に失敗しました");
        }

        const response = NextResponse.json({ success: true, data: result }, { status: 200 });
        Object.entries(corsHeaders).forEach(([key, value]) => {
            response.headers.set(key, value);
        });
        return response;
    } catch (error) {
        console.error('🚨 API Error:', error);
        const errorResponse = NextResponse.json(
            { success: false, error: `Failed to update record: ${error}` },
            { status: 500 }
        );
        Object.entries(corsHeaders).forEach(([key, value]) => {
            errorResponse.headers.set(key, value);
        });
        return errorResponse;
    }
}

// DELETE: データ削除処理
export async function DELETE(req: Request) {
    console.log("✅ DELETEエンドポイントが呼び出されました");
    try {
        const body = await req.json();
        console.log("削除データ:", body);

        // コントローラー経由でデータを削除
        const result = await s_m_syo_koutei_group_settDeleteController(body);

        if (!result) {
            throw new Error("削除に失敗しました");
        }

        const response = NextResponse.json({ success: true, data: result }, { status: 200 });
        Object.entries(corsHeaders).forEach(([key, value]) => {
            response.headers.set(key, value);
        });
        return response;
    } catch (error) {
        console.error('🚨 API Error:', error);
        const errorResponse = NextResponse.json(
            { success: false, error: `Failed to delete record: ${error}` },
            { status: 500 }
        );
        Object.entries(corsHeaders).forEach(([key, value]) => {
            errorResponse.headers.set(key, value);
        });
        return errorResponse;
    }
}