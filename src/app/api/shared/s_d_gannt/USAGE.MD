# 工程表 API 使用説明書

## 概要

この文書では、工程表（s_d_gannt）APIの基本的な使用方法を説明します。このAPIは、工程表データのCRUD（作成、読取、更新、削除）操作を行うためのエンドポイントを提供します。

## エンドポイント

すべてのAPIエンドポイントは以下のベースURLで始まります：
```
http://localhost:3000/api/shared/s_d_gannt/
```

## データモデル

工程表のデータモデルは以下のフィールドを含みます：

| フィールド名 | 型 | 説明 |
|------------|------|---------|
| gannt_id | 数値 | 工程表の一意識別子（主キー） |
| kouteihyo_id | 数値 | 工程表ID（外部キー） |
| proc_from | 日時 | 作業開始時間 |
| proc_to | 日時 | 作業終了時間 |
| keikaku_seihin_su | 数値 | 計画製品数 |
| proc_kijun_date | 日時 | 工程基準日 |
| lock_flag | 真偽値 | ロックフラグ |
| souchi_sagyo_flag | 数値 | 装置作業フラグ |
| souchi_id | 数値 | 装置ID |
| souchi_over_flag | 真偽値 | 装置オーバーフラグ |
| deletedFlag | 真偽値 | 削除フラグ（論理削除用） |

## 1. レコードの作成 (Create)

新しい工程表レコードを作成します。

### リクエスト

- メソッド: `POST`
- URL: `/api/shared/s_d_gannt/`
- ヘッダー: `Content-Type: application/json`
- ボディ:

```json
{
  "kouteihyo_id": 888,
  "proc_from": "2024-07-01T08:00:00.000Z",
  "proc_to": "2024-07-01T17:00:00.000Z",
  "keikaku_seihin_su": 200,
  "proc_kijun_date": "2024-06-30T00:00:00.000Z",
  "lock_flag": false,
  "souchi_sagyo_flag": 1,
  "souchi_id": 15,
  "souchi_over_flag": false
}
```

### レスポンス

成功時（200 OK）:

```json
{
  "success": true,
  "data": {
    "gannt_id": 7,
    "kouteihyo_id": 888,
    "proc_from": "2024-07-01T08:00:00.000Z",
    "proc_to": "2024-07-01T17:00:00.000Z",
    "keikaku_seihin_su": 200,
    "proc_kijun_date": "2024-06-30T00:00:00.000Z",
    "lock_flag": false,
    "souchi_sagyo_flag": 1,
    "souchi_id": 15,
    "souchi_over_flag": false,
    "deletedFlag": false,
    "createdAt": "2025-04-04T23:23:40.202Z",
    "create_user": "system",
    "updata_ata": "2025-04-04T23:23:40.202Z",
    "update_user": "system",
    "yobi": ""
  }
}
```

### curl コマンド例

```bash
curl -X POST http://localhost:3000/api/shared/s_d_gannt/ \
  -H "Content-Type: application/json" \
  -d '{
    "kouteihyo_id": 888,
    "proc_from": "2024-07-01T08:00:00.000Z",
    "proc_to": "2024-07-01T17:00:00.000Z",
    "keikaku_seihin_su": 200,
    "proc_kijun_date": "2024-06-30T00:00:00.000Z",
    "lock_flag": false,
    "souchi_sagyo_flag": 1,
    "souchi_id": 15,
    "souchi_over_flag": false
  }'
```

## 2. レコードの取得 (Read)

IDを指定して工程表レコードを取得します。

### リクエスト

- メソッド: `GET`
- URL: `/api/shared/s_d_gannt/?id={gannt_id}`

- FindALL `/api/shared/s_d_gannt/all/`

### レスポンス

成功時（200 OK）:

```json
{
  "status": "success",
  "code": "S001",
  "data": {
    "gannt_id": 7,
    "kouteihyo_id": 888,
    "proc_from": "2024-07-01T08:00:00.000Z",
    "proc_to": "2024-07-01T17:00:00.000Z",
    "keikaku_seihin_su": 200,
    "proc_kijun_date": "2024-06-30T00:00:00.000Z",
    "lock_flag": false,
    "souchi_sagyo_flag": 1,
    "souchi_id": 15,
    "souchi_over_flag": false,
    "deletedFlag": false,
    "createdAt": "2025-04-04T23:23:40.202Z",
    "create_user": "system",
    "updata_ata": "2025-04-04T23:23:40.202Z",
    "update_user": "system",
    "yobi": ""
  }
}
```

レコードが見つからない場合（404 Not Found）:

```json
{
  "status": "error",
  "code": "ED001",
  "error": "Data not found"
}
```

### curl コマンド例

```bash
curl -X GET "http://localhost:3000/api/shared/s_d_gannt/?id=7"
```
### curl コマンド例(FindAll)
```bash
curl -X GET "http://localhost:3000/api/shared/s_d_gannt/all/"
```

## 3. レコードの更新 (Update)

既存の工程表レコードを更新します。

### リクエスト

- メソッド: `PUT`
- URL: `/api/shared/s_d_gannt/`
- ヘッダー: `Content-Type: application/json`
- ボディ:

```json
{
  "gannt_id": 7,
  "kouteihyo_id": 888,
  "proc_from": "2024-07-01T09:00:00.000Z",
  "proc_to": "2024-07-01T18:00:00.000Z",
  "keikaku_seihin_su": 250,
  "proc_kijun_date": "2024-06-30T00:00:00.000Z",
  "lock_flag": true,
  "souchi_sagyo_flag": 2,
  "souchi_id": 20,
  "souchi_over_flag": true,
  "update_user": "tester"
}
```

### レスポンス

成功時（200 OK）:

```json
{
  "success": true,
  "data": {
    "gannt_id": 7,
    "kouteihyo_id": 888,
    "proc_from": "2024-07-01T09:00:00.000Z",
    "proc_to": "2024-07-01T18:00:00.000Z",
    "keikaku_seihin_su": 250,
    "proc_kijun_date": "2024-06-30T00:00:00.000Z",
    "lock_flag": true,
    "souchi_sagyo_flag": 2,
    "souchi_id": 20,
    "souchi_over_flag": true,
    "deletedFlag": false,
    "createdAt": "2025-04-04T23:23:40.202Z",
    "create_user": "system",
    "updata_ata": "2025-04-04T23:23:40.202Z",
    "update_user": "tester",
    "yobi": ""
  }
}
```

### curl コマンド例

```bash
curl -X PUT http://localhost:3000/api/shared/s_d_gannt/ \
  -H "Content-Type: application/json" \
  -d '{
    "gannt_id": 7,
    "kouteihyo_id": 888,
    "proc_from": "2024-07-01T09:00:00.000Z",
    "proc_to": "2024-07-01T18:00:00.000Z",
    "keikaku_seihin_su": 250,
    "proc_kijun_date": "2024-06-30T00:00:00.000Z",
    "lock_flag": true,
    "souchi_sagyo_flag": 2,
    "souchi_id": 20,
    "souchi_over_flag": true,
    "update_user": "tester"
  }'
```

## 4. レコードの削除 (Delete)

工程表レコードを論理削除します。

### リクエスト

- メソッド: `DELETE`
- URL: `/api/shared/s_d_gannt/`
- ヘッダー: `Content-Type: application/json`
- ボディ:

```json
{
  "gannt_id": 7,
  "deleted_user": "tester"
}
```

### レスポンス

成功時（200 OK）:

```json
{
  "success": true,
  "data": {
    "success": true,
    "message": "データを正常に削除しました",
    "data": {
      "kouteihyo_id": 888,
      "proc_from": "2024-07-01T09:00:00.000Z",
      "proc_to": "2024-07-01T18:00:00.000Z",
      "keikaku_seihin_su": 250,
      "proc_kijun_date": "2024-06-30T00:00:00.000Z",
      "lock_flag": true,
      "souchi_sagyo_flag": 2,
      "souchi_id": 20,
      "souchi_over_flag": true,
      "gannt_id": 7,
      "deletedFlag": true,
      "createdAt": "2025-04-04T23:23:40.202Z",
      "create_user": "system",
      "updata_ata": "2025-04-04T23:23:40.202Z",
      "update_user": "tester",
      "yobi": "",
      "update_at": "2025-04-04T23:32:18.108Z",
      "deletedAt": "2025-04-04T23:32:18.108Z"
    }
  }
}
```

### curl コマンド例

```bash
curl -X DELETE http://localhost:3000/api/shared/s_d_gannt/ \
  -H "Content-Type: application/json" \
  -d '{
    "gannt_id": 7,
    "deleted_user": "tester"
  }'
```

## 注意点

1. 削除操作は論理削除です。実際にはデータベースからレコードは削除されず、`deletedFlag`が`true`に設定されます。
2. 論理削除されたレコードは通常の検索では取得されません。
3. 工程表IDは自動的に生成されます（作成時に指定する必要はありません）。
4. すべてのAPIエンドポイントは、CORS対応しています。

## エラーレスポンス

エラーが発生した場合、APIは次のようなレスポンスを返します：

```json
{
  "success": false,
  "error": "エラーメッセージ"
}
```

または

```json
{
  "status": "error",
  "code": "エラーコード",
  "error": "エラーメッセージ"
}
```

---

