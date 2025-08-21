export interface s_m_konsai_groupCreateRequestDto {
    konasai_gruop_id: number;
    konasai_group_name: string; // unique制限
}

export interface s_m_konsai_groupCreateResponseDto {
    konasai_gruop_id: number; // 連番
    konasai_group_name: string; // unique制限

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
