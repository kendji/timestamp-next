import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_syo_koutei_mstInterface } from "./s_m_syo_koutei_mstInterface";

export class s_m_syo_koutei_mst implements s_m_syo_koutei_mstInterface, CommonColumnInterface {
    constructor(
        private readonly _syo_koutei_id: number,
        private readonly _koutei_id: number,
        private readonly _syo_koutei_code: string,
        private readonly _syo_koutei_name: string,
        private readonly _main_sub: string,
        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get syo_koutei_id() { return this._syo_koutei_id }
    get koutei_id() { return this._koutei_id }
    get syo_koutei_code() { return this._syo_koutei_code }
    get syo_koutei_name() { return this._syo_koutei_name }
    get main_sub() { return this._main_sub }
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