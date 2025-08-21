import { s_d_syo_koutei_sou_listDeleteRequestDto, s_d_syo_koutei_sou_listDeleteResponseDto } from "./s_d_syo_koutei_sou_listDeleteDto";
import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";

export class s_d_syo_koutei_sou_listDeleteUseCase {
    constructor(private repository: s_d_syo_koutei_sou_listRepository) { }

    async execute(request: s_d_syo_koutei_sou_listDeleteRequestDto): Promise<s_d_syo_koutei_sou_listDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_set_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            syo_koutei_set_id: request.syo_koutei_set_id,
            deleted_user: request.deleted_user || 'system'
        });

        // リポジトリからの結果を適切なレスポンス形式に変換
        if (!result || result.status === "error") {
            return {
                success: false,
                message: "削除処理中にエラーが発生しました",
                error: result?.error
            };
        }

        return {
            success: true,
            message: "データを正常に削除しました",
            data: result.data
        };
    }
}