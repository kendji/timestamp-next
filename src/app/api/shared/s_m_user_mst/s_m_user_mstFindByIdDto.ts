export interface s_m_user_mstFindByIdRequestDto {
    user_id: number;
}

export interface s_m_user_mstFindByIdResponseDto {
    user_id: number; //連番
    han_id: number; //部門ID
    role_id: number; //権限ID
    staff_name: string; //スタッフ名
    user_name: string; //ユーザー名
    password: string; //パスワード
    kb_login_id: string; //幹部の右腕ユーザーID
    mail: string; //メールアドレス

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
