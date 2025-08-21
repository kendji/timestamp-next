"use client";

// データはこの画面が保持する
// 店舗と部門が決まっていれば、それをキーにスタッフのリストを取得し
// 取得できたトップを選択状態初期値とする
// StaffControlBarでスタッフの選択時に当日の予定や実績など表示すべき値を取得し
// ListStaticに渡す
import React, { useEffect, useState } from "react";
import StaffAppBar from "./staffAppBar";
import StaffControlBar from "./staffControlBar";
import ListEditor from "./listEditor";
import { OperationMode } from "../types";

const RecordEditCheck = () => {
  const [mode, setMode] = useState<OperationMode>(OperationMode.View);
  // eslint-disable-next-line
  const [workList, setWorkList] = useState<any[]>([]);

  useEffect(() => {
    setWorkList(dummyList.map((item) => ({ ...item })));
  }, []);

  const onSave = () => {
    // todo: 比較して同じなら何もしないかどうか
    dummyList.splice(0, dummyList.length, ...workList);
    setWorkList(dummyList.map((item) => ({ ...item })));
    setMode(OperationMode.View);
    const modal = document.getElementById("modal");
    if (modal) {
      modal.style.display = "flex";
      setTimeout(() => {
        modal.style.display = "none";
      }, 2000);
    }
  };

  const onCancel = () => {
    setWorkList(dummyList.map((item) => ({ ...item })));
    setMode(OperationMode.View);
  };

  return (
    <>
      <StaffAppBar />
      <StaffControlBar
        mode={mode}
        setMode={setMode}
        staffs={dummyStaffs}
        storeName={"都筑茅ヶ崎"}
        departmentName={"惣菜"}
        onSave={onSave}
        onCancel={onCancel}
      />
      <ListEditor list={workList} mode={mode} taskMaster={dummyTaskMaster} />
      <div
        id="modal"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "none",
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(255, 255, 255, 0.6)",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}
      >
        <div
          style={{
            display: "flex",
            width: "300px",
            height: "150px",
            backgroundColor: "#14B891",
            borderRadius: "30px",
            padding: "16px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ color: "white", fontSize: "20px", fontWeight: "bold" }}>
            ✓　保存しました
          </div>
        </div>
      </div>
    </>
  );
};

export default RecordEditCheck;

const dummyStaffs = [
  { id: "1", name: "吉岡店長" },
  { id: "2", name: "佐藤" },
  { id: "3", name: "鈴木" },
  { id: "4", name: "田中" },
  { id: "5", name: "山田" },
];

const dummyTaskMaster = [
  { id: "1", label: "朝礼" },
  { id: "2", label: "連絡票確認" },
  { id: "3", label: "整理整頓" },
  { id: "4", label: "荷受け" },
  { id: "5", label: "検品" },
  { id: "6", label: "格納" },
  { id: "7", label: "品出し" },
  { id: "8", label: "接客" },
  { id: "9", label: "客注" },
];

const dummyList = [
  {
    id: "1",
    taskName: "朝礼",
    plannedStartTime: "08:00",
    plannedEndTime: "08:15",
    actualStartTime: "08:00",
    actualEndTime: "08:15",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "吉岡店長",
  },
  {
    id: "2",
    taskName: "連絡票確認",
    plannedStartTime: "08:15",
    plannedEndTime: "09:00",
    actualStartTime: "08:15",
    actualEndTime: "09:00",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
  {
    id: "3",
    taskName: "整理整頓",
    plannedStartTime: "09:00",
    plannedEndTime: "09:50",
    actualStartTime: "",
    actualEndTime: "",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
  {
    id: "4",
    taskName: "荷受け",
    plannedStartTime: "09:50",
    plannedEndTime: "10:30",
    actualStartTime: "",
    actualEndTime: "",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
  {
    id: "5",
    taskName: "検品",
    plannedStartTime: "",
    plannedEndTime: "",
    actualStartTime: "",
    actualEndTime: "",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
  {
    id: "6",
    taskName: "格納",
    plannedStartTime: "",
    plannedEndTime: "",
    actualStartTime: "",
    actualEndTime: "",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
  {
    id: "7",
    taskName: "品出し",
    plannedStartTime: "",
    plannedEndTime: "",
    actualStartTime: "",
    actualEndTime: "",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
  {
    id: "8",
    taskName: "接客",
    plannedStartTime: "",
    plannedEndTime: "",
    actualStartTime: "",
    actualEndTime: "",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
  {
    id: "9",
    taskName: "客注",
    plannedStartTime: "",
    plannedEndTime: "",
    actualStartTime: "",
    actualEndTime: "",
    plannedQuantity: null,
    actualQuantity: null,
    remarks: "",
    assignee: "",
  },
];
