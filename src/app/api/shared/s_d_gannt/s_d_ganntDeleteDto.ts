export interface s_d_ganntDeleteRequestDto {
    gannt_id: number;
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_d_ganntDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}