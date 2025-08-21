import { s_m_konsai_group_syosaiCreateRequestDto, s_m_konsai_group_syosaiCreateResponseDto } from "./s_m_konsai_group_syosaiCreateDto";
import { s_m_konsai_group_syosaiRepository } from "./s_m_konsai_group_syosaiRepository";

export class s_m_konsai_group_syosaiCreateUseCase {
    constructor(private repository: s_m_konsai_group_syosaiRepository) { }
    async execute(request: s_m_konsai_group_syosaiCreateRequestDto): Promise<s_m_konsai_group_syosaiCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.konasai_group_set_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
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