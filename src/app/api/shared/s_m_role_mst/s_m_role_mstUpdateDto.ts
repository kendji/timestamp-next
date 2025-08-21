export interface s_m_role_mstUpdateRequestDto {
    role_id: number;
    role_name: string;
}

export interface s_m_role_mstUpdateResponseDto {
    role_id: number; //連番
    role_name: string;

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
