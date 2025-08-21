export interface s_m_cool_day_mstDeleteRequestDto {
    cool_day_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_cool_day_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}