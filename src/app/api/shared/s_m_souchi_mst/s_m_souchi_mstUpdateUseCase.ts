import { s_m_souchi_mstRepository } from "./s_m_souchi_mstRepository";
import { s_m_souchi_mstUpdatedRequestDto, s_m_souchi_mstUpdatedResponseDto } from "./s_m_souchi_mstUpdateDto";

export class s_m_souchi_mstUpdateUseCase {
    constructor(private repository: s_m_souchi_mstRepository) { }

    async execute(request: s_m_souchi_mstUpdatedRequestDto): Promise<s_m_souchi_mstUpdatedResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.souchi_id);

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
            souchi_id: data.souchi_id,
            souchi_code: data.souchi_code,
            souchi_name: data.souchi_name,
            daisu: data.daisu,
            status: data.status,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };

    }
}