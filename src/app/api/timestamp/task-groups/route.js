import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

// CORSヘッダーを設定する関数
function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

// OPTIONS
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

// POST: 新規登録 or 更新
export async function POST(request) {
  try {
    const data = await request.json();

    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    const db = client.db(process.env.MONGO_DB_NAME);
    const collection = db.collection("timestamps");

    // 既存IDのチェック
    const existingDoc = await collection.findOne({
      "timestamp.taskGroups.id": data.taskGroups.id,
    });
    if (existingDoc) {
      // 更新
      await collection.updateOne(
        { "timestamp.taskGroups.id": data.taskGroups.id },
        {
          $set: {
            "timestamp.taskGroups": data.taskGroups,
            updatedAt: new Date(),
          },
        }
      );
    } else {
      // 新規作成
      await collection.insertOne({
        timestamp: { taskGroups: data.taskGroups },
        createdAt: new Date(),
      });
    }

    client.close();
    return NextResponse.json({ status: "success" }, { headers: corsHeaders() });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500, headers: corsHeaders() }
    );
  }
}

// GET: 登録内容の一覧を返す
export async function GET() {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    const db = client.db(process.env.MONGO_DB_NAME);
    const collection = db.collection("timestamps");

    // ドキュメント一覧から taskGroups 部分だけ抽出
    const documents = await collection.find({}).toArray();
    const taskGroups = documents.map((doc) => doc.timestamp?.taskGroups);

    client.close();
    return NextResponse.json({ taskGroups }, { headers: corsHeaders() });
  } catch (error) {
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500, headers: corsHeaders() }
    );
  }
}