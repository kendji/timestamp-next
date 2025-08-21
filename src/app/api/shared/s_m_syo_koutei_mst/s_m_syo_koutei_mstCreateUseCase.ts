import { s_m_syo_koutei_mstCreateRequestDto, s_m_syo_koutei_mstCreateResponseDto } from "./s_m_syo_koutei_mstCreateDto";
import { s_m_syo_koutei_mstRepository } from "./s_m_syo_koutei_mstRepository";

export class s_m_syo_koutei_mstCreateUsecase {
    constructor(private readonly repository: s_m_syo_koutei_mstRepository) { }

    async execute(request: s_m_syo_koutei_mstCreateRequestDto): Promise<s_m_syo_koutei_mstCreateResponseDto | null> {
        const result = await this.repository.create(request);

        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            syo_koutei_id: data.syo_koutei_id,
            koutei_id: data.koutei_id,
            syo_koutei_code: data.syo_koutei_code,
            syo_koutei_name: data.syo_koutei_name,
            main_sub: data.main_sub,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}