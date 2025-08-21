// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_role_settingFindByIdRequestDto, s_m_role_settingFindByIdResponseDto } from "./s_m_role_settingFindByIdDto";
import { s_m_role_settingRepository } from "./s_m_role_settingRepository";

export class s_m_role_settingFindByIdUseCase {
    constructor(private repository: s_m_role_settingRepository) { }

    async execute(request: s_m_role_settingFindByIdRequestDto): Promise<s_m_role_settingFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.role_setting_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.role_setting_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            role_setting_id: data.role_setting_id,
            controller: data.controller,
            controller_name: data.controller_name,
            types: data.types,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
