export interface s_m_befaft_groupDeleteRequestDto {
    befaft_group_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_befaft_groupDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}