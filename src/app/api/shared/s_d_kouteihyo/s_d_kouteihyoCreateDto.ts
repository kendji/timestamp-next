export interface s_d_kouteihyoCreateRequestDto {
    kouteihyo_id: number; // 連番
    production_id: number; //案件テーブルのID									
    syo_koutei_group_id: number;
}

export interface s_d_kouteihyoCreateResponseDto {
    kouteihyo_id: number; // 連番
    production_id: number; //案件テーブルのID									
    syo_koutei_group_id: number;

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
