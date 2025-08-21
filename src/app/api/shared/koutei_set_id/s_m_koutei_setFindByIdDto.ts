export interface s_m_koutei_setFindByIdRequestDto {
    koutei_set_id: number;
}

export interface s_m_koutei_setFindByIdResponseDto {
    koutei_set_id: number;
    seihin_id: number;
    koutei_id: number;
    koutei_jinjo: number;
    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
