import { s_m_user_mstCreateRequestDto, s_m_user_mstCreateResponseDto } from "./CreateDto";
import { s_m_user_mstRepository } from "./s_m_user_mstRepository";

export class s_m_user_mstCreateUseCase {
    constructor(private repository: s_m_user_mstRepository) { }

    async execute(request: s_m_user_mstCreateRequestDto): Promise<s_m_user_mstCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。");
        const result = await this.repository.create(request);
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