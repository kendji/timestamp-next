// import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

import { s_d_achievements_ganntFindByIdRequestDto, s_d_achievements_ganntFindByIdResponseDto } from "./s_d_achievements_ganntFindByIdDto";
import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";

export class s_d_achievements_ganntFindByIdUseCase {
    constructor(private repository: s_d_achievements_ganntRepository) { }

    async execute(request: s_d_achievements_ganntFindByIdRequestDto): Promise<s_d_achievements_ganntFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.achievements_gannt_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.achievements_gannt_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            achievements_gannt_id: data.achievements_gannt_id,
            kouteihyo_id: data.kouteihyo_id,
            syo_koutei_group_id: data.syo_koutei_group_id,
            proc_from: data.proc_from,
            proc_to: data.proc_to,
            proc_syohin_su: data.proc_syohin_su,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
