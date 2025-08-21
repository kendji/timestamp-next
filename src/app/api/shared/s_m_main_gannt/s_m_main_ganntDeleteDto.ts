export interface s_m_main_ganntDeleteRequestDto {
    main_gannt_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_m_main_ganntDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}
