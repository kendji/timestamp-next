export interface s_d_ganntUpdateRequestDto {
    gannt_id: number; // 連番							
    kouteihyo_id: number; // 工程表ID							
    proc_from: Date;
    proc_to: Date;
    keikaku_seihin_su: number;
    proc_kijun_date: Date;
    lock_flag: boolean;
    souchi_sagyo_flag: Souchi_Sagyo_Flags;
    souchi_id: number
    souchi_over_flag: boolean
}

enum Souchi_Sagyo_Flags {
    sagyou = 1,
    souchi = 2,
    both = 3
}

export interface s_d_ganntUpdateResponseDto {
    gannt_id: number; // 連番							
    kouteihyo_id: number; // 工程表ID							
    proc_from: Date;
    proc_to: Date;
    keikaku_seihin_su: number;
    proc_kijun_date: Date;
    lock_flag: boolean;
    souchi_sagyo_flag: Souchi_Sagyo_Flags;
    souchi_id: number
    souchi_over_flag: boolean
    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
