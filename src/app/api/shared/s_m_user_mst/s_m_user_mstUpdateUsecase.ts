import { s_m_user_mstRepository } from "./s_m_user_mstRepository";
import { s_m_user_mstUpdateRequestDto, s_m_user_mstUpdateResponseDto } from "./s_m_user_mstUpdateDto";

export class s_m_user_mstUpdateUseCase {
    constructor(private repository: s_m_user_mstRepository) { }

    async execute(request: s_m_user_mstUpdateRequestDto): Promise<s_m_user_mstUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.user_id);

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
            user_id: data.user_id,
            han_id: data.han_id,
            role_id: data.role_id,
            user_name: data.user_name,
            staff_name: data.staff_name,
            password: data.password,
            kb_login_id: data.kb_login_id,
            mail: data.mail,
            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };

    }
}