export interface s_m_color_mstFindByIdRequestDto {
    color_id: number;
}

export interface s_m_color_mstFindByIdResponseDto {
    color_id: number; // カラーID
    color_code: string; //カラーコード

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
