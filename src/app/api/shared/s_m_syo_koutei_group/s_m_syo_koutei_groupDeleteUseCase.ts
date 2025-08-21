import { s_m_syo_koutei_groupDeleteRequestDto, s_m_syo_koutei_groupDeleteResponseDto } from "./s_m_syo_koutei_groupDeleteDto";
import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";

export class s_m_syo_koutei_groupDeleteUseCase {
    constructor(private repository: s_m_syo_koutei_groupRepository) { }

    async execute(request: s_m_syo_koutei_groupDeleteRequestDto): Promise<s_m_syo_koutei_groupDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_group_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            syo_koutei_group_id: request.syo_koutei_group_id,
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