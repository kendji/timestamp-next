import { s_m_konsai_groupCreateRequestDto, s_m_konsai_groupCreateResponseDto } from "./s_m_konsai_groupCreateDto";
import { s_m_konsai_groupRepository } from "./s_m_konsai_groupRepository";

export class s_m_konsai_groupCreateUseCase {
    constructor(private repository: s_m_konsai_groupRepository) { }
    async execute(request: s_m_konsai_groupCreateRequestDto): Promise<s_m_konsai_groupCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.konasai_gruop_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            konasai_gruop_id: data.konasai_gruop_id,
            konasai_group_name: data.konasai_group_name,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}