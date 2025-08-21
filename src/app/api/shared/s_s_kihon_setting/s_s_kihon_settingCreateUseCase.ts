import { s_s_kihon_settingCreateRequestDto, s_s_kihon_settingCreateResponseDto } from "./s_s_kihon_settingCreateDto";
import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";

export class s_s_kihon_settingCreateUsecase {
    constructor(private readonly repository: s_s_kihon_settingRepository) { }

    async execute(request: s_s_kihon_settingCreateRequestDto): Promise<s_s_kihon_settingCreateResponseDto | null> {
        const result = await this.repository.create(request);

        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }
        const data = result.data; // ここで `data` を取得

        return {
            kihon_id: data.kihon_id,
            default_workset_id: data.default_workset_id,
            default_dai_chu_syo_kbn: data.default_dai_chu_syo_kbn,
            disp_scall_d_tani: data.disp_scall_d_tani,
            disp_scall_d_hani: data.disp_scall_d_hani,
            disp_scall_c_tani: data.disp_scall_c_tani,
            disp_scall_c_hani: data.disp_scall_c_hani,
            disp_scall_s_tani: data.disp_scall_s_tani,
            disp_scall_s_hani: data.disp_scall_s_hani,

            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}