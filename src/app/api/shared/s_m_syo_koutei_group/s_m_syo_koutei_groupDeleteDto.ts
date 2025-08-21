export interface s_m_syo_koutei_groupDeleteRequestDto {
    syo_koutei_group_id: number;
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_syo_koutei_groupDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}