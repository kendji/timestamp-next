import { useReducer } from "react";

// 警告リストの型（文字列の配列）
type Warning = string;

// Actionの型
type Action =
    | { type: "REMOVE_ALL_WARNINGS" };

// Reducer関数
const warningReducer = (state: Warning[], action: Action): Warning[] => {
    switch (action.type) {
        case "REMOVE_ALL_WARNINGS":
            return []; // 全ての警告を削除
        default:
            return state;
    }
};

// カスタムフック
export const useWarningNotifications = () => {
    // 初期警告リスト
    const initialWarnings: Warning[] = [
        "10月1日の実績が入力されていません",
        "10月2日の実績が入力されていません",
        "10月3日の実績が入力されていません",
        "10月14日の工程の装置が重複しています",
    ];

    const [warnings, dispatch] = useReducer(warningReducer, initialWarnings);

    // **すべての警告を削除**
    const removeAllWarnings = () => {
        dispatch({ type: "REMOVE_ALL_WARNINGS" });
    };

    return { warnings, removeAllWarnings };
};
