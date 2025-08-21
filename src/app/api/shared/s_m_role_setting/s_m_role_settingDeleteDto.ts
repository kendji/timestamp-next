export interface s_m_role_settingDeleteRequestDto {
    role_setting_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_role_settingDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}