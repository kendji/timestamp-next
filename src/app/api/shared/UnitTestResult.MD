
---

### ✅ テスト済みエンドポイント一覧（CRUD操作まとめ）

| No. | エンドポイント URL                                      | エンティティ名                    | 操作  | HTTP メソッド | 説明                     |
|-----|----------------------------------------------------------|----------------------------------|------|----------------|--------------------------|
| 1   | `/api/shared/s_d_achievements_gannt/`                    | `s_d_achievements_gannt`        | Create | `POST`         | 実績ガントの新規作成       |
|     |                                                          |                                  | Read   | `GET`          | `achievements_gannt_id` で取得 |
|     |                                                          |                                  | Update | `PUT`          | 実績ガントの編集          |
|     |                                                          |                                  | Delete | `DELETE`       | 実績ガントの論理削除       |
| 2   | `/api/shared/s_d_kouteihyo/`                             | `s_d_kouteihyo`                 | Create | `POST`         | 工程表の新規作成           |
|     |                                                          |                                  | Read   | `GET`          | `kouteihyo_id` で取得     |
|     |                                                          |                                  | Update | `PUT`          | 工程表の編集              |
|     |                                                          |                                  | Delete | `DELETE`       | 工程表の論理削除           |
| 3   | `/api/shared/s_m_production/`                            | `s_m_production`                | Create | `POST`         | 生産指示の新規作成         |
|     |                                                          |                                  | Read   | `GET`          | `production_id` で取得   |
|     |                                                          |                                  | Update | `PUT`          | 生産指示の編集            |
|     |                                                          |                                  | Delete | `DELETE`       | 生産指示の論理削除         |

---
