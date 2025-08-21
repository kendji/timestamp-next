import { s_d_syo_koutei_sou_listFindByIdRequestDto, s_d_syo_koutei_sou_listFindByIdResponseDto } from "./s_d_syo_koutei_sou_listFindByIdDto";
import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";

export class s_d_syo_koutei_sou_listFindByIdUseCase {
    constructor(private repository: s_d_syo_koutei_sou_listRepository) { }

    async execute(request: s_d_syo_koutei_sou_listFindByIdRequestDto): Promise<s_d_syo_koutei_sou_listFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.syo_koutei_set_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.syo_koutei_set_id);
        console.log("`repository.findById()` の結果:", result);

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
