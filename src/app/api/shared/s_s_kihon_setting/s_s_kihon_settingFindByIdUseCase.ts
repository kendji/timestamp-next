import { s_s_kihon_settingFindByIdRequestDto, s_s_kihon_settingFindByIdResponseDto } from "./s_s_kihon_settingFindByIdDto";
import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";

export class s_s_kihon_settingFindByIdUseCase {
    constructor(private repository: s_s_kihon_settingRepository) { }

    async execute(request: s_s_kihon_settingFindByIdRequestDto): Promise<s_s_kihon_settingFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.kihon_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.kihon_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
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
