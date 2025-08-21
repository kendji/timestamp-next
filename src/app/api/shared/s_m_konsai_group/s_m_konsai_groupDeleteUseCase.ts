import { s_m_konsai_groupDeleteRequestDto, s_m_konsai_groupDeleteResponseDto } from "./s_m_konsai_groupDeleteDto";
import { s_m_konsai_groupRepository } from "./s_m_konsai_groupRepository";

export class s_m_konsai_groupDeleteUseCase {
    constructor(private repository: s_m_konsai_groupRepository) { }

    async execute(request: s_m_konsai_groupDeleteRequestDto): Promise<s_m_konsai_groupDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.konasai_gruop_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            konasai_gruop_id: request.konasai_gruop_id,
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