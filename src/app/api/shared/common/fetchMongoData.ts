import { MongoClient } from "mongodb";

// 環境変数から MongoDB の URI を取得
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const client = new MongoClient(MONGO_URI);

/**
 * MongoDBからデータを取得する関数（複数件対応）
 * @param masterName 例: "s_m_syo_koutei_group"
 * @param keyName 例: "syo_koutei_group_id"
 * @param id 例: 700
 * @param singleResult 単一結果を返すかどうか (デフォルト: true)
 * @returns 検索結果データの配列/単一オブジェクト or null
 */
export async function fetchMongoData(
    masterName: string,
    keyName: string,
    id: number,
    singleResult: boolean = true
) {
    try {
        await client.connect();
        const db = client.db("test");
        const collection = db.collection("data");

        // masterName 内で keyName を ID として検索
        const query: any = {};
        query[`${masterName}.${keyName}`] = id;

        console.log(`MongoDB 検索: ${masterName} - ${keyName}: ${id}, 単一結果モード: ${singleResult}`);

        if (singleResult) {
            // 単一結果を返す
            const result = await collection.findOne(query);

            if (!result) {
                console.log(`データが見つかりませんでした: ${masterName} - ${keyName}: ${id}`);
                return null;
            }

            return result[masterName]; // マスタデータのみを返す
        } else {
            // 複数結果を返す
            const cursor = collection.find(query);
            const results = await cursor.toArray();

            if (results.length === 0) {
                console.log(`データが見つかりませんでした: ${masterName} - ${keyName}: ${id}`);
                return null;
            }

            console.log(`検索結果: ${results.length}件のデータが見つかりました`);

            // 各ドキュメントからマスターデータを抽出
            const extractedData = results.map(result => result[masterName]);

            return extractedData;
        }
    } catch (error) {
        console.error("MongoDB 取得エラー:", error);
        return null;
    } finally {
        await client.close();
    }
}

/**
 * MongoDBから複数IDに一致するデータを取得する関数
 * @param masterName 例: "s_m_syo_koutei_group"
 * @param keyName 例: "syo_koutei_group_id"
 * @param ids 例: [700, 701, 702]
 * @returns 検索結果データの配列 or null
 */
export async function fetchMongoDataByIds(
    masterName: string,
    keyName: string,
    ids: number[]
) {
    try {
        await client.connect();
        const db = client.db("test");
        const collection = db.collection("data");

        // $in 演算子を使用して複数IDに一致するドキュメントを検索
        const query: any = {};
        query[`${masterName}.${keyName}`] = { $in: ids };

        console.log(`MongoDB 検索: ${masterName} - ${keyName} in [${ids.join(', ')}]`);

        const cursor = collection.find(query);
        const results = await cursor.toArray();

        if (results.length === 0) {
            console.log(`データが見つかりませんでした: ${masterName} - ${keyName} in [${ids.join(', ')}]`);
            return null;
        }

        console.log(`検索結果: ${results.length}件のデータが見つかりました`);

        // 各ドキュメントからマスターデータを抽出
        const extractedData = results.map(result => result[masterName]);

        return extractedData;
    } catch (error) {
        console.error("MongoDB 取得エラー:", error);
        return null;
    } finally {
        await client.close();
    }
}

/**
 * MongoDBから特定のマスターのすべてのデータを取得する関数
 * @param masterName 例: "s_m_syo_koutei_group"
 * @returns 検索結果データの配列 or null
 */
export async function fetchAllMongoData(masterName: string) {
    try {
        await client.connect();
        const db = client.db("test");
        const collection = db.collection("data");

        // 指定されたマスターを含むすべてのドキュメントを検索
        const query: any = {};
        query[masterName] = { $exists: true };

        console.log(`MongoDB 検索: すべての ${masterName} データ`);

        const cursor = collection.find(query);
        const results = await cursor.toArray();

        if (results.length === 0) {
            console.log(`データが見つかりませんでした: ${masterName}`);
            return null;
        }

        console.log(`検索結果: ${results.length}件のデータが見つかりました`);

        // 各ドキュメントからマスターデータを抽出
        const extractedData = results.map(result => result[masterName]);

        return extractedData;
    } catch (error) {
        console.error("MongoDB 取得エラー:", error);
        return null;
    } finally {
        await client.close();
    }
}