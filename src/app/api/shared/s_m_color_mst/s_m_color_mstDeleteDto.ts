export interface s_m_color_mstDeleteRequestDto {
    color_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_color_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}