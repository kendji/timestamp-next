import { s_d_ganntDeleteRequestDto, s_d_ganntDeleteResponseDto } from "../s_d_gannt/s_d_ganntDeleteDto";
import { s_d_ganntRepository } from "../s_d_gannt/s_d_ganntRepository";
import { s_d_kouteihyoDeleteRequestDto, s_d_kouteihyoDeleteResponseDto } from "./s_d_kouteihyoDeleteDto";
import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";

export class s_d_kouteihyoDeleteUseCase {
    constructor(private repository: s_d_kouteihyoRepository) { }

    async execute(request: s_d_kouteihyoDeleteRequestDto): Promise<s_d_kouteihyoDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.kouteihyo_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            kouteihyo_id: request.kouteihyo_id,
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