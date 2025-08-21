import { s_m_cool_day_mstRepository } from "./s_m_cool_day_mstRepository";
import { s_m_cool_day_mstUpdateRequestDto, s_m_cool_day_mstUpdateResponseDto } from "./s_m_cool_day_mstUpdateDto";

export class s_m_cool_day_mstUpdateUseCase {
    constructor(private repository: s_m_cool_day_mstRepository) { }

    async execute(request: s_m_cool_day_mstUpdateRequestDto): Promise<s_m_cool_day_mstUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.cool_day_id);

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
            cool_day_id: data.cool_day_id,
            day: data.day,
            default_flag: data.default_flag,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        }

    }
}