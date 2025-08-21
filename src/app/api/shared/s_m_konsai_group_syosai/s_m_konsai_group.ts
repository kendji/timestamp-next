import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_konsai_group_syosaiInterface } from "./s_m_konsai_group_syosaiInterface";

export class s_m_konsai_group_syosai implements s_m_konsai_group_syosaiInterface, CommonColumnInterface {
    constructor(
        private readonly _konasai_group_set_id: number,
        private readonly _konasai_group_id: number,
        private readonly _seihi_id: number,
        private readonly _koutei_id: number,
        private readonly _syo_koutei_id: number,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get konasai_group_set_id() { return this._konasai_group_set_id }
    get konasai_group_id() { return this._konasai_group_id }
    get seihi_id() { return this._seihi_id }
    get syo_koutei_id() { return this._syo_koutei_id }
    get koutei_id() { return this._koutei_id }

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