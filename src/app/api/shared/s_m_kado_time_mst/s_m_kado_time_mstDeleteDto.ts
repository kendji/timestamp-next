export interface s_m_kado_time_mstDeleteRequestDto {
    kado_time_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_kado_time_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}