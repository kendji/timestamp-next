import Redis from "ioredis";
console.log("REDIS_HOST:", process.env.REDIS_HOST);
console.log("REDIS_PORT:", process.env.REDIS_PORT);
// Redisクライアントの初期化
const redis = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
});

// POSTリクエストでデータを保存
export async function POST(req) {
  try {
    const body = await req.json();
    const { key, value } = body;

    await redis.set(key, value);

    return new Response(
        JSON.stringify({ message: `キー「${key}」に値「${value}」を保存しました。` }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    // console.error("Redisへの保存エラー:", error);
    // return new Response(
    //   JSON.stringify({ error: "Redisへの保存に失敗しました。" }),
    //   { status: 500, headers: { "Content-Type": "application/json" } }
    // );
    console.error("Redisへの保存エラー:", error);
    // 開発環境ではエラーの詳細を返す（本番環境では注意！）
    return new Response(
      JSON.stringify({ error: "Redisへの保存に失敗しました。", details: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}