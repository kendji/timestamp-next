// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_souchi_mstFindByIdRequestDto, s_m_souchi_mstFindByIdResponseDto } from "./s_m_souchi_mstFindByIdDto";
import { s_m_souchi_mstRepository } from "./s_m_souchi_mstRepository";

export class s_m_souchi_mstFindByIdUseCase {
    constructor(private repository: s_m_souchi_mstRepository) { }

    async execute(request: s_m_souchi_mstFindByIdRequestDto): Promise<s_m_souchi_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.souchi_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.souchi_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            souchi_id: data.souchi_id,
            souchi_code: data.souchi_code,
            souchi_name: data.souchi_name,
            daisu: data.daisu,
            status: data.status,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
