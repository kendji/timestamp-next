import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_koutei_setInterface } from "./s_m_koutei_setInterface";

export class s_m_koutei_set implements s_m_koutei_setInterface, CommonColumnInterface {
    constructor(
        private readonly _koutei_set_id: number,
        private readonly _seihin_id: number,
        private readonly _koutei_id: number,
        private readonly _koutei_jinjo: number,
        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get koutei_set_id() { return this._koutei_set_id }
    get seihin_id() { return this._seihin_id }
    get koutei_id() { return this._koutei_id }
    get koutei_jinjo() { return this._koutei_jinjo }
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