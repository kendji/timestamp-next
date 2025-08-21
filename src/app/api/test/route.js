export async function POST(req) {
  try {
    const body = await req.json(); // リクエストボディを取得
    console.log('Received data:', body);

    return new Response(
      JSON.stringify({ message: 'Data received successfully!' }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*', // 必要に応じて特定のオリジンに制限
        },
      }
    );
  } catch (error) {
    console.error('Error processing request:', error);
    return new Response(
      JSON.stringify({ message: 'Error processing request' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*', // 必要に応じて特定のオリジンに制限
        },
      }
    );
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204, // No Content
    headers: {
      'Access-Control-Allow-Origin': '*', // 必要に応じて特定のオリジンに制限
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
