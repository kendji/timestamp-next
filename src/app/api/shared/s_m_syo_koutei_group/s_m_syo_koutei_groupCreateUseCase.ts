import { s_m_syo_koutei_groupCreateRequestDto, s_m_syo_koutei_groupCreateResponseDto } from "./s_m_syo_koutei_groupCreateDto";
import { s_m_syo_koutei_groupRepository } from "./s_m_syo_koutei_groupRepository";

export class s_m_syo_koutei_groupCreateUsecase {
    constructor(private readonly repository: s_m_syo_koutei_groupRepository) { }

    async execute(request: s_m_syo_koutei_groupCreateRequestDto): Promise<s_m_syo_koutei_groupCreateResponseDto | null> {
        const result = await this.repository.create(request);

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

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}