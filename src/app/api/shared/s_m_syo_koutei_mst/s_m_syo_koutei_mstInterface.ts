export interface s_m_syo_koutei_mstInterface {
    syo_koutei_id: number; //連番
    koutei_id: number; //工程ID
    syo_koutei_code: string; //小工程コード
    syo_koutei_name: string; //小工程名
    main_sub: string; //b:前処理/m:メイン処理/a:後処理
}