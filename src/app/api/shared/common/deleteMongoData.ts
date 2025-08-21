import { MongoClient } from "mongodb";
import { COLLECTION_NAME, DB_NAME, MONGO_URI } from "./DBSetteing";

/**
 * 汎用的な MongoDB 論理削除関数
 * @param req - 削除対象のデータ（ID含む）
 * @param masterName - マスタ名（例: "s_d_gannt"）
 * @param idKey - 業務用IDのキー名（例: "gannt_id", "user_id"など）
 */
export async function deleteMongoData(
    req: any,
    masterName: string,
    idKey: string
): Promise<any> {
    console.log("🗑️ deleteMongoData() が呼ばれました:", req);

    const client = new MongoClient(MONGO_URI);
    try {
        await client.connect();
        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        // IDフィールドが存在するか確認
        if (!req[idKey]) {
            throw new Error(`❌ ${idKey} がリクエストに存在しません。`);
        }

        // 論理削除用の更新データ
        const updateFields = {
            [`${masterName}.deletedFlag`]: true,
            [`${masterName}.deletedAt`]: new Date(),
            [`${masterName}.update_at`]: new Date(),
            [`${masterName}.update_user`]: req.deleted_user || "system"
        };

        // 更新処理（論理削除）
        const result = await collection.updateOne(
            {
                masterName: masterName,
                [`${masterName}.${idKey}`]: req[idKey]
            },
            { $set: updateFields }
        );

        if (result.matchedCount === 0) {
            console.log(`⚠️ 該当するレコードが見つかりません: ${idKey}=${req[idKey]}`);
            return null;
        }

        console.log(`✅ 論理削除成功: ${result.modifiedCount} 件`);

        // 削除したレコードを返す
        const deletedDoc = await collection.findOne({
            masterName: masterName,
            [`${masterName}.${idKey}`]: req[idKey]
        });

        return deletedDoc;
    } catch (error) {
        console.error("🚨 エラー:", error);
        return null;
    } finally {
        await client.close();
    }
}