import { s_m_seihin_mstFindByIdRequestDto, s_m_seihin_mstFindByIdResponseDto } from "./s_m_seihin_mstFindByIdDto";
import { s_m_seihin_mstRepository } from "./s_m_seihin_mstRepository";

export class s_m_seihin_mstFindByIdUseCase {
    constructor(private repository: s_m_seihin_mstRepository) { }

    async execute(request: s_m_seihin_mstFindByIdRequestDto): Promise<s_m_seihin_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.seihin_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.seihin_id);
        console.log("`repository.findById()` の結果:", result);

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
