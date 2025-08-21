// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_syo_koutei_groupFindByIdRequestDto, s_m_syo_koutei_groupFindByIdResponseDto } from "./s_m_syo_koutei_groupFindByIdDto";
import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";

export class s_m_syo_koutei_groupFindByIdUseCase {
    constructor(private repository: s_m_syo_koutei_groupRepository) { }

    async execute(request: s_m_syo_koutei_groupFindByIdRequestDto): Promise<s_m_syo_koutei_groupFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_group_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.syo_koutei_group_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            syo_koutei_group_id: data.syo_koutei_group_id,
            koutei_set_id: data.koutei_set_id,
            syo_koutei_group_name: data.syo_koutei_group_name,
            main_flag: data.main_flag,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
