import { s_d_ganntDeleteRequestDto, s_d_ganntDeleteResponseDto } from "./s_d_ganntDeleteDto";
import { s_d_ganntRepository } from "./s_d_ganntRepository";

export class gannt_idDeleteUseCase {
    constructor(private repository: s_d_ganntRepository) { }

    async execute(request: s_d_ganntDeleteRequestDto): Promise<s_d_ganntDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.gannt_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            gannt_id: request.gannt_id,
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