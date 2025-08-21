// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_store_mstFindByIdRequestDto, s_m_store_mstFindByIdResponseDto } from "./s_m_store_mstFindByIdDto";
import { s_m_store_mstRepository } from "./s_m_store_mstRepository";

export class s_m_store_mstFindByIdUseCase {
    constructor(private repository: s_m_store_mstRepository) { }

    async execute(request: s_m_store_mstFindByIdRequestDto): Promise<s_m_store_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.store_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.store_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            store_id: data.store_id,
            store_code: data.store_code,
            store_name: data.store_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
