export interface s_m_syo_koutei_group_setDeleteRequestDto {
    syo_koutei_group_set_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_syo_koutei_group_setDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}