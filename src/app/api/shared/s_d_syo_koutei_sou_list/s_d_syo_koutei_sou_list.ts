import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_d_syo_koutei_sou_listInterface } from "./s_d_syo_koutei_sou_listInterface";

export class s_d_syo_koutei_sou_list implements s_d_syo_koutei_sou_listInterface, CommonColumnInterface {
    constructor(
        private readonly _syo_koutei_set_id: number,
        private readonly _syo_koutei_group_id: number,
        private readonly _sagyo_id: number,
        private readonly _souchi_id: number,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get syo_koutei_set_id() { return this._syo_koutei_set_id }
    get syo_koutei_group_id() { return this._syo_koutei_group_id }
    get sagyo_id() { return this._sagyo_id }
    get souchi_id() { return this._souchi_id }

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