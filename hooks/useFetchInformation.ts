import { useState, useEffect, useRef } from "react";
import { Dayjs } from "dayjs";
import { informationDto } from "@/dto/informationDto";
import { fetchData } from "./fetchData";

const TEST_DATA: Record<string, { process: string[]; casees: string[]; achievement: string[] }> = {
    "2025-02-28": {
        process: ["10月7日の工程は", "15 件です"],
        casees: ["・A製品 400個", "・B製品 300個", "・C製品 300個"],
        achievement: ["・10/1 ○○○○○", "・10/2 ○○○○○"],
    }
};

// APIから返されるデータの型定義
type CaseData = {
    denpyo_no: string;
    production_amount: number;
    [key: string]: any; // その他のフィールド
};

export interface ScheduleDataRequestDto {
    ScheduleName: string;
    ScheduleId: string;
}

export interface LittleScheduleDataRequestDto {
    LittleScheduleName: string;
    LittleScheduleId: string;
}

export interface CaseDataRequestDto {
    CaseName: string;
    CaseId: string;
}

export interface AchievementsDataRequestDto {
    AchieveName: string;
    AchievementId: string;
}


export const useFetchInformations = (
    selectedDate: Dayjs,
    ScheduleDataArray: ScheduleDataRequestDto[],
    LittleScheduleDataArray: LittleScheduleDataRequestDto[],
    caseDataArray: CaseDataRequestDto[],
    achievementDataArray: AchievementsDataRequestDto[],
) => {
    const initialData = new informationDto([], [], []);
    const [data, setData] = useState<informationDto>(initialData);
    const [isLoading, setIsLoading] = useState(false);

    // 依存値の取得
    const { ScheduleName, ScheduleId } = ScheduleDataArray[0];
    const { LittleScheduleName, LittleScheduleId } = LittleScheduleDataArray[0];
    const { CaseName, CaseId } = caseDataArray[0];
    const { AchieveName, AchievementId } = achievementDataArray[0];

    // 安定した依存値
    const dateKey = selectedDate.format("YYYY-MM-DD");
    const scheduleKey = ScheduleDataArray.length > 0
        ? `${ScheduleDataArray[0].ScheduleName}-${ScheduleDataArray[0].ScheduleId}`
        : '';
    const littleScheduleKey = LittleScheduleDataArray.length > 0
        ? `${LittleScheduleDataArray[0].LittleScheduleName}-${LittleScheduleDataArray[0].LittleScheduleId}`
        : '';
    const caseKey = caseDataArray.length > 0
        ? `${caseDataArray[0].CaseName}-${caseDataArray[0].CaseId}`
        : '';
    const achieveKey = achievementDataArray.length > 0
        ? `${achievementDataArray[0].AchieveName}-${achievementDataArray[0].AchievementId}`
        : '';

    // データ取得回数を制限するためのクールダウン
    const fetchTimerRef = useRef<number | null>(null);

    useEffect(() => {
        // 既存のタイマーをクリア
        if (fetchTimerRef.current) {
            clearTimeout(fetchTimerRef.current);
        }

        // 少し遅延してフェッチ（連続的な呼び出しを防止）
        fetchTimerRef.current = window.setTimeout(() => {
            const fetchDataFunc = async () => {
                setIsLoading(true);
                try {
                    // モックデータでテスト
                    const mockData = {
                        process: ["10月7日の工程は", "15 件です"],
                        casees: ["・A製品 400個", "・B製品 300個", "・C製品 300個"],
                        achievement: ["・10/1 ○○○○○", "・10/2 ○○○○○"],
                    };

                    // スケジュールデータ取得とLittleScheduleIdとの比較
                    const matchedScheduleData = await fetchData(ScheduleName, ScheduleId);
                    console.log("取得したスケジュールデータ:", matchedScheduleData);

                    // データ型を確認
                    console.log("比較対象値:", {
                        dataType: typeof matchedScheduleData.syo_koutei_group_id,
                        value: matchedScheduleData.syo_koutei_group_id,
                        littleScheduleIdType: typeof LittleScheduleId,
                        littleScheduleId: LittleScheduleId
                    });

                    // 安全な比較のために型変換を行う
                    const scheduleGroupId = String(matchedScheduleData.syo_koutei_group_id);
                    const littleScheduleId = String(LittleScheduleId);
                    let updatedProcess: any = [];

                    if (scheduleGroupId === littleScheduleId) {
                        console.log("小工程IDが一致しました。追加データを取得します");

                        try {
                            // 修正: fetchData関数を使用して小工程データを取得
                            const customPath = `/${LittleScheduleName}/all/?id=${LittleScheduleId}`;
                            const littleScheduleData = await fetchData(LittleScheduleName, LittleScheduleId, customPath);
                            console.log("API取得成功:", littleScheduleData);

                            // 有効なデータのみをフィルタリング（deletedFlag=falseのみ）
                            const validEntries = Array.isArray(littleScheduleData)
                                ? littleScheduleData.filter(item => !item.deletedFlag)
                                : [littleScheduleData].filter(item => !item.deletedFlag);

                            // 個数を取得
                            const count = validEntries.length;

                            // 工程テキストの更新
                            const processTexts = validEntries.map(item =>
                                `・${item.syo_koutei_group_name} (設定ID: ${item.koutei_set_id})`
                            );

                            updatedProcess = [
                                `${selectedDate.format("M月D日")}の小工程 ${count}件`,
                                ...processTexts
                            ];
                        } catch (error) {
                            console.error("小工程データ処理エラー:", error);
                            // エラー時はモックデータを使用
                            updatedProcess = mockData.process.map(text =>
                                text.replace(/\d{1,2}月\d{1,2}日/, selectedDate.format("M月D日"))
                            );
                        }
                    } else {
                        console.log("小工程IDが一致しません。スキップします");
                        // スキップする場合のデフォルト値を設定
                        updatedProcess = mockData.process.map(text =>
                            text.replace(/\d{1,2}月\d{1,2}日/, selectedDate.format("M月D日"))
                        );
                    }

                    // 案件データ取得
                    const caseData = await fetchData(CaseName, CaseId);
                    console.log("取得した案件データ:", caseData);
                    // データが配列かオブジェクトかを確認して処理
                    const formattedCases = Array.isArray(caseData)
                        ? caseData.map(prod => `・${prod.denpyo_no} ${prod.production_amount}個`)
                        : [`・${caseData.denpyo_no} ${caseData.production_amount}個`];

                    // 実績データ取得
                    const achievementData = await fetchData(AchieveName, AchievementId);
                    console.log("取得した実績データ:", achievementData);
                    // データが配列かオブジェクトかを確認して処理
                    const formattedAchievements = Array.isArray(achievementData)
                        ? achievementData.map(ach => `・${ach.denpyo_no} ${ach.proc_to}個`)
                        : [`・${achievementData.proc_to} ${achievementData.proc_syohin_su}個`];

                    // 新しいインスタンスを作成
                    const newData = new informationDto(
                        [...updatedProcess],
                        [...formattedCases],
                        [...formattedAchievements]
                    );

                    setData(newData);
                } catch (error) {
                    console.error("データ取得エラー:", error);
                    // エラー時はモックデータを使用
                    const mockData = TEST_DATA[dateKey] || TEST_DATA["2025-02-28"];
                    setData(new informationDto(
                        mockData.process.map(p => p.replace(/\d{1,2}月\d{1,2}日/, selectedDate.format("M月D日"))),
                        mockData.casees,
                        mockData.achievement
                    ));
                } finally {
                    setIsLoading(false);
                }
            };

            fetchDataFunc();
        }, 300); // 300ms遅延

        // クリーンアップ
        return () => {
            if (fetchTimerRef.current) {
                clearTimeout(fetchTimerRef.current);
            }
        };
    }, [dateKey, scheduleKey, littleScheduleKey, caseKey, achieveKey]);

    return data;
};