import { s_m_role_settingCreateRequestDto, s_m_role_settingCreateResponseDto } from "./s_m_role_settingCreateDto";
import { s_m_role_settingRepository } from "./s_m_role_settingRepository";


export class s_m_role_settingCreateUsecase {
    constructor(private readonly repository: s_m_role_settingRepository) { }

    async execute(request: s_m_role_settingCreateRequestDto): Promise<s_m_role_settingCreateResponseDto | null> {
        const result = await this.repository.create(request);

        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            role_setting_id: result.data.role_setting_id,
            controller: result.data.controller,
            controller_name: result.data.controller_name,
            types: result.data.types,
            deletedFlag: result.data.deletedFlag,
            createdAt: result.data.createdAt,
            create_user: result.data.create_user,
            updata_ata: result.data.updata_ata,
            update_user: result.data.update_user,
            yobi: result.data.yobi
        };
    }
}