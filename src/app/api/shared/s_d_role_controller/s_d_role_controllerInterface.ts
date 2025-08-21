enum Value {
    Immutable = 0,
    Readable = 1,
    Writable = 2
}

export interface s_d_role_controllerInterface {
    role_id: number; // 権限種類マスタのrole_id
    controller: number; // 権限種類設定マスタの画面部品名
    value: Value //0:不可/1:閲覧可/2:更新可
}