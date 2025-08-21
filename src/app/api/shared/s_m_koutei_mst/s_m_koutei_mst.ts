import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_koutei_mstInterface } from "./s_m_koutei_mstInterface";

export class s_m_koutei_mst implements CommonColumnInterface, s_m_koutei_mstInterface {
    constructor(
        private readonly _koutei_id: number,
        private readonly _han_id: string, // 部門テーブルのID
        private readonly _koutei_code: string, // unique制限
        private readonly _koutei_name: string, // 工程名
        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get koutei_id() { return this._koutei_id }
    get han_id() { return this._han_id }
    get koutei_code() { return this._koutei_code }
    get koutei_name() { return this._koutei_name }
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