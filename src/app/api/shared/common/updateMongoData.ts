import { MongoClient } from "mongodb";
import { COLLECTION_NAME, DB_NAME, MONGO_URI } from "./DBSetteing";
// MongoDB URI とクライアント初期化
// const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
// const DB_NAME = "my_database";
// const COLLECTION_NAME = "users"; // 共通コレクション名

/**
 * 汎用的な MongoDB 更新関数
 * @param req - 更新対象のデータ（ID含む）
 * @param masterName - マスタ名（例: "s_d_gannt"）
 * @param idKey - 業務用IDのキー名（例: "gannt_id", "user_id"など）
 */
// 更新関数の例
export async function updateMongoData(
    req: any,
    masterName: string,
    idKey: string
): Promise<any> {
    console.log("🔁 updateMongoData() が呼ばれました:", req);

    const client = new MongoClient(MONGO_URI);
    try {
        await client.connect();
        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        // IDフィールドが存在するか確認
        if (!req[idKey]) {
            throw new Error(`❌ ${idKey} がリクエストに存在しません。`);
        }

        // 更新対象のフィールドを準備
        const updateData = { ...req };
        delete updateData[idKey]; // IDは更新しない

        // 更新用のオブジェクトを構築
        const updateFields: any = {};

        // 各フィールドに対して適切なパスを設定
        Object.keys(updateData).forEach(key => {
            updateFields[`${masterName}.${key}`] = updateData[key];
        });

        // 監査情報を追加
        updateFields[`${masterName}.update_at`] = new Date();
        updateFields[`${masterName}.update_user`] = req.update_user || "system";

        // 更新処理
        const result = await collection.updateOne(
            {
                masterName: masterName,
                [`${masterName}.${idKey}`]: req[idKey]
            },
            { $set: updateFields }
        );

        console.log(`✅ 更新成功: ${result.modifiedCount} 件`);

        // 更新したドキュメントを返す
        const updatedDoc = await collection.findOne({
            masterName: masterName,
            [`${masterName}.${idKey}`]: req[idKey]
        });

        return updatedDoc;
    } catch (error) {
        console.error("🚨 エラー:", error);
        return null;
    } finally {
        await client.close();
    }
}