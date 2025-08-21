export interface s_d_syo_koutei_sou_listFindByIdRequestDto {
    syo_koutei_set_id: number;
}

export interface s_d_syo_koutei_sou_listFindByIdResponseDto {
    syo_koutei_set_id: number,
    syo_koutei_group_id: number,
    sagyo_id: number,
    souchi_id: number,

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
