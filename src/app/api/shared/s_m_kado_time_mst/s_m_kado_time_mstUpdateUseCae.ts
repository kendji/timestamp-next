import { s_m_kado_time_mstRepository } from "./s_m_kado_time_mstRepository";
import { s_m_kado_time_mstUpdateRequestDto, s_m_kado_time_mstUpdateResponseDto } from "./s_m_kado_time_mstUpdateDto";

export class s_m_kado_time_mstUpdateUseCase {
    constructor(private repository: s_m_kado_time_mstRepository) { }

    async execute(request: s_m_kado_time_mstUpdateRequestDto): Promise<s_m_kado_time_mstUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.kado_time_id);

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