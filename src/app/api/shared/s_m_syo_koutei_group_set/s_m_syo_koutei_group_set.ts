import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_syo_koutei_group_setInterface } from "./s_m_syo_koutei_group_setInterface";


export class s_m_syo_koutei_group_set implements CommonColumnInterface, s_m_syo_koutei_group_setInterface {
    constructor(
        private readonly _syo_koutei_group_set_id: number,
        private readonly _syo_koutei_group_id: number,
        private readonly _syo_koutei_id: number,
        private readonly _syo_koutei_seq: number,
        private readonly _min_proc_syohin_su: number,
        private readonly _std_proc_syohin_su: number,
        private readonly _std_proc_sokudo: number,
        private readonly _hituyo_ninzu: number,
        private readonly _highskill_ninzu: number,
        private readonly _post_start_bef: number,
        private readonly _post_start_aft: number,
        private readonly _post_end_bef: number,
        private readonly _post_end_aft: number,
        private readonly _staff: number,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get syo_koutei_group_set_id() { return this._syo_koutei_group_set_id }
    get syo_koutei_group_id() { return this._syo_koutei_group_id }
    get syo_koutei_seq() { return this._syo_koutei_seq }
    get syo_koutei_id() { return this._syo_koutei_id }
    get std_proc_syohin_su() { return this._std_proc_syohin_su }
    get min_proc_syohin_su() { return this._min_proc_syohin_su }
    get std_proc_sokudo() { return this._std_proc_sokudo }
    get hituyo_ninzu() { return this._hituyo_ninzu }
    get highskill_ninzu() { return this._highskill_ninzu }
    get post_start_bef() { return this._post_start_bef }
    get post_start_aft() { return this._post_start_aft }
    get post_end_bef() { return this._post_end_bef }
    get post_end_aft() { return this._post_end_aft }
    get staff() { return this._staff }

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