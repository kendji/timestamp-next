import React, { useEffect, useState } from "react";
import StaffSelector from "./staffSelector";
import TimeTableHeader from "./timeTableHeader";
import TimeTableFooter from "./timeTableFooter";
import TimeTableBody from "./timeTableBody";
import FunctionButtons from "./functionButtons";
import { AccountType, PlanType, ResultType } from "../types";

export interface ContentsZoneProps {
  accountType: AccountType | null;
  staffMaster: { id: string; name: string }[];
  taskMasters: { id: string; label: string; type: number; priority: number }[];
  selectedStaff?: string | null;
  setSelectedStaff?: (id: string) => void;
  plans: PlanType[];
  setPlans?: (plans: PlanType[]) => void;
  startTime: string;
  endTime: string;
  results: ResultType[];
  setResults?: (results: ResultType[]) => void;
}

const ContentsZone = (props: ContentsZoneProps) => {
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [clientWidth, setClientWidth] = useState<number>(0);
  const [barWidth, setBarWidth] = useState<number>(0);

  useEffect(() => {
    // 定期更新
    const handle = setInterval(() => {
      updateTime();
    }, 1000);
    return () => clearInterval(handle);
  }, []);

  useEffect(() => {
    // 初期化処理
    updateTime();
  }, []);

  useEffect(() => {
    // サイズ変更で幅を調整
    const handleResize = () => {
      updateColumnWidth();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (props.accountType) {
      // 初期化処理
      setTimeout(updateColumnWidth, 0);
    }
  }, [props.accountType]);

  const updateTime = () => {
    // Fetch the current date and time
    const now = new Date();
    // M:dd(E)
    const month = String(now.getMonth() + 1); // 1〜12（1文字または2文字）
    const day = String(now.getDate()).padStart(2, "0");
    const weekday = now.toLocaleDateString("ja-JP", { weekday: "short" }); // "月", "火", etc.
    setDate(`${month}/${day}(${weekday})`);
    // HH:mm
    setTime(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  };

  const updateColumnWidth = () => {
    const header = document.getElementById("header-base");
    const body = document.getElementById("body-base");
    if (header && body) {
      setClientWidth(header.clientWidth); // ヘッダー部の幅（スクロールバーなし）
      setBarWidth(header.clientWidth - body.clientWidth);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      {props.accountType === "group" && (
        <StaffSelector
          staffMaster={props.staffMaster}
          selectedStaff={props.selectedStaff}
          setSelectedStaff={props.setSelectedStaff}
        />
      )}
      <div
        style={{
          flex: 1,
          marginTop: props.accountType === "group" ? "49px" : "0",
          position: "relative",
          height:
            props.accountType === "group"
              ? "calc(100vh - 49px)"
              : "calc(100vh)",
        }}
      >
        <TimeTableHeader date={date} time={time} />
        <div
          id="body-base"
          style={{
            overflowY: "scroll",
            height:
              props.accountType === "group"
                ? "calc(100vh - 49px - 48px - 24px - 96px)"
                : "calc(100vh - 49px - 24px - 96px)",
          }}
        >
          <TimeTableBody
            date={date}
            startTime={props.startTime}
            endTime={props.endTime}
            clientWidth={clientWidth}
            barWidth={barWidth}
            currentTime={time}
            plans={props.plans}
            results={props.results}
            taskMasters={props.taskMasters}
          />
          <FunctionButtons taskMasters={props.taskMasters} />
        </div>
        <TimeTableFooter plans={props.plans} results={props.results} />
      </div>
    </div>
  );
};

export default ContentsZone;
