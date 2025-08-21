export interface s_s_kihon_settingUpdateRequestDto {
    kihon_id: number;
    default_workset_id: number;
    default_dai_chu_syo_kbn: string;
    disp_scall_d_tani: string;		//1か月固定										
    disp_scall_d_hani: number;
    disp_scall_c_tani: DAYS;
    disp_scall_c_hani: number;
    disp_scall_s_tani: TIMES;
    disp_scall_s_hani: number;
}
enum DAYS {
    ONEDDAY = 1,
    TWODAYS = 2,
    THREEDAYS = 3,
    ONEWEEK = 7,
}

enum TIMES {
    MIN15 = 15,
    MIN30 = 30,
    MIN60 = 60,
}

export interface s_s_kihon_settingUpdateResponseDto {
    kihon_id: number; // 連番						
    default_workset_id: number;
    default_dai_chu_syo_kbn: string;
    disp_scall_d_tani: string;		//1か月固定										
    disp_scall_d_hani: number;
    disp_scall_c_tani: DAYS;
    disp_scall_c_hani: number;
    disp_scall_s_tani: TIMES;
    disp_scall_s_hani: number;

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
