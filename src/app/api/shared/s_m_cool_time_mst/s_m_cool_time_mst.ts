import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_cool_time_mstInterface } from "./s_m_cool_time_mstInterface";

export class s_m_cool_time_mst implements s_m_cool_time_mstInterface, CommonColumnInterface {
    constructor(
        private readonly _cool_time_id: number,
        private readonly _cool_day_id: number,
        private readonly _cool_from: string,
        private readonly _cool_to: string,
        private readonly _default_flag: number,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get cool_time_id() { return this._cool_time_id }
    get cool_day_id() { return this._cool_day_id }
    get cool_from() { return this._cool_from }
    get cool_to() { return this._cool_to }
    get default_flag() { return this._default_flag }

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