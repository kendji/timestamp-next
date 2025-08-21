import { CommonColumnInterface } from "../entity/CommonColumnInterface";
import { s_m_role_settingInterface } from "./s_m_role_settingInterface";

enum Types {
    Immutable = 0,
    Readable = 1,
    Writable = 2
}

export class s_m_role_setting implements CommonColumnInterface, s_m_role_settingInterface {
    constructor(
        private readonly _role_setting_id: number,
        private readonly _controller: number, // 部門テーブルのID
        private readonly _controller_name: number, // unique制限
        private readonly _types: Types, // 工程名

        private _deletedFlag: boolean,
        private readonly _createdAt: Date,
        private readonly _create_user: string,
        private _updata_ata: Date,
        private _update_user: string,
        private _yobi: string
    ) { }

    // interface実装のためのgetter
    get role_setting_id() { return this._role_setting_id }
    get controller() { return this._controller }
    get controller_name() { return this._controller_name }
    get types() { return this._types }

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