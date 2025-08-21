import { s_d_kouteihyoCreateRequestDto, s_d_kouteihyoCreateResponseDto } from "./s_d_kouteihyoCreateDto";
import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";

export class s_d_kouteihyoCreateUseCase {
    constructor(private repository: s_d_kouteihyoRepository) { }

    async execute(request: s_d_kouteihyoCreateRequestDto): Promise<s_d_kouteihyoCreateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.kouteihyo_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            kouteihyo_id: data.kouteihyo_id,
            production_id: data.production_id,
            syo_koutei_group_id: data.syo_koutei_group_id,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}