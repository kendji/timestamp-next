export interface s_d_role_controllerCreateRequestDto {
    role_id: number,
    controller: number,
    value: Value,
}

enum Value {
    Immutable = 0,
    Readable = 1,
    Writable = 2
}

export interface s_d_role_controllerCreateResponseDto {
    role_id: number,
    controller: number,
    value: Value,

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
