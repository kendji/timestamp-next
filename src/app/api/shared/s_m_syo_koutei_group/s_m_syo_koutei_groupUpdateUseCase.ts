import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";
import { s_m_syo_koutei_groupUpdateRequestDto, s_m_syo_koutei_groupUpdateResponseDto } from "./s_m_syo_koutei_groupUpdateDto";

export class s_m_syo_koutei_groupUpdateUseCase {
    constructor(private repository: s_m_syo_koutei_groupRepository) { }

    async execute(request: s_m_syo_koutei_groupUpdateRequestDto): Promise<s_m_syo_koutei_groupUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_group_id);

        // `Update()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.update(request);
        console.log("`repository.Update()` の結果:", result);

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
            deletedFlag: data.deleted_flag,
            createdAt: data.created_at,
            create_user: data.create_user,
            updata_ata: data.update_at,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
