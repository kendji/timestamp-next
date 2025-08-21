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

// OPTIONSリクエストのハンドラー
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

export async function POST(request) {
  try {
    const data = await request.json();
    console.log("Received data:", data); // デバッグログ

    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    const db = client.db(process.env.MONGO_DB_NAME);
    const collection = db.collection("timestamps");

    // 既存に同じ ID があれば更新, なければ新規作成
    const existingDoc = await collection.findOne({ "timestamp.tasks.id": data.tasks.id });
    if (existingDoc) {
      await collection.updateOne(
        { "timestamp.tasks.id": data.tasks.id },
        { $set: { "timestamp.tasks": data.tasks, updatedAt: new Date() } }
      );
    } else {
      await collection.insertOne({
        timestamp: { tasks: data.tasks },
        createdAt: new Date(),
      });
    }

    client.close();
    return NextResponse.json({ status: "success" }, { headers: corsHeaders() });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500, headers: corsHeaders() }
    );
  }
}

// ここからGETハンドラーの追加
export async function GET() {
  try {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    const db = client.db(process.env.MONGO_DB_NAME);
    const collection = db.collection("timestamps");

    // すべてのドキュメントを取得し、timestamp -> tasks 部分だけを抽出
    const documents = await collection.find({}).toArray();
    const tasks = documents.map((doc) => doc.timestamp?.tasks);

    client.close();
    // tasks の配列を返す
    return NextResponse.json({ tasks }, { headers: corsHeaders() });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500, headers: corsHeaders() }
    );
  }
}