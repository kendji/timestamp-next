// src/app/api/redis-json-test/route.ts
import { NextRequest, NextResponse } from "next/server";
import Redis from "ioredis";

const redis = new Redis({
    host: process.env.REDIS_HOST || "localhost",
    port: parseInt(process.env.REDIS_PORT || "6379"),
});

export async function GET(req: NextRequest) {
    try {
        // JSON.SETコマンドでJSONデータを保存
        await redis.call(
            "JSON.SET",
            "user:1",
            ".",
            JSON.stringify({
                name: "山田太郎",
                age: 30,
                email: "taro@example.com",
                metadata: {
                    lastLogin: new Date().toISOString(),
                    visits: 1
                }
            })
        );

        // JSON.GETコマンドでJSONデータを取得
        const userData = await redis.call("JSON.GET", "user:1", ".");

        // パスを指定してJSONデータの一部を更新
        await redis.call(
            "JSON.SET",
            "user:1",
            ".metadata.visits",
            "2"  // 値は文字列として渡す必要がある
        );

        // 更新後のデータを取得
        const updatedUserData = await redis.call("JSON.GET", "user:1", ".");

        return NextResponse.json({
            status: "success",
            originalData: JSON.parse(userData as string),
            updatedData: JSON.parse(updatedUserData as string)
        });
    } catch (error) {
        console.error("Redis JSON操作エラー:", error);
        return NextResponse.json(
            { status: "error", message: "Redis JSON操作に失敗しました", error: String(error) },
            { status: 500 }
        );
    }
}