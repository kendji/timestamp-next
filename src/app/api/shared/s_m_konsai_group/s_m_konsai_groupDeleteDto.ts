export interface s_m_konsai_groupDeleteRequestDto {
    konasai_gruop_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_konsai_groupDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}