import { s_m_kado_time_mstCreateRequestDto, s_m_kado_time_mstCreateResponseDto } from "./s_m_kado_time_mstCreateDto";
import { s_m_kado_time_mstRepository } from "./s_m_kado_time_mstRepository";

export class s_m_kado_time_mstCreateUseCase {
    constructor(private repository: s_m_kado_time_mstRepository) { }
    async execute(request: s_m_kado_time_mstCreateRequestDto): Promise<s_m_kado_time_mstCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.kado_time_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            kado_time_id: data.kado_time_id,
            kado_day_id: data.kado_day_id,
            kado_from: data.kado_from,
            kado_to: data.kado_to,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}