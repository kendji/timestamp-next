### 開発時のコメントです  by yoshimura

#
- 日付け, アラート
#

- 日付け: <br>
- アラート: <br>

#
- 工程表, 案件数, 実績
#
- 工程表: 工程表　（s_ｄ_kouteihyo）<br>
工程数→小行程の数
- 案件数: 案件　（s_m_production）?<br>
とりあえず案件数を返す設定。  => 案件数  => production_amount
s_m_seihin_mst => 製品名称マスタ　（s_m_seihin_mst）=> 製品名称(seihin_name) => 製品名
案件のクローズ考慮なしのコメント追加
- 実績: ガント実績　（s_ｄ_achievements_gannt）<br>

#
- 製品・店舗管理, 工程管理, 各種設定
#
- 製品名称マスタ: s_m_seihin_mst<br>
- 製品詳細設定: ? <br>
- 製品工程マスタ: 工程セットマスタ　（s_m_koutei_set） ? <br>
部門・店舗マスタ: 部門マスタ　（s_m_han_mst）, 
 店舗マスタ　（s_m_store_mst）<br>

#
#
- 作業名称マスタ: 作業名称マスタ　（s_m_sagyo_mst）<br>
- 工程名称マスタ: 工程名称マスタ　（s_m_koutei_mst）<br>
- 小工程名称マスタ: 小工程名称マスタ　（s_m_syo_koutei_mst）<br>
- 装置名称マスタ: 装置名称マスタ　（s_m_souchi_mst）<br>
- 前後作業省略グループマスタ: ?<br>
- 混載グループマスタ: 混載グループ名称マスタ　（s_m_konsai_group）<br>

#
#
- クール設定: クール日付　（s_m_cool_day_mst）, クール時間　（s_m_cool_time_mst）?<br>
- ユーザ設定: ユーザーマスタ　（s_m_user_mst）<br>
- 権限種類設定: 権限種類マスタ　（s_m_role_mst）, 権限別値データ　（s_d_role_controller）　, 権限種類設定マスタ　（s_m_role_setting）?<br>
- 稼働時刻設定: 稼働日付　（s_m_kado_dya_mst）,稼働時間　（s_m_kado_time_mst） <br>
- 基本設定: 基本設定　（s_ｓ_kihon_setting）<br>

CSVは無視してOK。