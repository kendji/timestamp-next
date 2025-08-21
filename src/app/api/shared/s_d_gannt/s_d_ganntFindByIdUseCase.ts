// gannt_idFindByIdUseCase.ts の修正
import { s_d_ganntFindByIdRequestDto, s_d_ganntFindByIdResponseDto } from "./s_d_ganntByIdDto";
import { s_d_ganntRepository } from "./s_d_ganntRepository";

export class gannt_idFindByIdUseCase {
    constructor(private repository: s_d_ganntRepository) { }

    async execute(request: s_d_ganntFindByIdRequestDto): Promise<s_d_ganntFindByIdResponseDto | null> {
        // リクエストの検証を追加
        if (!request || request.gannt_id === undefined) {
            console.error("無効なリクエスト:", request);
            return null;
        }

        console.log(`usecase.execute() が呼ばれました。ID:`, request.gannt_id);

        // リポジトリから結果を取得
        const result = await this.repository.findById(request.gannt_id);
        console.log("repository.findById() の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log(`ID=${request.gannt_id} のデータが見つかりませんでした。`);
            return null;
        }

        const data = result.data;

        // 返却データの作成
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