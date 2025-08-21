export interface s_m_befaft_group_syosaiCreateRequestDto {
    befaft_set_id: number;
    befarft_group_id: number // 準備グループ名称マスタテーブルのID
    seihi_id: number //製品名称マスタテーブルのID
    koutei_id: number // 工程名称マスタテーブルのID
    syo_koutei_id: number //小工程名称マスタテーブルのID
}

export interface s_m_befaft_group_syosaiCreateResponseDto {
    befaft_set_id: number // 連番
    befarft_group_id: number // 準備グループ名称マスタテーブルのID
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
