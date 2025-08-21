export interface s_m_role_settingFindByIdRequestDto {
    role_setting_id: number;
}

enum Types {
    Immutable = 0,
    Readable = 1,
    Writable = 2
}

export interface s_m_role_settingFindByIdResponseDto {
    role_setting_id: number; // 連番
    controller: number //権限の対象となる画面や部品の識別。webのcontroller名等でOK
    controller_name: number //権限の対象となる画面や部品の名前
    types: Types // 0:不可/1:閲覧可/2:更新可

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
