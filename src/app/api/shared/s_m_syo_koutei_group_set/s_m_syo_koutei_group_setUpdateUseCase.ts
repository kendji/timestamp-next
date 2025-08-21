import { s_m_syo_koutei_group_setRepository } from "./s_m_syo_koutei_group_setRepository";
import { s_m_syo_koutei_group_setUpdateRequestDto, s_m_syo_koutei_group_setUpdateResponseDto } from "./s_m_syo_koutei_group_setUpdateDto";

export class s_m_syo_koutei_group_setUpdateUseCase {
    constructor(private repository: s_m_syo_koutei_group_setRepository) { }

    async execute(request: s_m_syo_koutei_group_setUpdateRequestDto): Promise<s_m_syo_koutei_group_setUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_group_set_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.update(request);
        console.log("`repository.update()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            syo_koutei_group_set_id: data.syo_koutei_group_set_id,
            syo_koutei_group_id: data.syo_koutei_group_id,
            syo_koutei_id: data.syo_koutei_id,
            syo_koutei_seq: data.syo_koutei_seq,
            std_proc_syohin_su: data.std_proc_syohin_su,
            min_proc_syohin_su: data.min_proc_syohin_su,
            std_proc_sokudo: data.std_proc_sokudo,
            hituyo_ninzu: data.hituyo_ninzu,
            highskill_ninzu: data.highskill_ninzu,
            post_start_bef: data.post_start_bef,
            post_start_aft: data.post_start_aft,
            post_end_bef: data.post_end_bef,
            post_end_aft: data.post_end_aft,
            staff: data.staff,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };

    }
}