import { s_m_sagyo_mstCreateRequestDto, s_m_sagyo_mstCreateResponseDto } from "./s_m_sagyo_mstCreateDto";
import { s_m_sagyo_mstRepository } from "./s_m_sagyo_mstRepository";

export class s_m_sagyo_mstCreateUsecase {
    constructor(private readonly repository: s_m_sagyo_mstRepository) { }

    async execute(request: s_m_sagyo_mstCreateRequestDto): Promise<s_m_sagyo_mstCreateResponseDto | null> {
        const result = await this.repository.create(request);

        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            sagyo_id: data.sagyo_id,
            sagyo_code: data.sagyo_code,
            sagyo_name: data.sagyo_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}