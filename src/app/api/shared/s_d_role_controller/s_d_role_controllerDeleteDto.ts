export interface s_d_role_controllerDeleteRequestDto {
    role_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_d_role_controllerDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}