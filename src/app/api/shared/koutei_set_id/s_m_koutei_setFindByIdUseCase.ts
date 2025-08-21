import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./s_m_koutei_setFindByIdDto";
import { s_m_koutei_setRepository } from "./s_m_koutei_setRepository";

export class s_m_koutei_setFindByIdUseCase {
    constructor(private repository: s_m_koutei_setRepository) { }

    async execute(request: s_m_koutei_setFindByIdRequestDto): Promise<s_m_koutei_setFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.koutei_set_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.koutei_set_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            koutei_set_id: data.koutei_set_id,
            seihin_id: data.seihin_id,
            koutei_id: data.koutei_id,
            koutei_jinjo: data.koutei_jinjo,
            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
