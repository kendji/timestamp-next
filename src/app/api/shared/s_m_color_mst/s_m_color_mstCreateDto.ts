export interface s_m_color_mstCreateRequestDto {
    color_id: number;
    color_code: string; //カラーコード
}

export interface s_m_color_mstCreateResponseDto {
    color_id: number; // カラーID
    color_code: string; //カラーコード

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}