export interface s_m_befaft_groupFindByIdRequestDto {
    befaft_group_id: number;
}

export interface s_m_befaft_groupFindByIdResponseDto {
    befaft_group_id: number // 連番
    befaft_group_name: string // unique制限

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
