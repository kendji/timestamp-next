export async function GET(req) {
    const url = new URL(req.url);
    const groupId = url.searchParams.get('group_id'); // クエリパラメータを取得
  
    // ダミーデータ
    const tasks = [
      {
        _id: "1",
        task_name: "棚卸し",
        task_short_name: "棚",
        quantity_unit: "個",
        tab_icon_color: "#FF0000",
        group_id: "1",
      },
      {
        _id: "2",
        task_name: "清掃",
        task_short_name: "掃",
        quantity_unit: "㎡",
        tab_icon_color: "#00FF00",
        group_id: "2",
      },
    ];
  
    // group_id でフィルタリング（オプション）
    const filteredTasks = groupId
      ? tasks.filter((task) => task.group_id === groupId)
      : tasks;
  
    return new Response(JSON.stringify(filteredTasks), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*", // CORS設定（必要に応じて制限）
      },
    });
  }
  
  export async function POST(req) {
    try {
      const body = await req.json(); // リクエストボディを取得
      console.log("Received task:", body);
  
      // データベースに保存する処理を追加する（ここではダミーで応答）
      return new Response(
        JSON.stringify({ message: "Task created successfully!", task: body }),
        {
          status: 201,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*", // CORS設定（必要に応じて制限）
          },
        }
      );
    } catch (error) {
      console.error("Error processing POST request:", error);
      return new Response(
        JSON.stringify({ message: "Error creating task" }),
        {
          status: 500,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    }
  }
  
  export async function OPTIONS() {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }
  