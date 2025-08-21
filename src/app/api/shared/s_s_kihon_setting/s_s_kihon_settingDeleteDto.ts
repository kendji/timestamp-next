export interface s_s_kihon_settingDeleteRequestDto {
    kihon_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_s_kihon_settingDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}
