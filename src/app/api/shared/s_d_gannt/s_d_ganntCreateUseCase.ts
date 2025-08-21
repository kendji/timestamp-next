import { s_d_ganntCreateRequestDto, s_d_ganntCreateResponseDto } from "./s_d_ganntCreateDto";
import { s_d_ganntRepository } from "./s_d_ganntRepository";

export class gannt_idCreateUseCase {
    constructor(private repository: s_d_ganntRepository) { }

    async execute(request: s_d_ganntCreateRequestDto): Promise<s_d_ganntCreateResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.gannt_id);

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
            gannt_id: data.gannt_id,
            kouteihyo_id: data.kouteihyo_id,
            proc_from: data.proc_from,
            proc_to: data.proc_to,
            keikaku_seihin_su: data.keikaku_seihin_su,
            proc_kijun_date: data.proc_kijun_date,
            lock_flag: data.lock_flag,
            souchi_sagyo_flag: data.souchi_sagyo_flag,
            souchi_id: data.souchi_id,
            souchi_over_flag: data.souchi_over_flag,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}