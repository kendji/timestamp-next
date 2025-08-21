export interface s_m_role_mstDeleteRequestDto {
    role_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_role_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}