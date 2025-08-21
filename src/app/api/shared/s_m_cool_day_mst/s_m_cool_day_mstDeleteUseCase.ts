import { s_m_cool_day_mstDeleteRequestDto, s_m_cool_day_mstDeleteResponseDto } from "./s_m_cool_day_mstDeleteDto";
import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";

export class s_m_cool_day_mstDeleteUseCase {
    constructor(private repository: s_m_cool_day_mstRepository) { }

    async execute(request: s_m_cool_day_mstDeleteRequestDto): Promise<s_m_cool_day_mstDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.cool_day_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            cool_day_id: request.cool_day_id,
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