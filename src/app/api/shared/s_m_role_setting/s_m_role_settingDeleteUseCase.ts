import { s_m_role_settingDeleteRequestDto, s_m_role_settingDeleteResponseDto } from "./s_m_role_settingDeleteDto";
import { s_m_role_settingRepository } from "./s_m_role_settingRepository";

export class s_m_role_settingDeleteUseCase {
    constructor(private repository: s_m_role_settingRepository) { }

    async execute(request: s_m_role_settingDeleteRequestDto): Promise<s_m_role_settingDeleteResponseDto> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.role_setting_id);

        // 削除実行（リポジトリ側で存在チェックと削除済みチェックを行う）
        const result = await this.repository.delete({
            role_setting_id: request.role_setting_id,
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