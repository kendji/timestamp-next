// findMongoData.ts - 修正版
import { MongoClient } from "mongodb";
import { COLLECTION_NAME, DB_NAME, MONGO_URI } from "./DBSetteing";

/**
 * 汎用的な MongoDB データ検索関数
 * @param req - 検索条件（ID含む）
 * @param masterName - マスタ名（例: "s_d_gannt"）
 * @param idKey - 業務用IDのキー名（例: "gannt_id", "user_id"など）
 */
export async function findMongoData(
    req: any,
    masterName: string,
    idKey: string
): Promise<any> {
    console.log(`🔍 findMongoData() 呼び出し: req=${JSON.stringify(req)}, masterName=${masterName}, idKey=${idKey}`);

    const client = new MongoClient(MONGO_URI);
    try {
        await client.connect();
        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        // IDフィールドが存在するか確認
        if (req[idKey] === undefined) {
            console.error(`❌ ${idKey} がリクエストに存在しません`);
            return null;
        }

        // IDの型を適切に処理（文字列の場合は数値に変換）
        const idValue = typeof req[idKey] === 'string' ? parseInt(req[idKey], 10) : req[idKey];

        // 検索条件を構築 - findAllMongoData と一貫性を持たせる
        const query: any = {};
        query[`${masterName}.${idKey}`] = idValue;

        // 削除フラグの考慮
        if (req.includeDeleted !== true) {
            query[`${masterName}.deletedFlag`] = false;
        }

        console.log(`🔍 実行クエリ: ${JSON.stringify(query)}`);

        // 検索実行
        const result = await collection.findOne(query);

        if (!result) {
            console.log(`⚠️ ID=${idValue} のデータは見つかりませんでした`);
            return null;
        }

        console.log(`✅ ID=${idValue} のデータが見つかりました`);
        return result;
    } catch (error) {
        console.error(`🚨 MongoDB検索中のエラー:`, error);
        return null;
    } finally {
        await client.close();
    }
}