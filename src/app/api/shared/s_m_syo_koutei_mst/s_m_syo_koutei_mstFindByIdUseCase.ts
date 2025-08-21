// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_syo_koutei_mstFindByIdRequestDto, s_m_syo_koutei_mstFindByIdResponseDto } from "./s_m_syo_koutei_mstFindByIdDto";
import { s_m_syo_koutei_mstRepository } from "./s_m_syo_koutei_mstRepository";

export class s_m_syo_koutei_mstFindByIdUseCase {
    constructor(private repository: s_m_syo_koutei_mstRepository) { }

    async execute(request: s_m_syo_koutei_mstFindByIdRequestDto): Promise<s_m_syo_koutei_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.syo_koutei_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            syo_koutei_id: data.syo_koutei_id,
            koutei_id: data.koutei_id,
            syo_koutei_code: data.syo_koutei_code,
            syo_koutei_name: data.syo_koutei_name,
            main_sub: data.main_sub,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
