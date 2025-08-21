// app/api/shared/s_d_achievements_gannt/all/route.ts を新規作成
import { NextRequest, NextResponse } from "next/server";
import { findAllMongoData } from "../../common/findAllMongoData";
// または適切なパスからインポート

export async function GET(req: NextRequest) {
    console.log("`GET /all` 関数が呼ばれました");

    try {
        // クエリパラメータからincludeDeletedを取得
        const url = new URL(req.url);
        const includeDeleted = url.searchParams.get('includeDeleted') === 'true';

        // MongoDB から全データを取得
        const results = await findAllMongoData("s_m_syo_koutei_group_set", includeDeleted);

        return NextResponse.json({
            status: "success",
            code: "S001",
            data: results
        });
    } catch (error) {
        console.error("予期しないエラー発生:", error);
        return NextResponse.json(
            { status: "error", code: "EX001", error: "Internal Server Error" },
            { status: 500 }
        );
    }
}