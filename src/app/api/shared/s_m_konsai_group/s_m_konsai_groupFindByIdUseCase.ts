// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_konsai_groupFindByIdRequestDto, s_m_konsai_groupFindByIdResponseDto } from "./s_m_konsai_groupFindByIdDto";
import { s_m_konsai_groupRepository } from "./s_m_konsai_groupRepository";

export class s_m_konsai_groupFindByIdUseCase {
    constructor(private repository: s_m_konsai_groupRepository) { }

    async execute(request: s_m_konsai_groupFindByIdRequestDto): Promise<s_m_konsai_groupFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.konasai_gruop_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.konasai_gruop_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            konasai_gruop_id: data.konasai_gruop_id,
            konasai_group_name: data.konasai_group_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
