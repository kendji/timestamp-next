export interface s_m_koutei_setDeleteRequestDto {
    koutei_set_id: number;
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_koutei_setDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}