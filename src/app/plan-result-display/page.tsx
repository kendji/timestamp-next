"use client";

import React, { useEffect } from "react";
import PlanRecordAppBar from "./planRecordAppBar";
import ContentsZone from "./contentsZone";
import { AccountType, PlanType, ResultType } from "../types/index";
import PlanResultPopup from "./planResultPopup";
import RemarksPopup from "./remarksPopup";

const START_TIME = "07:00";
const END_TIME = "21:00";
const PlanResultDisplay = () => {
  const [accountType, setAccountType] = React.useState<AccountType | null>(
    null
  );
  const [selectedStaff, setSelectedStaff] = React.useState<string | null>(null);
  const [plans, setPlans] = React.useState<PlanType[]>([]);
  const [results, setResults] = React.useState<ResultType[]>([]);

  const isPlanResult = false;
  const isRemarks = false;

  useEffect(() => {
    setAccountType("group");
    setSelectedStaff("1");
    setPlans(dummyPlans);
    setResults(dummyResults);
  }, []);

  return (
    <div>
      <PlanRecordAppBar
        accountType={accountType}
        storeName="○○店"
        departmentName="精肉部"
        staffName={
          dummyStaffMasters.find((staff) => staff.id === selectedStaff)?.name ||
          ""
        }
      />
      <ContentsZone
        accountType={accountType}
        staffMaster={dummyStaffMasters}
        taskMasters={dummyTaskMasters}
        selectedStaff={selectedStaff}
        setSelectedStaff={setSelectedStaff}
        plans={plans}
        setPlans={setPlans}
        startTime={START_TIME}
        endTime={END_TIME}
        results={results}
        setResults={setResults}
      />
      {isPlanResult && <PlanResultPopup />}
      {isRemarks && <RemarksPopup />}
    </div>
  );
};

export default PlanResultDisplay;

const dummyStaffMasters = [
  { id: "1", name: "田中" },
  { id: "2", name: "岡田" },
  { id: "3", name: "飯島" },
  { id: "4", name: "原西" },
  { id: "5", name: "田島" },
  { id: "6", name: "佐藤" },
  { id: "7", name: "山中" },
  { id: "8", name: "齋藤" },
];

const dummyTaskMasters = [
  { id: "1", label: "接客", type: 1, priority: -1 },
  { id: "2", label: "脚注", type: 1, priority: -1 },
  { id: "3", label: "清掃", type: 2, priority: -1 },
  { id: "4", label: "整理整頓", type: 2, priority: -1 },
  { id: "5", label: "品出し", type: 2, priority: 1 },
  { id: "6", label: "発注", type: 2, priority: 2 },
  { id: "7", label: "振替", type: 2, priority: 3 },
  { id: "8", label: "返品", type: 2, priority: 4 },
  { id: "9", label: "売変", type: 3, priority: -1 },
  { id: "10", label: "改装", type: 3, priority: -1 },
  { id: "11", label: "加工", type: 3, priority: -1 },
  { id: "12", label: "修理", type: 3, priority: -1 },
  { id: "13", label: "荷受け", type: 3, priority: -1 },
  { id: "14", label: "納品", type: 3, priority: -1 },
  { id: "15", label: "格納", type: 3, priority: -1 },
  { id: "16", label: "倉庫整理", type: 3, priority: -1 },
  { id: "17", label: "事務処理", type: 3, priority: 5 },
  { id: "18", label: "検品", type: 3, priority: 6 },
  { id: "19", label: "レジ", type: 4, priority: 7 },
  { id: "20", label: "他部門応援", type: 4, priority: 8 },
  { id: "21", label: "教育学習", type: 4, priority: -1 },
  { id: "22", label: "朝礼出勤", type: 5, priority: 9 },
  { id: "23", label: "終礼退勤", type: 5, priority: 10 },
  { id: "24", label: "昼休憩", type: 5, priority: 11 },
  { id: "25", label: "小休憩", type: 5, priority: -1 },
  { id: "26", label: "売り場巡回", type: 5, priority: -1 },
  { id: "27", label: "監査", type: 5, priority: -1 },
  { id: "28", label: "連絡票確認", type: 5, priority: -1 },
  { id: "29", label: "その他", type: 6, priority: -1 },
];

const dummyPlans = [
  {
    id: "1",
    taskId: "22",
    startTime: "07:00:00",
    endTime: "07:15:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "2",
    taskId: "28",
    startTime: "07:15:00",
    endTime: "07:30:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "3",
    taskId: "4",
    startTime: "07:30:00",
    endTime: "09:00:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "4",
    taskId: "28",
    startTime: "09:00:00",
    endTime: "10:00:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "5",
    taskId: "14",
    startTime: "10:00:00",
    endTime: "11:00:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "6",
    taskId: "15",
    startTime: "11:00:00",
    endTime: "12:00:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "7",
    taskId: "24",
    startTime: "12:00:00",
    endTime: "12:30:00",
    date: "2025-08-17",
    staffId: "1",
  },
];

const dummyResults = [
  {
    id: "1",
    taskId: "22",
    startTime: "07:00:00",
    endTime: "07:15:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "2",
    taskId: "28",
    startTime: "07:15:00",
    endTime: "07:30:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "3",
    taskId: "4",
    startTime: "07:30:00",
    endTime: "09:00:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "4",
    taskId: "1",
    startTime: "07:45:00",
    endTime: "08:00:00",
    date: "2025-08-17",
    staffId: "1",
  },
  {
    id: "5",
    taskId: "28",
    startTime: "09:00:00",
    endTime: "10:00:00",
    date: "2025-08-17",
    staffId: "1",
  },
];
