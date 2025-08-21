import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_store_mstInterface } from "./s_m_store_mstInterface";


export class s_m_store_mst implements CommonColumnInterface, s_m_store_mstInterface {
    constructor(
        private readonly _store_id: number,
        private readonly _store_code: string,
        private readonly _store_name: string,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get store_id() { return this._store_id }
    get store_code() { return this._store_code }
    get store_name() { return this._store_name }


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