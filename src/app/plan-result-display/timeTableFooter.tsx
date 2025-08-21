import React, { useEffect, useState } from "react";
import "./timeTableFooter.scss";
import { PlanType, ResultType } from "../../types";

const styles = {
  base: {
    position: "absolute" as const,
    left: 0,
    right: 0,
    bottom: 0,
    height: "24px",
  },
  barFoot: {
    backgroundColor: "#9F9F9F",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    justifyContent: "center",
    height: "24px",
    borderRight: "1px solid #FFFFFF",
  },
};

export interface TimeTableFooterProps {
  plans: PlanType[];
  results: ResultType[];
}

const TimeTableFooter = (props: TimeTableFooterProps) => {
  const [totalPlanTime, setTotalPlanTime] = useState("");
  const [totalResultTime, setTotalResultTime] = useState("");

  useEffect(() => {
    // 計画の合計所要時間(時分単位)
    const totalPlanTime_ = props.plans.reduce((acc, plan) => {
      const [startHour, startMinute] = plan.startTime.split(":").map(Number);
      const [endHour, endMinute] = plan.endTime.split(":").map(Number);
      const planDuration =
        (endHour - startHour) * 60 + (endMinute - startMinute);
      return acc + planDuration;
    }, 0);
    let hour = Math.floor(totalPlanTime_ / 60);
    let minute = totalPlanTime_ % 60;
    if (hour === 0) {
      setTotalPlanTime(`${minute}分`);
    } else {
      setTotalPlanTime(`${hour}時間${minute}分`);
    }

    // 実績の合計所要時間(時分単位)
    const totalResultTime_ = props.results.reduce((acc, result) => {
      const [startHour, startMinute] = result.startTime.split(":").map(Number);
      const [endHour, endMinute] = result.endTime.split(":").map(Number);
      const resultDuration =
        (endHour - startHour) * 60 + (endMinute - startMinute);
      return acc + resultDuration;
    }, 0);
    hour = Math.floor(totalResultTime_ / 60);
    minute = totalResultTime_ % 60;
    if (hour === 0) {
      setTotalResultTime(`${minute}分`);
    } else {
      setTotalResultTime(`${hour}時間${minute}分`);
    }
  }, [props.plans, props.results]);

  return (
    <div style={styles.base}>
      <table className="time-table-footer">
        <colgroup>
          <col style={{ width: "5%" }} />
          <col style={{ width: "5%" }} />
          <col style={{ width: "40%" }} />
          <col style={{ width: "20%" }} />
          <col style={{ width: "30%" }} />
        </colgroup>
        <tfoot>
          <tr>
            <th colSpan={2}>
              <div style={styles.barFoot}>退社時間</div>
            </th>
            <th>
              <div style={styles.barFoot}>実働：{totalPlanTime}</div>
            </th>
            <th>
              <div style={styles.barFoot}>実働：{totalResultTime}</div>
            </th>
            <th>
              <div style={styles.barFoot}>&nbsp;</div>
            </th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default TimeTableFooter;
