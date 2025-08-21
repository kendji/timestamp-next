import { s_m_befaft_groupCreateRequestDto, s_m_befaft_groupCreateResponseDto } from "./s_m_befaft_groupCreateDto";
import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";

export class s_m_befaft_groupCreateUseCase {
    constructor(private repository: s_m_befaft_groupRepository) { }
    async execute(request: s_m_befaft_groupCreateRequestDto): Promise<s_m_befaft_groupCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.befaft_group_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            befaft_group_id: data.befaft_group_id,
            befaft_group_name: data.befaft_group_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}