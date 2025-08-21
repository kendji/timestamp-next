export const STATUS_CODES = {
    SUCCESS: {
        FETCH_SUCCESS: "S001", // データ取得成功
        CACHE_HIT: "S002", // Redisキャッシュヒット
        DB_HIT: "S003", // MongoDBヒット
    },
    ERROR: {
        FILE_NOT_FOUND: "EF001", // ファイルが見つからない
        FILE_READ_ERROR: "EF002", // ファイルの読み取りに失敗
        API_NOT_RESPONDING: "EA001", // APIが応答しない
        API_TIMEOUT: "EA002", // APIのタイムアウト
        DATA_NOT_FOUND: "ED001", // データが存在しない
        DATA_FORMAT_ERROR: "ED002", // データフォーマットが不正
        UNEXPECTED_ERROR: "EX001", // 予期しないエラー
    }
};
