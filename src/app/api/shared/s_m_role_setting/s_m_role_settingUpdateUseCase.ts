import { s_m_role_settingRepository } from "./s_m_role_settingRepository";
import { s_m_role_settingUpdateRequestDto, s_m_role_settingUpdateResponseDto } from "./s_m_role_settingUpdateDto";

export class s_m_role_settingUpdateUseCase {
    constructor(private repository: s_m_role_settingRepository) { }

    async execute(request: s_m_role_settingUpdateRequestDto): Promise<s_m_role_settingUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.role_setting_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.update(request);
        console.log("`repository.update()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            role_setting_id: result.data.role_setting_id,
            controller: result.data.controller,
            controller_name: result.data.controller_name,
            types: result.data.types,
            deletedFlag: result.data.deletedFlag,
            createdAt: result.data.createdAt,
            create_user: result.data.create_user,
            updata_ata: result.data.updata_ata,
            update_user: result.data.update_user,
            yobi: result.data.yobi
        };

    }
}