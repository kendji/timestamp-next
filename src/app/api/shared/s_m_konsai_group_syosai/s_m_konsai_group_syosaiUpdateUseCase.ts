import { s_m_konsai_group_syosaiRepository } from "./s_m_konsai_group_syosaiRepository";
import { s_m_konsai_group_syosaiUpdateRequestDto, s_m_konsai_group_syosaiUpdateResponseDto } from "./s_m_konsai_group_syosaiUpdateDto";

export class s_m_konsai_group_syosaiUpdateUseCase {
    constructor(private repository: s_m_konsai_group_syosaiRepository) { }

    async execute(request: s_m_konsai_group_syosaiUpdateRequestDto): Promise<s_m_konsai_group_syosaiUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.konasai_group_set_id);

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
            konasai_group_set_id: data.konasai_group_set_id,
            konasai_group_id: data.konasai_group_id,
            seihi_id: data.seihi_id,
            koutei_id: data.koutei_id,
            syo_koutei_id: data.syo_koutei_id,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };

    }
}