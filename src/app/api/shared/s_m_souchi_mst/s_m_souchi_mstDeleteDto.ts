
export interface s_m_souchi_mstDeleteRequestDto {
    souchi_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_souchi_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}