export interface s_m_befaft_groupUpdateRequestDto {
    befaft_group_id: number;
    befaft_group_name: string // unique制限
}

export interface s_m_befaft_groupUpdateResponseDto {
    befaft_group_id: number // 連番
    befaft_group_name: string // unique制限

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}