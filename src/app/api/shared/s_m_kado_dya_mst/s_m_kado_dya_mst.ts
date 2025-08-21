import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_kado_dya_mstInterface } from "./s_m_kado_dya_mstInterface";

export class s_m_kado_dya_mst implements s_m_kado_dya_mstInterface, CommonColumnInterface {
    constructor(
        private readonly _kado_dya_id: number,
        private readonly _han_id: number,
        private readonly _day: Date,
        private readonly _han_flag: boolean,
        private readonly _default_flag: boolean,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get kado_dya_id() { return this._kado_dya_id }
    get han_id() { return this._han_id }
    get day() { return this._day }
    get han_flag() { return this._han_flag }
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