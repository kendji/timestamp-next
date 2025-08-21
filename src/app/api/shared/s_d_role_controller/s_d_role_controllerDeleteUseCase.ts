import { s_d_role_controllerDeleteRequestDto, s_d_role_controllerDeleteResponseDto } from "./s_d_role_controllerDeleteDto";
import { s_d_role_controllerRepository } from "./s_d_rolerRepository";

export class s_d_role_controllerDeleteUseCase {
    constructor(private repository: s_d_role_controllerRepository) { }

    async execute(request: s_d_role_controllerDeleteRequestDto): Promise<s_d_role_controllerDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.role_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            role_id: request.role_id,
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