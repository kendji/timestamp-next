export interface s_d_kouteihyoDeleteRequestDto {
    kouteihyo_id: number;
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_d_kouteihyoDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}