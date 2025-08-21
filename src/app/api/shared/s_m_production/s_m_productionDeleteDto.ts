export interface s_m_productionDeleteRequestDto {
    production_id: number;
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_productionDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}