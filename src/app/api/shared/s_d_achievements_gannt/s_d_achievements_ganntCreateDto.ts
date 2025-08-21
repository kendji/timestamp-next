export interface s_d_achievements_ganntCreateRequestDto {
    achievements_gannt_id: number,
    kouteihyo_id: number,
    syo_koutei_group_id: number,
    proc_from: Date,
    proc_to: Date,
    proc_syohin_su: number,
}

export interface s_d_achievements_ganntCreateResponseDto {
    achievements_gannt_id: number,
    kouteihyo_id: number,
    syo_koutei_group_id: number,
    proc_from: Date,
    proc_to: Date,
    proc_syohin_su: number,

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
