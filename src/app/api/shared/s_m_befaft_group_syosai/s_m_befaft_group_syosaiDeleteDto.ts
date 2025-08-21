export interface s_m_befaft_group_syosaiDeleteRequestDto {
    befaft_set_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_befaft_group_syosaiDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}