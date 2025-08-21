export interface s_m_konsai_group_syosaiDeleteRequestDto {
    konasai_group_set_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_konsai_group_syosaiDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}