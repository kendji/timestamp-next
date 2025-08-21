export interface s_m_cool_time_mstCreateRequestDto {
    cool_time_id: number; //cool_time_id
    cool_day_id: number //クール日付テーブルのID
    cool_from: string //開始時間
    cool_to: string //終了時間
    default_flag: number //構成比率
}

export interface s_m_cool_time_mstCreateResponseDto {
    cool_time_id: number; // 連番
    cool_day_id: number //クール日付テーブルのID
    cool_from: string //開始時間
    cool_to: string //終了時間
    default_flag: number //構成比率

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
