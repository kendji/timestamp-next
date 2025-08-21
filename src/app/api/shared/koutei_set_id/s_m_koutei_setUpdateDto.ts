export interface s_m_koutei_setUpdateRequestDto {
    koutei_set_id: number;
    seihin_id: number;
    koutei_id: number;
    koutei_jinjo: number;
}

export interface s_m_koutei_setUpdateResponseDto {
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
