export interface s_m_main_ganntFindByIdRequestDto {
    main_gannt_id: number;
}

export interface s_m_main_ganntFindByIdResponseDto {
    main_gannt_id: number,
    syo_koutei_group_id: number, // 部門テーブルのID
    proc_from: string, // unique制限
    start_days: string, // 工程名
    proc_to: string, // 工程名
    end_days: string, // 工程名
    std_proc_syohin_su: number, // 工程名
    proc_time: number, // 工程名

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
