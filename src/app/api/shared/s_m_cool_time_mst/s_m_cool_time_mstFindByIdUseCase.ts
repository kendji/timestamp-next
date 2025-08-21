import { s_m_cool_time_mstFindByIdRequestDto, s_m_cool_time_mstFindByIdResponseDto } from "./s_m_cool_time_mstFindByIdDto";
import { s_m_cool_time_mstRepository } from "./s_m_cool_time_mstRepository";

export class s_m_cool_time_mstFindByIdUseCase {
    constructor(private repository: s_m_cool_time_mstRepository) { }

    async execute(request: s_m_cool_time_mstFindByIdRequestDto): Promise<s_m_cool_time_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.cool_time_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.cool_time_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            cool_time_id: data.cool_time_id,
            cool_day_id: data.cool_day_id,
            cool_from: data.cool_from,
            cool_to: data.cool_to,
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
