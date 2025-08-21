import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_user_mstInterface } from "./s_m_user_mstinterface";


export class s_m_user_mst implements CommonColumnInterface, s_m_user_mstInterface {
    constructor(
        private readonly _user_id: number,
        private readonly _han_id: number,
        private readonly _role_id: number,
        private readonly _staff_name: string,
        private readonly _user_name: string,
        private readonly _password: string,
        private readonly _kb_login_id: string,
        private readonly _mail: string,

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get user_id() { return this._user_id }
    get han_id() { return this._han_id }
    get staff_name() { return this._staff_name }
    get role_id() { return this._role_id }
    get password() { return this._password }
    get user_name() { return this._user_name }
    get kb_login_id() { return this._kb_login_id }
    get mail() { return this._mail }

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