import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_seihin_mstinterface } from "./s_m_seihin_mstinterfaceInterface";

export class s_m_seihin_mst implements s_m_seihin_mstinterface, CommonColumnInterface {
    constructor(
        private readonly _seihin_id: number,
        private readonly _seihin_code: string,
        private readonly _seihin_name: string,
        private readonly _seihin_color: number,
        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get seihin_id() { return this._seihin_id }
    get seihin_code() { return this._seihin_code }
    get seihin_name() { return this._seihin_name }
    get seihin_color() { return this._seihin_color }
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