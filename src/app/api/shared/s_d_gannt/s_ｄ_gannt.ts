import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_d_ganntInterface } from "./s_ｄ_ganntInterface";

enum Souchi_Sagyo_Flags {
    sagyou = 1,
    souchi = 2,
    both = 3
}

export class s_d_gannt implements s_d_ganntInterface, CommonColumnInterface {
    constructor(
        private readonly _gannt_id: number,
        private readonly _kouteihyo_id: number,
        private readonly _proc_from: Date,
        private readonly _proc_to: Date,
        private readonly _keikaku_seihin_su: number,
        private readonly _proc_syohin_su: number,
        private readonly _proc_kijun_date: Date,
        private readonly _lock_flag: boolean,
        private readonly _souchi_sagyo_flag: Souchi_Sagyo_Flags,
        private readonly _souchi_id: number,
        private readonly _souchi_over_flag: boolean,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get gannt_id() { return this._gannt_id }
    get kouteihyo_id() { return this._kouteihyo_id }
    get proc_from() { return this._proc_from }
    get proc_to() { return this._proc_to }
    get keikaku_seihin_su() { return this._keikaku_seihin_su }
    get proc_syohin_su() { return this._proc_syohin_su }
    get proc_kijun_date() { return this._proc_kijun_date }
    get lock_flag() { return this._lock_flag }
    get souchi_sagyo_flag() { return this._souchi_sagyo_flag }
    get souchi_id() { return this._souchi_id }
    get souchi_over_flag() { return this._souchi_over_flag }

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