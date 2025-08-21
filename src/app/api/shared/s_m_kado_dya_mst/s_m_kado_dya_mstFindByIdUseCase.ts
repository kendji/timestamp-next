import { s_m_kado_dya_mstFindByIdRequestDto, s_m_kado_dya_mstFindByIdResponseDto } from "./s_m_kado_dya_mstFindByIdDto";
import { s_m_kado_dya_mstRepository } from "./s_m_kado_dya_mstRepository";


export class s_m_kado_dya_mstFindByIdUseCase {
    constructor(private repository: s_m_kado_dya_mstRepository) { }

    async execute(request: s_m_kado_dya_mstFindByIdRequestDto): Promise<s_m_kado_dya_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.kado_dya_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.kado_dya_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            kado_dya_id: data.kado_dya_id,
            han_id: data.han_id,
            day: data.day,
            han_flag: data.han_flag,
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
