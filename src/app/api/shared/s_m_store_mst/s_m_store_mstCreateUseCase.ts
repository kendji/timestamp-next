import { s_m_store_mstCreateRequestDto, s_m_store_mstCreateResponseDto } from "./s_m_store_mstCreateDto";
import { s_m_store_mstRepository } from "./s_m_store_mstRepository";

export class s_m_store_mstCreateUsecase {
    constructor(private readonly repository: s_m_store_mstRepository) { }

    async execute(request: s_m_store_mstCreateRequestDto): Promise<s_m_store_mstCreateResponseDto | null> {
        const result = await this.repository.create(request);

        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            store_id: data.store_id,
            store_code: data.store_code,
            store_name: data.store_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}