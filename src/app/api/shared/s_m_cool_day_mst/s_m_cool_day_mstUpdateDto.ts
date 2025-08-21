export interface s_m_cool_day_mstUpdateRequestDto {
    cool_day_id: number; // 連番
    day: Date[] //日付
    default_flag: boolean //デフォルト冷房温度
}

export interface s_m_cool_day_mstUpdateResponseDto {
    cool_day_id: number; // 連番
    day: Date[] //日付
    default_flag: boolean //デフォルト冷房温度

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}