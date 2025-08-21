import { s_m_main_ganntCreateRequestDto, s_m_main_ganntCreateResponseDto } from "./s_m_main_ganntCreateDto";
import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";

export class s_m_main_ganntCreateUseCase {
    constructor(private repository: s_m_main_ganntRepository) { }
    async execute(request: s_m_main_ganntCreateRequestDto): Promise<s_m_main_ganntCreateResponseDto | null> {
        console.log(" `CreateUsecase.execute()` が呼ばれました。ID:", request.main_gannt_id);
        const result = await this.repository.create(request);
        console.log("`repository.create()` の結果:", result);
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            main_gannt_id: data.main_gannt_id,
            syo_koutei_group_id: data.syo_koutei_group_id,
            proc_from: data.proc_from,
            start_days: data.start_days,
            proc_to: data.proc_to,
            end_days: data.end_days,
            std_proc_syohin_su: data.std_proc_syohin_su,
            proc_time: data.proc_time,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}