// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
    const startTime = Date.now();
    const url = request.nextUrl.clone();

    console.log(`🔍 [${new Date().toISOString()}] Request started`);
    console.log(`📌 Method: ${request.method}`);
    console.log(`🌐 URL: ${url.pathname}${url.search}`);
    console.log(`🔑 Headers:`, Object.fromEntries(request.headers.entries()));

    // リクエストボディの読み取り（クローンして非破壊的に）
    if (['POST', 'PUT', 'PATCH'].includes(request.method)) {
        try {
            // リクエストをクローンしてボディを読み取る
            const clonedRequest = request.clone();
            const bodyText = await clonedRequest.text();

            try {
                // JSONとしてパースを試みる
                const bodyJson = JSON.parse(bodyText);
                console.log(`📦 Request Body (JSON):`, bodyJson);
            } catch (e) {
                // JSONでない場合はテキストとして表示
                console.log(`📦 Request Body (Text):`, bodyText);
            }
        } catch (error) {
            console.log(`❌ Error reading request body:`, error);
        }
    }

    // CORS対応のヘッダーを追加したレスポンス
    if (request.method === 'OPTIONS') {
        console.log('👉 OPTIONS request - sending CORS headers');
        return new NextResponse(null, {
            status: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
                'Access-Control-Max-Age': '86400',
            },
        });
    }

    // 通常のリクエスト処理を継続
    const response = NextResponse.next();

    // レスポンスにCORSヘッダーを追加
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // 処理時間の計測
    const duration = Date.now() - startTime;
    console.log(`⏱️ Request processed in ${duration}ms`);

}

export const config = {
    matcher: ['/api/:path*'],
};