export interface s_m_store_mstCreateRequestDto {
    store_id: number;
    store_code: string; //unique制限
    store_name: string;
}

export interface s_m_store_mstCreateResponseDto {
    store_id: number; //連番
    store_code: string; //unique制限
    store_name: string;

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
