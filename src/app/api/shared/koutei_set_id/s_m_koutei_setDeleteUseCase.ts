import { s_m_koutei_setDeleteRequestDto, s_m_koutei_setDeleteResponseDto } from "./s_m_koutei_setDeleteDto";
import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";
export class s_m_koutei_setDeleteUseCase {
    constructor(private repository: s_m_koutei_setRepository) { }

    async execute(request: s_m_koutei_setDeleteRequestDto): Promise<s_m_koutei_setDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.koutei_set_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            koutei_set_id: request.koutei_set_id,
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