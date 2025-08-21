import { MongoClient, ReturnDocument } from "mongodb";
import { COLLECTION_NAME, DB_NAME, MONGO_URI } from "./DBSetteing";

// const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
// const DB_NAME = "my_database";
// const COLLECTION_NAME = "users"; // 共通コレクション名


async function getNextSequence(masterName: string): Promise<number> {
    const client = new MongoClient(MONGO_URI);
    try {
        await client.connect();
        const db = client.db(DB_NAME);
        const counters = db.collection("counters");

        // ここが問題: returnDocumentオプションを指定する必要がある
        const result = await counters.findOneAndUpdate(
            { _id: masterName as any },
            { $inc: { seq: 1 } },
            {
                upsert: true,
                returnDocument: ReturnDocument.AFTER // 更新後のドキュメントを返す
            }
        );

        // resultの構造が変わっているので、valueプロパティではなくdirectにアクセス
        if (!result) {
            console.error("⛔️ findOneAndUpdate に失敗しました（null）");
            throw new Error("カウンターの取得に失敗しました");
        }

        return result.seq;
    } catch (error) {
        console.error("⛔️ getNextSequence エラー:", error);
        throw error;
    } finally {
        await client.close();
    }
}

export async function createMongoData(
    req: any,
    masterName: string,
    idKey: string
): Promise<any> {
    console.log("🛠 createMongoData() が呼ばれました", req);

    // シーケンス番号を取得
    const newId = await getNextSequence(masterName);

    // 共通項目の設定
    const commonFields = {
        deletedFlag: false,
        createdAt: new Date(),
        create_user: "system",
        updata_ata: new Date(),
        update_user: "system",
        yobi: ""
    };

    // IDを設定
    req[idKey] = newId;

    // マスタ名に紐づくオブジェクトを作成
    const document = {
        masterName: masterName, // 検索用にトップレベルにも保持
        [masterName]: {
            ...req,
            ...commonFields
        }
    };

    const client = new MongoClient(MONGO_URI);
    try {
        await client.connect();
        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        const result = await collection.insertOne(document);
        console.log(`✅ 挿入成功: ${result.insertedId}`);
        return document;
    } catch (error) {
        console.error("🚨 エラー:", error);
        return null;
    } finally {
        await client.close();
    }
}