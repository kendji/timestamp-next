import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_han_mstInterface } from "./s_m_han_mstInterface";

export class s_m_han_mst implements s_m_han_mstInterface, CommonColumnInterface {
    constructor(
        private readonly _han_id: number,
        private readonly _store_id: number,
        private readonly _han_code: string,
        private readonly _han_name: string,
        private readonly _han_color: number,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get han_id() { return this._han_id }
    get store_id() { return this._store_id }
    get han_code() { return this._han_code }
    get han_name() { return this._han_name }
    get han_color() { return this._han_color }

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