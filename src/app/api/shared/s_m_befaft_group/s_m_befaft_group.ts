import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_befaft_groupInterface } from "./s_m_befaft_groupInterface";

export class s_m_befaft_group implements s_m_befaft_groupInterface, CommonColumnInterface {
    constructor(
        private readonly _befaft_group_id: number,
        private readonly _befaft_group_name: string,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get befaft_group_id() { return this._befaft_group_id }
    get befaft_group_name() { return this._befaft_group_name }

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