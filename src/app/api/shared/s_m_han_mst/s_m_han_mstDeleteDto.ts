export interface s_m_han_mstDeleteRequestDto {
    han_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_han_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}