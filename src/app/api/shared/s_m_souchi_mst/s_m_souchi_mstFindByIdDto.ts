export interface s_m_souchi_mstFindByIdRequestDto {
    souchi_id: number;
}
enum Status {
    Stop = 1,
    Operating = 2,
    Inspection = 3,
    Breakdown = 4,
}
export interface s_m_souchi_mstFindByIdResponseDto {
    souchi_id: number; //連番
    souchi_code: string; //装置コード
    souchi_name: string; //装置名
    daisu: number; //台数
    status: Status; //１:停止中/２:稼働中/３:点検中/４:故障中

    deletedFlag: boolean;
    createdAt: Date;
    create_user: string;
    updata_ata: Date;
    update_user: string;
    yobi: string;
}
