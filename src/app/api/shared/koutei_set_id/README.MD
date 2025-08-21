[Client] → GET /api/koutei_set_id?id=1
    ↓
[Controller] → FindByIdUseCase.execute()
    ↓
[Repository] → Redis API にリクエスト
    ↓ (データがない場合)
[Repository] → Mongo API にリクエスト
    ↓
[Controller] → クライアントにレスポンス
