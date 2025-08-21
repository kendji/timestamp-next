export interface s_m_seihin_mstDeleteRequestDto {
    seihin_id: number;
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_seihin_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}