import { s_m_cool_time_mstCreateRequestDto, s_m_cool_time_mstCreateResponseDto } from "./s_m_cool_time_mstCreateDto";
import { s_m_cool_time_mstRepository } from "./s_m_cool_time_mstRepository";

export class s_m_cool_time_mstCreateUsecase {
    constructor(private readonly repository: s_m_cool_time_mstRepository) {
    }

    async execute(request: s_m_cool_time_mstCreateRequestDto): Promise<s_m_cool_time_mstCreateResponseDto | null> {
        const result = await this.repository.create(request);

        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            cool_time_id: data.cool_time_id,
            cool_day_id: data.cool_day_id,
            cool_from: data.cool_from,
            cool_to: data.cool_to,
            default_flag: data.default_flag,
            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}