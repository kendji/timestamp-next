import { s_m_main_ganntDeleteRequestDto, s_m_main_ganntDeleteResponseDto } from "./s_m_main_ganntDeleteDto";
import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";

export class s_m_main_ganntDeleteUseCase {
    constructor(private repository: s_m_main_ganntRepository) { }

    async execute(request: s_m_main_ganntDeleteRequestDto): Promise<s_m_main_ganntDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.main_gannt_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            main_gannt_id: request.main_gannt_id,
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