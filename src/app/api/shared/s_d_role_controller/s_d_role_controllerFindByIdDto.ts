export interface s_d_role_controllerFindByIdRequestDto {
    role_id: number;
}

enum Value {
    Immutable = 0,
    Readable = 1,
    Writable = 2
}

export interface s_d_role_controllerFindByIdResponseDto {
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
