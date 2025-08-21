import { s_m_koutei_setCreateRequestDto, s_m_koutei_setCreateResponseDto } from "./s_m_koutei_setCreateDto";
import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";


export class s_m_koutei_setCreateUseCase {
    constructor(private repository: s_m_koutei_setRepository) { }

    async execute(request: s_m_koutei_setCreateRequestDto): Promise<s_m_koutei_setCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.koutei_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            koutei_set_id: data.koutei_set_id,
            seihin_id: data.seihin_id,
            koutei_id: data.koutei_id,
            koutei_jinjo: data.koutei_jinjo,
            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}