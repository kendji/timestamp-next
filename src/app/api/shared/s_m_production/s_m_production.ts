import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_productionInterface } from "./s_m_productionInterface";

export class s_m_production implements CommonColumnInterface, s_m_productionInterface {
    constructor(
        private readonly _production_id: number,
        private readonly _seihin_id: number, // 部門テーブルのID
        private readonly _denpyo_no: string, // 工程名
        private readonly _production_amount: number, // 工程名
        private readonly _min_production_amount: number, // 工程名
        private readonly _proc_from: Date, // unique制限
        private readonly _nouki_datetime: Date, // unique制限
        private readonly _start_datetime: Date, // unique制限
        private readonly _proc_to: Date, // 工程名
        private readonly _proc_time: number, // 工程名
        private readonly _kado_jikangai_flag: boolean,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get production_id() { return this._production_id }
    get seihin_id() { return this._seihin_id }
    get start_datetime() { return this._start_datetime }
    get nouki_datetime() { return this._nouki_datetime }
    get proc_from() { return this._proc_from }
    get denpyo_no() { return this._denpyo_no }
    get proc_to() { return this._proc_to }
    get proc_time() { return this._proc_time }
    get min_production_amount() { return this._min_production_amount }
    get production_amount() { return this._production_amount }
    get kado_jikangai_flag() { return this._kado_jikangai_flag }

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