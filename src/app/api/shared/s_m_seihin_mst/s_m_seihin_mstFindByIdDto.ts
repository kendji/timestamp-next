export interface s_m_seihin_mstFindByIdRequestDto {
    seihin_id: number;
}

export interface s_m_seihin_mstFindByIdResponseDto {
    seihin_id: number; // 製品ID
    seihin_code: string; //製品コード
    seihin_name: string; //製品名称
    seihin_color: number; //製品カラーID

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
