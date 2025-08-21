export interface s_m_store_mstUpdateRequestDto {
    store_id: number;
    store_code: string; //unique制限
    store_name: string;
}

export interface s_m_store_mstUpdateResponseDto {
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
