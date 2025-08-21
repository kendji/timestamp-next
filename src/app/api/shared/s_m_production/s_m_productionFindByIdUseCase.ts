// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_m_productionFindByIdRequestDto, s_m_productionFindByIdResponseDto } from "./s_m_productionFindByIdDto";
import { s_m_productionRepository } from "./s_m_productionRepository";

export class s_m_productionFindByIdUseCase {
    constructor(private repository: s_m_productionRepository) { }

    async execute(request: s_m_productionFindByIdRequestDto): Promise<s_m_productionFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.production_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.production_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            production_id: data.production_id,
            seihin_id: data.seihin_id,
            denpyo_no: data.denpyo_no,
            production_amount: data.production_amount,
            min_production_amount: data.min_production_amount,
            start_datetime: data.start_datetime,
            nouki_datetime: data.nouki_datetime,
            proc_from: data.proc_from,
            proc_to: data.proc_to,
            kado_jikangai_flag: data.kado_jikangai_flag,


            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
