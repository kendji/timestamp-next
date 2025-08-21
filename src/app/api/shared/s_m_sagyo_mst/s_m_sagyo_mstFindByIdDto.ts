export interface s_m_sagyo_mstFindByIdRequestDto {
    sagyo_id: number;
}

export interface s_m_sagyo_mstFindByIdResponseDto {
    sagyo_id: number;
    sagyo_code: string; //unique制限
    sagyo_name: string;

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
