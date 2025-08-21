import { s_s_kihon_settingDeleteRequestDto, s_s_kihon_settingDeleteResponseDto } from "./s_s_kihon_settingDeleteDto";
import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";

export class s_s_kihon_settingDeleteUseCase {
    constructor(private repository: s_s_kihon_settingRepository) { }

    async execute(request: s_s_kihon_settingDeleteRequestDto): Promise<s_s_kihon_settingDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.kihon_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            kihon_id: request.kihon_id,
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