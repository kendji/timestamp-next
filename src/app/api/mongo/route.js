// // MONGOをつかってPOSTリクエストでデータを保存
// import { MongoClient } from "mongodb";
// console.log("MONGO_URI:", process.env.MONGO_URI);
// // MongoDBクライアントの初期化
// const client = new MongoClient(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });
// // POSTリクエストでデータを保存
// export async function POST(req) {
//   try {
//     const body = await req.json();
//     const { key, value } = body;

//     await client.connect();
//     const db = client.db("test");
//     const collection = db.collection("data");

//     await collection.insertOne({ key, value });

//     return new Response(
//       JSON.stringify({ message: `キー「${key}」に値「${value}」を保存しました。` }),
//       { status: 200, headers: { "Content-Type": "application/json" } }
//     );
//   } catch (error) {
//     console.error("MongoDBへの保存エラー:", error);
//     // 開発環境ではエラーの詳細を返す（本番環境では注意！）
//     return new Response(
//       JSON.stringify({ error: "MongoDBへの保存に失敗しました。", details: error.message }),
//       { status: 500, headers: { "Content-Type": "application/json" } }
//     );
//   } finally {
//     await client.close();
//   }
// }

import { MongoClient } from "mongodb";

// MongoDB クライアントの初期化
const client = new MongoClient(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const masterName = searchParams.get("master"); // 例: "s_m_role_mst"
    const keyName = searchParams.get("key"); // 例: "role_id"
    const id = Number(searchParams.get("id")); // 例: 801

    if (!masterName || !keyName || !id) {
      return new Response(
        JSON.stringify({ error: "master, key, id のパラメータが必要です" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    console.log(`検索: ${masterName} の ${keyName}: ${id} を取得`);

    await client.connect();
    const db = client.db("test");
    const collection = db.collection("data");

    // masterName の中で keyName を基準に検索
    const query = {};
    query[`${masterName}.${keyName}`] = id;

    const result = await collection.findOne(query);

    if (!result) {
      return new Response(
        JSON.stringify({ error: "データが見つかりません" }),
        { status: 404, headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ status: "success", data: result[masterName] }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("MongoDB 取得エラー:", error);
    return new Response(
      JSON.stringify({ error: "MongoDB からのデータ取得に失敗しました" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  } finally {
    await client.close();
  }
}
