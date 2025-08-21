import { s_m_befaft_group_syosaiFindByIdRequestDto, s_m_befaft_group_syosaiFindByIdResponseDto } from "./s_m_befaft_group_syosaiFindByIdDto";
import { s_m_befaft_group_syosaiRepository } from "./s_m_befaft_group_syosaiRepository";

export class s_m_befaft_group_syosaiFindByIdUseCase {
    constructor(private repository: s_m_befaft_group_syosaiRepository) { }

    async execute(request: s_m_befaft_group_syosaiFindByIdRequestDto): Promise<s_m_befaft_group_syosaiFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.befaft_set_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.befaft_set_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            befaft_set_id: data.befaft_set_id,
            befarft_group_id: data.befarft_group_id,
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
