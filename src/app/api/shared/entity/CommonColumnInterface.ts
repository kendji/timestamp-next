export interface CommonColumnInterface {
    deletedFlag: boolean;
    createdAt: Date;   // Unixタイムスタンプ（数値）
    create_user: string; //登録者
    updata_ata: Date; //更新日時
    update_user: string; //更新者
    yobi: string; //予備
}
