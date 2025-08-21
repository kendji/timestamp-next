import { s_m_koutei_mstRepository } from "./s_m_koutei_mstRepository";
import { s_m_koutei_mstUpdateRequestDto, s_m_koutei_mstUpdateResponseDto } from "./s_m_koutei_mstUpdateDto";

export class s_m_koutei_mstUpdateUseCase {
    constructor(private repository: s_m_koutei_mstRepository) { }

    async execute(request: s_m_koutei_mstUpdateRequestDto): Promise<s_m_koutei_mstUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.koutei_id);

        // `Update()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.update(request);
        console.log("`repository.Update()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            koutei_id: data.koutei_id,
            han_id: data.han_id,
            koutei_code: data.koutei_code,
            koutei_name: data.koutei_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
