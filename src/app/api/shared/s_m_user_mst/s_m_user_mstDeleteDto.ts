export interface s_m_user_mstDeleteRequestDto {
    user_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_user_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}