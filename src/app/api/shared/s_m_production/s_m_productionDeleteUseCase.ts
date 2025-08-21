import { s_m_productionDeleteRequestDto, s_m_productionDeleteResponseDto } from "./s_m_productionDeleteDto";
import { s_m_productionRepository } from "./s_m_productionRepository";

export class s_m_productionDeleteUseCase {
    constructor(private repository: s_m_productionRepository) { }

    async execute(request: s_m_productionDeleteRequestDto): Promise<s_m_productionDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.production_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            production_id: request.production_id,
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