export interface s_m_role_mstFindByIdRequestDto {
    role_id: number;
}

export interface s_m_role_mstFindByIdResponseDto {
    role_id: number; //連番
    role_name: string;

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
