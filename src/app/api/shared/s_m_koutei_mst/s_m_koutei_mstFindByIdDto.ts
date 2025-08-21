export interface s_m_koutei_mstFindByIdRequestDto {
    koutei_id: number;
}

export interface s_m_koutei_mstFindByIdResponseDto {
    koutei_id: number,
    han_id: string, // 部門テーブルのID
    koutei_code: string, // unique制限
    koutei_name: string, // 工程名

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
