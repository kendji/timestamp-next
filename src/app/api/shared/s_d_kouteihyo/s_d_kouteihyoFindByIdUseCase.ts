// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_d_kouteihyoFindByIdRequestDto, s_d_kouteihyoFindByIdResponseDto } from "./s_d_kouteihyoFindByIdDto";
import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";

export class s_d_kouteihyoFindByIdUseCase {
    constructor(private repository: s_d_kouteihyoRepository) { }

    async execute(request: s_d_kouteihyoFindByIdRequestDto): Promise<s_d_kouteihyoFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.kouteihyo_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.kouteihyo_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            kouteihyo_id: data.kouteihyo_id,
            production_id: data.production_id,
            syo_koutei_group_id: data.syo_koutei_group_id,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
