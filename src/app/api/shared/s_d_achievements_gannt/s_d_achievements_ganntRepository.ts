// import { fetchRedisData } from "../common/fetchRedisData";
// import { fetchMongoData } from "../common/fetchMongoData";
// import { fetchTestData } from "../common/fetchTestData";
// import { FindByIdResponseDto } from "./tmpFindByIdDto";
import { STATUS_CODES } from "../common/statusCode";
import { s_d_achievements_ganntFindByIdResponseDto } from "./s_d_achievements_ganntFindByIdDto";
// import { s_d_achievements_ganntCreateRequestDto, s_d_achievements_ganntCreateResponseDto } from "./s_d_achievements_ganntCreateDto";
import { createMongoData } from "../common/createMongoData";
import { findMongoData } from "../common/findMongoData";
import { findAllMongoData } from "../common/findAllMongoData";
import { updateMongoData } from "../common/updateMongoData";
import { deleteMongoData } from "../common/deleteMongoData";


export class s_d_achievements_ganntRepository {
    // ID検索メソッド
    async findById(id: number): Promise<{ status: string; code: string; data?: s_d_achievements_ganntFindByIdResponseDto }> {
        try {
            // 1️⃣ まず Redis から取得 (キャッシュ機能)
            const redisData = await this.fetchRedisData(id);
            if (redisData) {
                return { status: "success", code: STATUS_CODES.SUCCESS.CACHE_HIT, data: redisData };
            }

            // 2️⃣ Redis にデータがない場合、MongoDB を参照
            const mongoData = await this.fetchMongoData(id);
            if (mongoData) {
                return { status: "success", code: STATUS_CODES.SUCCESS.DB_HIT, data: mongoData };
            }

            // 3️⃣ それでもデータがない場合、ローカル JSON を参照 (テスト用)
            return this.fetchTestData(id);
        } catch (error) {
            console.error("予期しないエラー:", error);
            return { status: "error", code: STATUS_CODES.ERROR.UNEXPECTED_ERROR };
        }
    }

    // MongoDB からデータを取得するメソッド (新仕様対応版)
    private async fetchMongoData(id: number): Promise<s_d_achievements_ganntFindByIdResponseDto | null> {
        try {
            // findMongoData関数を使用して取得
            const result = await findMongoData({ achievements_gannt_id: id }, "s_d_achievements_gannt", "achievements_gannt_id");

            if (!result) {
                return null;
            }

            // マスタ名に紐づいたデータを抽出して返す
            return result.s_d_achievements_gannt as s_d_achievements_ganntFindByIdResponseDto;
        } catch (error) {
            console.error("MongoDB取得エラー:", error);
            return null;
        }
    }

    // Redis データ取得メソッド (実際の実装に合わせて)
    private async fetchRedisData(id: number): Promise<s_d_achievements_ganntFindByIdResponseDto | null> {
        // Redis取得処理の実装
        // 未実装の場合は null を返す
        return null;
    }

    // テストデータ取得メソッド
    private async fetchTestData(id: number): Promise<{ status: string; code: string; data?: s_d_achievements_ganntFindByIdResponseDto }> {
        // テストデータの処理
        return { status: "error", code: STATUS_CODES.ERROR.DATA_NOT_FOUND };
    }

    //s_d_achievements_ganntRepository.ts に追加
    async findAll(includeDeleted: boolean = false): Promise<{ status: string; code: string; data?: any[] }> {
        try {
            // MongoDB から全データを取得（削除フラグを考慮）
            const results = await findAllMongoData("s_d_achievements_gannt", includeDeleted);

            return {
                status: "success",
                code: STATUS_CODES.SUCCESS.DB_HIT,
                data: results
            };
        } catch (error) {
            console.error("検索エラー:", error);
            return {
                status: "error",
                code: STATUS_CODES.ERROR.UNEXPECTED_ERROR
            };
        }
    }

    // 作成メソッド (新仕様対応版)
    async create(request: any): Promise<{ status: string; code: string; data?: any }> {
        try {
            const result = await createMongoData(request, "s_d_achievements_gannt", "achievements_gannt_id");

            if (result) {
                // マスタ名に紐づいたデータを返す
                return {
                    status: "success",
                    code: STATUS_CODES.SUCCESS.DB_HIT,
                    data: result.s_d_achievements_gannt
                };
            }

            return {
                status: "error",
                code: STATUS_CODES.ERROR.UNEXPECTED_ERROR
            };
        } catch (error) {
            console.error("作成エラー:", error);
            return {
                status: "error",
                code: STATUS_CODES.ERROR.UNEXPECTED_ERROR,
            };
        }
    }

    // 更新メソッド (新仕様対応版)
    async update(request: any): Promise<{ status: string; code: string; data?: any; error?: any }> {
        try {
            const result = await updateMongoData(request, "s_d_achievements_gannt", "achievements_gannt_id");

            if (result) {
                return {
                    status: "success",
                    code: STATUS_CODES.SUCCESS.DB_HIT,
                    data: result.s_d_achievements_gannt
                };
            }

            return {
                status: "error",
                code: STATUS_CODES.ERROR.DATA_NOT_FOUND,
                error: "更新対象のレコードが見つかりません"
            };
        } catch (error) {
            console.error("更新エラー:", error);
            return {
                status: "error",
                code: STATUS_CODES.ERROR.UNEXPECTED_ERROR,
                error: error
            };
        }
    }

    // 削除メソッド (新仕様対応版)
    async delete(request: any): Promise<{ status: string; code: string; data?: any; error?: any; message?: string }> {
        try {
            // まず現在のレコードを取得して削除済みかチェック
            const existingRecord = await this.findById(request.achievements_gannt_id);

            // レコードが存在しない場合
            if (!existingRecord || existingRecord.status === "error" || !existingRecord.data) {
                return {
                    status: "error",
                    code: STATUS_CODES.ERROR.DATA_NOT_FOUND,
                    message: "削除対象のデータが見つかりませんでした"
                };
            }

            // すでに削除済みの場合
            if (existingRecord.data.deletedFlag === true) {
                return {
                    status: "success",
                    code: STATUS_CODES.SUCCESS.DB_HIT,
                    message: "データは既に削除されています",
                    data: existingRecord.data
                };
            }

            // MongoDB にデータを論理削除
            const result = await deleteMongoData(request, "s_d_achievements_gannt", "achievements_gannt_id");

            if (result) {
                return {
                    status: "success",
                    code: STATUS_CODES.SUCCESS.DB_HIT,
                    data: result.s_d_achievements_gannt,
                    message: "データを正常に削除しました"
                };
            }

            return {
                status: "error",
                code: STATUS_CODES.ERROR.UNEXPECTED_ERROR,
                error: "削除処理に失敗しました"
            };
        } catch (error) {
            console.error("削除中にエラーが発生:", error);
            return {
                status: "error",
                code: STATUS_CODES.ERROR.UNEXPECTED_ERROR,
                error: error
            };
        }
    }
}
