import fs from "fs";
import path from "path";
import { STATUS_CODES } from "./statusCode";

/**
 * ローカル JSON (test.json) からデータを取得する関数
 * @param id 取得するデータの ID
 * @returns データが見つかれば `success`、なければ `error`
 */
export function fetchTestData(id: number): { status: string; code: string; data?: any } {
    try {
        //あくまでテスト用なので、ファイルパスは固定
        const filePath = path.join(process.cwd(), "src", "app", "api", "shared", "koutei_set_id", "data", "test.json");
        console.log("📂 読み込むファイルパス:", filePath);

        if (!fs.existsSync(filePath)) {
            console.log("❌ `test.json` が見つかりません");
            return { status: "error", code: STATUS_CODES.ERROR.FILE_NOT_FOUND };
        }

        try {
            const jsonData = fs.readFileSync(filePath, "utf-8");
            console.log("📖 JSON データ:", jsonData);
            const data = JSON.parse(jsonData);

            if (data.koutei_set_id === id) {
                console.log("✅ データ取得成功:", data);
                return { status: "success", code: STATUS_CODES.SUCCESS.FETCH_SUCCESS, data };
            }

            console.log("❌ データが一致しません:", id);
            return { status: "error", code: STATUS_CODES.ERROR.DATA_NOT_FOUND };
        } catch (err) {
            console.error("🚨 ファイルの読み取りエラー:", err);
            return { status: "error", code: STATUS_CODES.ERROR.FILE_READ_ERROR };
        }
    } catch (error) {
        console.error("🚨 予期しないエラー:", error);
        return { status: "error", code: STATUS_CODES.ERROR.UNEXPECTED_ERROR };
    }
}
