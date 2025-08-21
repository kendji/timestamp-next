import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setfindByIdController } from "./s_m_koutei_set_idController";

export async function GET(req: NextRequest) {
    console.log("`GET` 関数が呼ばれました");

    try {
        //　依存性あるのはここだけなので、controllerを返ればOK
        // return await findByIdController(req);
    } catch (error) {
        console.error("予期しないエラー発生:", error);
        return NextResponse.json(
            { status: "error", code: "EX001", error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
