export interface s_m_kado_dya_mstFindByIdRequestDto {
    kado_dya_id: number;
}

export interface s_m_kado_dya_mstFindByIdResponseDto {
    kado_dya_id: number; // 連番
    han_id: number //部門ID
    day: Date //稼働日付
    han_flag: boolean //部門フラグ
    default_flag: boolean //デフォルトフラグ

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
