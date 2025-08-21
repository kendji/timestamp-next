export interface s_m_konsai_group_syosaiUpdateRequestDto {
    konasai_group_set_id: number;
    konasai_group_id: number // 混載グループ名称マスタテーブルのID
    seihi_id: number //製品名称マスタテーブルのID
    koutei_id: number // 工程名称マスタテーブルのID
    syo_koutei_id: number //小工程名称マスタテーブルのID
}

export interface s_m_konsai_group_syosaiUpdateResponseDto {
    konasai_group_set_id: number // 連番
    konasai_group_id: number // 混載グループ名称マスタテーブルのID
    seihi_id: number //製品名称マスタテーブルのID
    koutei_id: number // 工程名称マスタテーブルのID
    syo_koutei_id: number //小工程名称マスタテーブルのID

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
