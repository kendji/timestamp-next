import { REDIS_ENDPOINT } from "../../repositrysetting/redis";

export async function fetchRedisData(id: number) {
    try {
        const response = await fetch(`${REDIS_ENDPOINT}?id=${id}`);
        if (!response.ok) {
            console.log("❌ Redis にデータなし");
            return null;
        }
        console.log("✅ Redis からデータ取得");
        return await response.json();
    } catch (error) {
        console.error("🚨 Redis 取得エラー:", error);
        return null;
    }
}
