import { s_m_befaft_groupFindByIdRequestDto, s_m_befaft_groupFindByIdResponseDto } from "./s_m_befaft_groupFindByIdDto";
import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";

export class s_m_befaft_groupFindByIdUseCase {
    constructor(private repository: s_m_befaft_groupRepository) { }

    async execute(request: s_m_befaft_groupFindByIdRequestDto): Promise<s_m_befaft_groupFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.befaft_group_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.befaft_group_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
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
