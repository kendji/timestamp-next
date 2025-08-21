import { s_m_role_mstFindByIdRequestDto, s_m_role_mstFindByIdResponseDto } from "./s_m_role_mstFindByIdDto";
import { s_m_role_mstRepository } from "./s_m_role_mstRepository";

export class s_m_role_mstFindByIdUseCase {
    constructor(private repository: s_m_role_mstRepository) { }

    async execute(request: s_m_role_mstFindByIdRequestDto): Promise<s_m_role_mstFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.role_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.role_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            role_id: data.role_id,
            role_name: data.role_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
