import { s_m_han_mstRepository } from "./s_m_han_mstRepository";
import { s_m_han_mstUpdateRequestDto, s_m_han_mstUpdateResponseDto } from "./s_m_han_mstUpdateDto";

export class s_m_han_mstUpdateUseCase {
    constructor(private repository: s_m_han_mstRepository) { }

    async execute(request: s_m_han_mstUpdateRequestDto): Promise<s_m_han_mstUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.han_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.update(request);
        console.log("`repository.update()` の結果:", result);

        // エラーハンドリング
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
        }

    }
}