import { NextRequest, NextResponse } from "next/server";
import { STATUS_CODES } from "./statusCode";

/**
 * 共通 API ハンドラ (シンプルなバリデーションに変更)
 */
export async function handleGetRequest(req: NextRequest, usecase: any) {
    console.log("API リクエストを受信:", req.nextUrl?.searchParams);

    /**
     * ID のバリデーション (Zodを使わない方法)
     */
    // NextRequest から ID を取得
    const idParam = req.nextUrl.searchParams.get("id");

    // シンプルなバリデーション
    if (!idParam) {
        console.log("無効なリクエスト: IDが指定されていません");
        return NextResponse.json(
            {
                status: "error",
                code: STATUS_CODES.ERROR.DATA_FORMAT_ERROR,
                error: "ID parameter is required"
            },
            { status: 400 }
        );
    }

    // 数値に変換できるか確認
    const id = Number(idParam);
    if (isNaN(id)) {
        console.log("無効なリクエスト: IDが数値ではありません");
        return NextResponse.json(
            {
                status: "error",
                code: STATUS_CODES.ERROR.DATA_FORMAT_ERROR,
                error: "ID must be a number"
            },
            { status: 400 }
        );
    }

    console.log("`usecase.execute()` を実行:", id);

    try {
        const response = await usecase.execute({ id });

        if (!response) {
            console.log("`usecase.execute()` のレスポンスが null:", id);
            return NextResponse.json(
                {
                    status: "error",
                    code: STATUS_CODES.ERROR.DATA_NOT_FOUND,
                    error: "Data not found"
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                status: "success",
                code: STATUS_CODES.SUCCESS.FETCH_SUCCESS,
                data: response
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("usecase.execute() でエラーが発生:", error);
        return NextResponse.json(
            {
                status: "error",
                code: STATUS_CODES.ERROR.UNEXPECTED_ERROR,
                error: "Internal server error"
            },
            { status: 500 }
        );
    }
}