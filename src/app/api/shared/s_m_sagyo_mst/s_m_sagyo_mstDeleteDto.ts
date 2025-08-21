export interface s_m_sagyo_mstDeleteRequestDto {
    sagyo_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_sagyo_mstDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}