import { s_m_konsai_group_syosaiDeleteRequestDto, s_m_konsai_group_syosaiDeleteResponseDto } from "./s_m_konsai_group_syosaiDeleteDto";
import { s_m_konsai_group_syosaiRepository } from "./s_m_konsai_group_syosaiRepository";

export class s_m_konsai_group_syosaiDeleteUseCase {
    constructor(private repository: s_m_konsai_group_syosaiRepository) { }

    async execute(request: s_m_konsai_group_syosaiDeleteRequestDto): Promise<s_m_konsai_group_syosaiDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.konasai_group_set_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            konasai_group_set_id: request.konasai_group_set_id,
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