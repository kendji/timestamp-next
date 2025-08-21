import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";
import { s_d_achievements_ganntDeleteRequestDto, s_d_achievements_ganntDeleteResponseDto } from "./s_d_achievements_ganntDeleteDto";

export class s_d_achievements_ganntDeleteUseCase {
    constructor(private repository: s_d_achievements_ganntRepository) { }

    async execute(request: s_d_achievements_ganntDeleteRequestDto): Promise<s_d_achievements_ganntDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.achievements_gannt_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            achievements_gannt_id: request.achievements_gannt_id,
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