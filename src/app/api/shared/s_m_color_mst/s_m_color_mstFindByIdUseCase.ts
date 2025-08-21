import { s_m_color_mstFindByIdRequestDto, s_m_color_mstFindByIdResponseDto } from "./s_m_color_mstFindByIdDto";
import { s_m_color_mstRepository } from "./s_m_color_mstRepository";

export class s_m_color_mstFindByIdUseCase {
    constructor(private repository: s_m_color_mstRepository) { }

    async execute(request: s_m_color_mstFindByIdRequestDto): Promise<s_m_color_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.color_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.color_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            color_id: data.color_id,
            color_code: data.color_code,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
