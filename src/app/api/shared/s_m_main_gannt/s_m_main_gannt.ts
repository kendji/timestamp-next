import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_main_ganntInterface } from "./s_m_main_ganntInterface";

export class s_m_main_gannt implements CommonColumnInterface, s_m_main_ganntInterface {
    constructor(
        private readonly _main_gannt_id: number,
        private readonly _syo_koutei_group_id: number, // 部門テーブルのID
        private readonly _proc_from: string, // unique制限
        private readonly _start_days: string, // 工程名
        private readonly _proc_to: string, // 工程名
        private readonly _end_days: string, // 工程名
        private readonly _std_proc_syohin_su: number, // 工程名
        private readonly _proc_time: number, // 工程名

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get main_gannt_id() { return this._main_gannt_id }
    get syo_koutei_group_id() { return this._syo_koutei_group_id }
    get proc_from() { return this._proc_from }
    get start_days() { return this._start_days }
    get proc_to() { return this._proc_to }
    get proc_time() { return this._proc_time }
    get std_proc_syohin_su() { return this._std_proc_syohin_su }
    get end_days() { return this._end_days }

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