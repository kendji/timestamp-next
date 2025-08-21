export interface s_m_sagyo_mstUpdateRequestDto {
    sagyo_id: number;
    sagyo_code: string; //unique制限
    sagyo_name: string;
}

export interface s_m_sagyo_mstUpdateResponseDto {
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
