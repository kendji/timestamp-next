import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_d_kouteihyoInterface } from "./s_ｄ_kouteihyoInterface";

export class s_d_kouteihyo implements s_d_kouteihyoInterface, CommonColumnInterface {
    constructor(
        private readonly _kouteihyo_id: number,
        private readonly _production_id: number,
        private readonly _syo_koutei_group_id: number,
        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get kouteihyo_id() { return this._kouteihyo_id }
    get production_id() { return this._production_id }
    get syo_koutei_group_id() { return this._syo_koutei_group_id }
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