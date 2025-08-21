import { NextResponse } from 'next/server';

export const GET = async () => {
    console.log("`GET` 関数が呼ばれました");
    return NextResponse.json({ status: 200 });
};