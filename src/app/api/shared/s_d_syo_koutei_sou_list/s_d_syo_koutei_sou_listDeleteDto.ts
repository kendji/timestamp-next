export interface s_d_syo_koutei_sou_listDeleteRequestDto {
    syo_koutei_set_id: number,
    deleted_user?: string; // オプショナル: 削除したユーザー
}

export interface s_d_syo_koutei_sou_listDeleteResponseDto {
    success: boolean;
    message: string;
    data?: any;
    error?: any;
}