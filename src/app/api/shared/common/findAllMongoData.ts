import { MongoClient } from "mongodb";
import { COLLECTION_NAME, DB_NAME, MONGO_URI } from "./DBSetteing";

/**
 * 削除フラグを考慮した MongoDB 全件検索関数
 * @param masterName - マスタ名（例: "s_d_gannt"）
 * @param includeDeleted - 削除済みデータを含めるかどうか (デフォルト: false)
 * @returns マスタに属するデータの配列
 */
export async function findAllMongoData(
    masterName: string,
    includeDeleted: boolean = false
): Promise<any[]> {
    console.log("🔍 findAllMongoData() が呼ばれました:", { masterName, includeDeleted });

    const client = new MongoClient(MONGO_URI);
    try {
        await client.connect();
        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        // 検索条件を構築
        const query: any = { masterName: masterName };

        // 削除済みのデータを除外（デフォルト）
        if (!includeDeleted) {
            query[`${masterName}.deletedFlag`] = false;
        }

        // 検索実行
        const results = await collection.find(query).toArray();

        // マスタデータのみを抽出
        const extractedData = results.map(item => item[masterName]);

        console.log(`✅ 検索成功: ${extractedData.length} 件`);
        return extractedData;
    } catch (error) {
        console.error("🚨 エラー:", error);
        return [];
    } finally {
        await client.close();
    }
}