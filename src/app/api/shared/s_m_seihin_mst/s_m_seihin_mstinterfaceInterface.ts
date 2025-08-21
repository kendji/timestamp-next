export interface s_m_seihin_mstinterface {
  seihin_id: number; // 製品ID
  seihin_code: string; //製品コード
  seihin_name: string; //製品名称
  seihin_color: number; //製品カラーID
}

/*
id: memo
Redisで自動的に発番できそう！！
import Redis from "ioredis";

const redisClient = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export async function getNextId(): Promise<number> {
  return await redisClient.incr("id_counter"); // Redis に保存されたカウンターをインクリメント
}

*/