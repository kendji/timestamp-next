// // import { s_m_koutei_setFindByIdRequestDto, s_m_koutei_setFindByIdResponseDto } from "./tmpFindByIdDto";
// // import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";

// export class FindByIdUseCase {
//     constructor(private repository: Repository) { }

//     async execute(request: FindByIdRequestDto): Promise<FindByIdResponseDto | null> {
//         console.log(" `usecase.execute()` が呼ばれました。ID:", request.id);

//         // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
//         const result = await this.repository.findById(request.id);
//         console.log("`repository.findById()` の結果:", result);

//         // エラーハンドリング
//         if (!result || result.status === "error" || !result.data) {
//             console.log("データが見つかりませんでした。");
//             return null;
//         }

//         const data = result.data; // ここで `data` を取得

//         return {
//             koutei_set_id: data.koutei_set_id,
//             seihin_id: data.seihin_id,
//             koutei_id: data.koutei_id,
//             koutei_jinjo: data.koutei_jinjo,

//             deletedFlag: data.deletedFlag,
//             createdAt: data.createdAt,
//             create_user: data.create_user,
//             updata_ata: data.updata_ata,
//             update_user: data.update_user,
//             yobi: data.yobi
//         };
//     }
// }
