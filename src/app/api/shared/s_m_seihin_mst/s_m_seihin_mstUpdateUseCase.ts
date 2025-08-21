import { s_m_seihin_mstRepository } from "./s_m_seihin_mstRepository";
import { s_m_seihin_mstUpdateRequestDto, s_m_seihin_mstUpdateResponseDto } from "./s_m_seihin_mstUpdateDto";


export class s_m_seihin_mstUpdateUseCase {
    constructor(private repository: s_m_seihin_mstRepository) { }

    async execute(request: s_m_seihin_mstUpdateRequestDto): Promise<s_m_seihin_mstUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.seihin_id);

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
            seihin_id: data.seihin_id,
            seihin_code: data.seihin_code,
            seihin_name: data.seihin_name,
            seihin_color: data.seihin_color,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
