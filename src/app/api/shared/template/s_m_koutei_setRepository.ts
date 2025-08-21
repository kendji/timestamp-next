// import { fetchRedisData } from "../common/fetchRedisData";
// import { fetchMongoData } from "../common/fetchMongoData";
// import { fetchTestData } from "../common/fetchTestData";
// // import { FindByIdResponseDto } from "./tmpFindByIdDto";
// import { STATUS_CODES } from "../common/statusCode";

// export class Repository {
//     async findById(id: number): Promise<{ status: string; code: string; data?: FindByIdResponseDto }> {
//         try {
//             // 1️⃣ まず Redis から取得
//             const redisData = await fetchRedisData(id);
//             if (redisData) {
//                 return { status: "success", code: STATUS_CODES.SUCCESS.CACHE_HIT, data: redisData };
//             }

//             // 2️⃣ Redis にデータがない場合、MongoDB を参照
//             const mongoData = await fetchMongoData(id);
//             if (mongoData) {
//                 return { status: "success", code: STATUS_CODES.SUCCESS.DB_HIT, data: mongoData };
//             }

//             // 3️⃣ それでもデータがない場合、ローカル JSON を参照 (テスト用)
//             return fetchTestData(id);
//         } catch (error) {
//             console.error("予期しないエラー:", error);
//             return { status: "error", code: STATUS_CODES.ERROR.UNEXPECTED_ERROR };
//         }
//     }
// }
