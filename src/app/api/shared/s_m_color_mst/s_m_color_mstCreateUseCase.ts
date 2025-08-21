import { s_m_color_mstCreateRequestDto, s_m_color_mstCreateResponseDto } from "./s_m_color_mstCreateDto";
import { s_m_color_mstRepository } from "./s_m_color_mstRepository";

export class s_m_color_mstCreateUseCase {
    constructor(private repository: s_m_color_mstRepository) { }
    async execute(request: s_m_color_mstCreateRequestDto): Promise<s_m_color_mstCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.color_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            color_id: data.color_id,
            color_code: data.color_code,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}