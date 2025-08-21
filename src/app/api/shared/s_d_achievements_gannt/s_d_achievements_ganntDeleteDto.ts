export interface s_d_achievements_ganntDeleteRequestDto {
    achievements_gannt_id: number;
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_d_achievements_ganntDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}