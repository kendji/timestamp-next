export interface s_m_kado_dya_mstDeleteRequestDto {
    kado_dya_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_kado_dya_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}