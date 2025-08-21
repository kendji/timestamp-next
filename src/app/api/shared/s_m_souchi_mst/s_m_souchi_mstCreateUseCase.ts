import { s_m_souchi_mstCreateRequestDto, s_m_souchi_mstCreateResponseDto } from "./s_m_souchi_mstCreateDto";
import { s_m_souchi_mstRepository } from "./s_m_souchi_mstRepository";

export class s_m_souchi_mstCreateUsecase {
    constructor(private readonly repository: s_m_souchi_mstRepository) { }

    async execute(request: s_m_souchi_mstCreateRequestDto): Promise<s_m_souchi_mstCreateResponseDto | null> {
        const result = await this.repository.create(request);

        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            souchi_id: data.souchi_id,
            souchi_code: data.souchi_code,
            souchi_name: data.souchi_name,
            daisu: data.daisu,
            status: data.status,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}