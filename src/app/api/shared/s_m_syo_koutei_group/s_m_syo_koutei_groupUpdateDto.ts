export interface s_m_syo_koutei_groupUpdateRequestDto {
    syo_koutei_group_id: number; // 連番
    koutei_set_id: number //工程セットID
    syo_koutei_group_name: string //工程グループ名
    main_flag: boolean //メインフラグ
}

export interface s_m_syo_koutei_groupUpdateResponseDto {
    syo_koutei_group_id: number; // 連番
    koutei_set_id: number //工程セットID
    syo_koutei_group_name: string //工程グループ名
    main_flag: boolean //メインフラグ

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
