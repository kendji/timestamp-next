import { s_m_befaft_groupDeleteRequestDto, s_m_befaft_groupDeleteResponseDto } from "./s_m_befaft_groupDeleteDto";
import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";

export class s_m_befaft_groupDeleteUseCase {
    constructor(private repository: s_m_befaft_groupRepository) { }

    async execute(request: s_m_befaft_groupDeleteRequestDto): Promise<s_m_befaft_groupDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.befaft_group_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            befaft_group_id: request.befaft_group_id,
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