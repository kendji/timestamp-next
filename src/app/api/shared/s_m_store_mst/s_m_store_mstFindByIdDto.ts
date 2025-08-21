export interface s_m_store_mstFindByIdRequestDto {
    store_id: number;
}

export interface s_m_store_mstFindByIdResponseDto {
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
