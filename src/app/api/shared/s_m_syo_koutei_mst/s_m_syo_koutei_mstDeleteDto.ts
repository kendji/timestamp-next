export interface s_m_syo_koutei_mstDeleteRequestDto {
    syo_koutei_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_syo_koutei_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}