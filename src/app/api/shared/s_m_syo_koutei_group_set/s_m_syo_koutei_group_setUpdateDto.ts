export interface s_m_syo_koutei_group_setUpdateRequestDto {
    syo_koutei_group_set_id: number;
    syo_koutei_group_id: number; //小工程グループID						
    syo_koutei_id: number;
    syo_koutei_seq: number;
    std_proc_syohin_su: number; //基準ロット							
    min_proc_syohin_su: number; //下限ロット							
    std_proc_sokudo: number; //サイクルタイム							
    hituyo_ninzu: number; //標準処理人数							
    highskill_ninzu: number; //必要熟練者数							
    post_start_bef: number;	//後工程開始時以前_制限時間		秒単位													
    post_start_aft: number;	//後工程開始時以降_制限時間		秒単位											
    post_end_bef: number;	//後工程終了時以前_制限時間		秒単位									
    post_end_aft: number;	//後工程終了時以降_制限時間				秒単位											
    staff: number;
}

export interface s_m_syo_koutei_group_setUpdateResponseDto {
    syo_koutei_group_set_id: number; // 連番					
    syo_koutei_group_id: number; //小工程グループID						
    syo_koutei_id: number;
    syo_koutei_seq: number;
    std_proc_syohin_su: number; //基準ロット							
    min_proc_syohin_su: number; //下限ロット							
    std_proc_sokudo: number; //サイクルタイム							
    hituyo_ninzu: number; //標準処理人数							
    highskill_ninzu: number; //必要熟練者数							
    post_start_bef: number;	//後工程開始時以前_制限時間		秒単位													
    post_start_aft: number;	//後工程開始時以降_制限時間		秒単位											
    post_end_bef: number;	//後工程終了時以前_制限時間		秒単位									
    post_end_aft: number;	//後工程終了時以降_制限時間				秒単位											
    staff: number;

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
