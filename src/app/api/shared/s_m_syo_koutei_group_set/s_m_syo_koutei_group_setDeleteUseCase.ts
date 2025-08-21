import { s_m_syo_koutei_group_setDeleteRequestDto, s_m_syo_koutei_group_setDeleteResponseDto } from "./s_m_syo_koutei_group_setDeleteDto";
import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";

export class s_m_syo_koutei_group_setDeleteUseCase {
    constructor(private repository: s_m_syo_koutei_group_setRepository) { }

    async execute(request: s_m_syo_koutei_group_setDeleteRequestDto): Promise<s_m_syo_koutei_group_setDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_group_set_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            syo_koutei_group_set_id: request.syo_koutei_group_set_id,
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