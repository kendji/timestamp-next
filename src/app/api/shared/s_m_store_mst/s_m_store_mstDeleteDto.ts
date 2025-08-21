
export interface s_m_store_mstDeleteRequestDto {
    store_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_store_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}
