import { s_m_han_mstCreateRequestDto, s_m_han_mstCreateResponseDto } from "./s_m_han_mstCreateDto";
import { s_m_han_mstRepository } from "./s_m_han_mstRepository";

export class s_m_han_mstCreateUseCase {
    constructor(private repository: s_m_han_mstRepository) { }
    async execute(request: s_m_han_mstCreateRequestDto): Promise<s_m_han_mstCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.han_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            han_id: data.han_id,
            store_id: data.store_id,
            han_code: data.han_code,
            han_name: data.han_name,
            han_color: data.han_color,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}