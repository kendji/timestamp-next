import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

// CORSヘッダーを設定する関数
function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

// OPTIONS
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

// POST: ユーザー認証
export async function POST(request) {
  let client;
  try {
    const { username, password } = await request.json();
    
    console.log("Authentication attempt for:", username);

    // 入力チェック
    if (!username || !password) {
      return NextResponse.json(
        { error: 'ユーザー名とパスワードは必須です' },
        { status: 400, headers: corsHeaders() }
      );
    }

    // MongoDB接続
    try {
      client = new MongoClient(process.env.MONGO_URI);
      await client.connect();
    } catch (dbError) {
      console.error("Database connection error:", dbError);
      return NextResponse.json(
        { error: 'データベースに接続できませんでした', details: dbError.message },
        { status: 500, headers: corsHeaders() }
      );
    }

    const db = client.db(process.env.MONGO_DB_NAME);
    const collection = db.collection("timestamps");

    // ユーザー検索
    const document = await collection.findOne({ 
      "timestamp.user.username": username,
      "timestamp.user.password": password
    });

    // 認証失敗
    if (!document || !document.timestamp?.user) {
      client.close();
      return NextResponse.json(
        { error: 'ユーザー名またはパスワードが正しくありません' },
        { status: 401, headers: corsHeaders() }
      );
    }

    // ユーザー情報
    const user = document.timestamp.user;
    
    // パスワードを除外（セキュリティ対策）
    const { password: _, ...userWithoutPassword } = user;

    client.close();
    return NextResponse.json(
      { user: userWithoutPassword, message: '認証に成功しました' },
      { headers: corsHeaders() }
    );
    
  } catch (error) {
    console.error("Authentication error:", error);
    // 接続が確立していれば閉じる
    if (client) {
      try {
        client.close();
      } catch (closeError) {
        console.error("Error closing DB connection:", closeError);
      }
    }
    return NextResponse.json(
      { error: '認証処理中にエラーが発生しました', details: error.message },
      { status: 500, headers: corsHeaders() }
    );
  }
}