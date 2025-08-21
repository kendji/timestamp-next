export interface s_m_han_mstFindByIdRequestDto {
    han_id: number;
}

export interface s_m_han_mstFindByIdResponseDto {
    han_id: number;
    store_id: number; //店舗ID
    han_code: string; //unique
    han_name: string;
    han_color: number; //部門カラーID

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
