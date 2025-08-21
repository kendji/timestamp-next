import React, { useEffect, useState } from "react";
import "./timeTableBody.scss";
import { PlanType, TaskType, ResultType } from "../../types";
import Plans from "./plans";
import Results from "./results";

export interface TimeTableBodyProps {
  date: string;
  startTime: string;
  endTime: string;
  clientWidth: number;
  barWidth: number;
  currentTime: string;
  plans: PlanType[];
  results: ResultType[];
  taskMasters: TaskType[];
}

const TimeTableBody = (props: TimeTableBodyProps) => {
  const [start, setStart] = useState<number>(0);
  const [end, setEnd] = useState<number>(0);
  const [barTop, setBarTop] = useState<number | null>(null);
  //const [barWidth, setBarWidth] = useState<number>(0);

  useEffect(() => {
    const startHour = parseInt(props.startTime.split(":")[0]);
    setStart(startHour);
    const endHour = parseInt(props.endTime.split(":")[0]);
    setEnd(endHour);
  }, [props.startTime, props.endTime]);

  useEffect(() => {
    const curHour = parseInt(props.currentTime.split(":")[0]);
    const curMinute = parseInt(props.currentTime.split(":")[1]);
    const startHour = parseInt(props.startTime.split(":")[0]);
    const startMinute = parseInt(props.startTime.split(":")[1]);
    const hourOffset = curHour - startHour;
    const minuteOffset = curMinute - startMinute;
    if (0 <= hourOffset && 0 <= minuteOffset) {
      const top = hourOffset * 97 + (97 * minuteOffset) / 60;
      setBarTop(top);
    } else {
      setBarTop(null);
    }
  }, [props.currentTime, props.startTime, props.endTime]);

  const renderRows = () => {
    const hourSets = [];
    for (let hour = start; hour < end; hour++) {
      const row = (
        <React.Fragment key={hour}>
          <tr>
            <td
              rowSpan={4}
              style={{
                textAlign: "center",
                borderRight: "1px solid #efefef",
                borderBottom: "1px solid #888",
              }}
            >
              <div>{hour.toString().padStart(2, "0")}</div>
            </td>
            <td
              style={{
                textAlign: "center",
                borderRight: "1px solid #888",
              }}
            >
              <div>00</div>
            </td>
            <td style={{ borderRight: "1px solid #888" }}>
              <div>&nbsp;</div>
            </td>
            <td style={{ borderRight: "1px solid #888" }}>
              <div>&nbsp;</div>
            </td>
            <td>
              <div>&nbsp;</div>
            </td>
          </tr>
          <tr>
            <td
              style={{
                textAlign: "center",
                borderRight: "1px solid #888",
              }}
            >
              <div>15</div>
            </td>
            <td style={{ borderRight: "1px solid #888" }}>
              <div>&nbsp;</div>
            </td>
            <td style={{ borderRight: "1px solid #888" }}>
              <div>&nbsp;</div>
            </td>
            <td>
              <div>&nbsp;</div>
            </td>
          </tr>
          <tr>
            <td
              style={{
                textAlign: "center",
                borderRight: "1px solid #888",
              }}
            >
              <div>30</div>
            </td>
            <td style={{ borderRight: "1px solid #888" }}>
              <div>&nbsp;</div>
            </td>
            <td style={{ borderRight: "1px solid #888" }}>
              <div>&nbsp;</div>
            </td>
            <td>
              <div>&nbsp;</div>
            </td>
          </tr>
          <tr>
            <td
              style={{
                textAlign: "center",
                borderRight: "1px solid #888",
                borderBottom: "1px solid #888",
              }}
            >
              <div>45</div>
            </td>
            <td
              style={{
                borderRight: "1px solid #888",
                borderBottom: "1px solid #888",
              }}
            >
              <div>&nbsp;</div>
            </td>
            <td
              style={{
                borderRight: "1px solid #888",
                borderBottom: "1px solid #888",
              }}
            >
              <div>&nbsp;</div>
            </td>
            <td>
              <div>&nbsp;</div>
            </td>
          </tr>
        </React.Fragment>
      );
      hourSets.push(row);
    }
    return hourSets;
  };

  const width = props.clientWidth - props.barWidth;
  const barWidth = props.clientWidth * 0.7;
  const col1 =
    width === 0 ? "5%" : `${((props.clientWidth * 0.05) / width) * 100}%`;
  const col2 =
    width === 0 ? "5%" : `${((props.clientWidth * 0.05) / width) * 100}%`;
  const col3 =
    width === 0 ? "40%" : `${((props.clientWidth * 0.4) / width) * 100}%`;
  const col4 =
    width === 0 ? "20%" : `${((props.clientWidth * 0.2) / width) * 100}%`;
  return width === 0 ? (
    <></>
  ) : (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <table className="time-table-body">
        <colgroup>
          <col style={{ width: col1 }} />
          <col style={{ width: col2 }} />
          <col style={{ width: col3 }} />
          <col style={{ width: col4 }} />
        </colgroup>
        <tbody>{renderRows()}</tbody>
      </table>
      <Plans
        clientWidth={props.clientWidth}
        plans={props.plans}
        startHour={start}
        taskMasters={props.taskMasters}
      />
      <Results
        clientWidth={props.clientWidth}
        results={props.results}
        startHour={start}
        taskMasters={props.taskMasters}
      />
      {barTop && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: `${barTop - 2.5}px`,
            width: `${barWidth}px`,
            height: "5px",
            backgroundColor: "rgba(255,0,0,0.2)",
          }}
        ></div>
      )}
    </div>
  );
};

export default TimeTableBody;
