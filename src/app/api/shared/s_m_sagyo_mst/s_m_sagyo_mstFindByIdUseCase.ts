// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_sagyo_mstFindByIdRequestDto, s_m_sagyo_mstFindByIdResponseDto } from "./s_m_sagyo_mstFindByIdDto";
import { s_m_sagyo_mstRepository } from "./s_m_sagyo_mstRepository";

export class s_m_sagyo_mstFindByIdUseCase {
    constructor(private repository: s_m_sagyo_mstRepository) { }

    async execute(request: s_m_sagyo_mstFindByIdRequestDto): Promise<s_m_sagyo_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.sagyo_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.sagyo_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            sagyo_id: data.sagyo_id,
            sagyo_code: data.sagyo_code,
            sagyo_name: data.sagyo_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
