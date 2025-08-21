import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_d_achievements_ganntInterface } from "./s_d_achievements_ganntInterface";

export class s_d_achievements_gannt implements s_d_achievements_ganntInterface, CommonColumnInterface {
    constructor(
        private readonly _achievements_gannt_id: number,
        private readonly _kouteihyo_id: number,
        private readonly _syo_koutei_group_id: number,
        private readonly _proc_from: Date,
        private readonly _proc_to: Date,
        private readonly _proc_syohin_su: number,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get achievements_gannt_id() { return this._achievements_gannt_id }
    get kouteihyo_id() { return this._kouteihyo_id }
    get syo_koutei_group_id() { return this._syo_koutei_group_id }
    get proc_from() { return this._proc_from }
    get proc_to() { return this._proc_to }
    get proc_syohin_su() { return this._proc_syohin_su }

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