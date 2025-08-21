import { s_m_cool_day_mstCreateRequestDto, s_m_cool_day_mstCreateResponseDto } from "./s_m_cool_day_mstCreateDto";
import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";

export class s_m_cool_day_mstCreateUseCase {
    constructor(private repository: s_m_cool_day_mstRepository) { }
    async execute(req: s_m_cool_day_mstCreateRequestDto): Promise<s_m_cool_day_mstCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。");
        const result = await this.repository.create(req);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            cool_day_id: data.cool_day_id,
            day: data.day,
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