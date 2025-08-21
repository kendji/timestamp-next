// insert_data.js
const { MongoClient } = require('mongodb');

async function resetAndInsertData() {
    const uri = 'mongodb://localhost:27017';
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const db = client.db('my_database');
        const collection = db.collection('users');

        // // コレクションを空にする
        // console.log('既存データを削除中...');
        // await collection.deleteMany({});
        // console.log('既存データの削除完了');

        // すべてのデータを一貫した形式で挿入
        const data = [
            // s_d_kouteihyo (ScheduleId: 500)

            {
                "masterName": "s_m_souchi_mst",
                "s_m_souchi_mst": {
                    "souchi_id": 4001,
                    "souchi_code": "M001",
                    "souchi_name": "装置A",
                    "daisu": 5,
                    "status": "Operating",
                    "deletedFlag": false,
                    "createdAt": "2024-02-24T12:34:56.789Z",
                    "create_user": "admin",
                    "updata_ata": "2024-02-25T15:00:00.123Z",
                    "update_user": "moderator",
                    "yobi": ""
                }
            },
            // {
            //     "masterName": "s_m_koutei_mst",
            //     "s_m_koutei_mst": {
            //         "koutei_id": 101,
            //         "han_id": "A1",
            //         "koutei_code": "K123",
            //         "koutei_name": "組立工程",
            //         "deletedFlag": false,
            //         "createdAt": "2024-02-24T15:00:00.123Z",
            //         "create_user": "admin",
            //         "updata_ata": "2024-02-25T10:30:00.456Z",
            //         "update_user": "moderator",
            //         "yobi": ""
            //     }
            // },
        ];

        // データの一括挿入
        console.log('新しいデータを挿入中...');
        const result = await collection.insertMany(data);
        console.log(`${result.insertedCount}件のデータを挿入しました`);

        // 確認のため挿入したデータを表示
        console.log('\n挿入したデータ:');
        const insertedData = await collection.find({}).toArray();
        console.log(JSON.stringify(insertedData, null, 2));

    } catch (error) {
        console.error('エラー:', error);
    } finally {
        await client.close();
        console.log('データベース接続を閉じました');
    }
}

resetAndInsertData();