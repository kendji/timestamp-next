export interface s_m_productionCreateRequestDto {
    production_id: number; // 連番						
    seihin_id: number; // 製品ID
    denpyo_no: string //unique						
    production_amount: number;
    min_production_amount: number;
    start_datetime: Date;			// format YYYY/MM/DD　HH:ｍｍ						
    nouki_datetime: Date;
    proc_from: Date;
    proc_to: Date;
    kado_jikangai_flag: boolean; //稼働時間外フラグ	
}

export interface s_m_productionCreateResponseDto {
    production_id: number; // 連番						
    seihin_id: number; // 製品ID
    denpyo_no: string //unique						
    production_amount: number;
    min_production_amount: number;
    start_datetime: Date;			// format YYYY/MM/DD　HH:ｍｍ						
    nouki_datetime: Date;
    proc_from: Date;
    proc_to: Date;
    kado_jikangai_flag: boolean; //稼働時間外フラグ	

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
