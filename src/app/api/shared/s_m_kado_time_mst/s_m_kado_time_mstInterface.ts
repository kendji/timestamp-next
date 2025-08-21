export interface s_m_kado_time_mstInterface {
    kado_time_id: number; // 連番
    kado_day_id: number //稼働日付ID 稼働日付テーブルのID
    kado_from: string //着手時間
    kado_to: string //終了時間
}