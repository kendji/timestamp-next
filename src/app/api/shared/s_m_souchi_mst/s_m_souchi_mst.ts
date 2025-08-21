import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_souchi_mstInterface } from "./s_m_souchi_mstInteface";

enum Status {
    Stop = 1,
    Operating = 2,
    Inspection = 3,
    Breakdown = 4,
}

export class s_m_souchi_mst implements CommonColumnInterface, s_m_souchi_mstInterface {
    constructor(
        private readonly _souchi_id: number,
        private readonly _souchi_code: string,
        private readonly _souchi_name: string,
        private readonly _daisu: number,
        private readonly _status: Status,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get souchi_id() { return this._souchi_id }
    get souchi_code() { return this._souchi_code }
    get daisu() { return this._daisu }
    get souchi_name() { return this._souchi_name }

    get status() { return this._status }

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