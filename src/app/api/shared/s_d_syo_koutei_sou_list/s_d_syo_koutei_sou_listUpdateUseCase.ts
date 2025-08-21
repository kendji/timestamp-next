import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";
import { s_d_syo_koutei_sou_listUpdateRequestDto, s_d_syo_koutei_sou_listUpdateResponseDto } from "./s_d_syo_koutei_sou_listUpdateDto";

export class s_d_syo_koutei_sou_listUpdateUseCase {
    constructor(private repository: s_d_syo_koutei_sou_listRepository) { }

    async execute(request: s_d_syo_koutei_sou_listUpdateRequestDto): Promise<s_d_syo_koutei_sou_listUpdateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_set_id);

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
            syo_koutei_set_id: data.syo_koutei_set_id,
            syo_koutei_group_id: data.syo_koutei_group_id,
            sagyo_id: data.sagyo_id,
            souchi_id: data.souchi_id,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}