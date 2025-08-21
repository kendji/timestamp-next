export interface s_m_koutei_setCreateRequestDto {
    koutei_set_id: number;
    seihin_id: number;
    koutei_id: number;
    koutei_jinjo: number;
}

export interface s_m_koutei_setCreateResponseDto {
    koutei_set_id: number;
    seihin_id: number;
    koutei_id: number;
    koutei_jinjo: number;
    // common
    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
