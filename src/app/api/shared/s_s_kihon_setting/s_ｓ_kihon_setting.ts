import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_s_kihon_settingInterface } from "./s_ｓ_kihon_settingInterface";

enum DAYS {
    ONEDDAY = 1,
    TWODAYS = 2,
    THREEDAYS = 3,
    ONEWEEK = 7,
}

enum TIMES {
    MIN15 = 15,
    MIN30 = 30,
    MIN60 = 60,
}

export class s_s_kihon_setting implements CommonColumnInterface, s_s_kihon_settingInterface {
    constructor(
        private readonly _kihon_id: number,
        private readonly _default_workset_id: number,
        private readonly _default_dai_chu_syo_kbn: string,
        private readonly _disp_scall_d_tani: string,
        private readonly _disp_scall_d_hani: number,
        private readonly _disp_scall_c_tani: DAYS,
        private readonly _disp_scall_c_hani: number,
        private readonly _disp_scall_s_tani: TIMES,
        private readonly _disp_scall_s_hani: number,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get kihon_id() { return this._kihon_id }
    get default_workset_id() { return this._default_workset_id }
    get default_dai_chu_syo_kbn() { return this._default_dai_chu_syo_kbn }
    get disp_scall_d_hani() { return this._disp_scall_d_hani }
    get disp_scall_d_tani() { return this._disp_scall_d_tani }
    get disp_scall_c_tani() { return this._disp_scall_c_tani }
    get disp_scall_c_hani() { return this._disp_scall_c_hani }
    get disp_scall_s_tani() { return this._disp_scall_s_tani }
    get disp_scall_s_hani() { return this._disp_scall_s_hani }

    get deletedFlag() { return this._deletedFlag }
    get createdAt() { return this._createdAt }
    get create_user() { return this._create_user }
    get updata_ata() { return this._updata_ata }
    get update_user() { return this._update_user }
    get yobi() { return this._yobi }

    // 更新可能なプロパティのみsetterを定義
    set deletedFlag(value: boolean) { this._deletedFlag = value }
    set update_user(value: string) { this._update_user = value }
    set updata_ata(value: Date) { this._updata_ata = value }
}