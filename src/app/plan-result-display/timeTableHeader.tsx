import React from "react";
import "./timeTableHeader.scss";

const styles = {
  bar01: {
    backgroundColor: "#2DA2BB",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    letterSpacing: "1px",
    height: "24px",
  },
  bar02: {
    backgroundColor: "#A6CECC",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    justifyContent: "center",
    height: "24px",
  },
  bar03: {
    backgroundColor: "#9F9F9F",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    justifyContent: "center",
    height: "24px",
  },
  bar04: {
    backgroundColor: "#2DA2BB",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    justifyContent: "center",
    height: "24px",
  },
  bar05: {
    backgroundColor: "#85C7D6",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    justifyContent: "center",
    height: "24px",
  },
  bar06: {
    backgroundColor: "#E7E6E6",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    fontWeight: 500,
    justifyContent: "center",
    height: "24px",
  },
  button: {
    color: "#FFFFFF",
    cursor: "pointer",
    margin: "0 12px",
  },
};

export interface TimeTableHeaderProps {
  date: string;
  time: string;
}

const TimeTableHeader = (props: TimeTableHeaderProps) => {
  return (
    <div id="header-base">
      <table className="time-table-header">
        <colgroup>
          <col style={{ width: "5%" }} />
          <col style={{ width: "5%" }} />
          <col style={{ width: "40%" }} />
          <col style={{ width: "20%" }} />
          <col style={{ width: "30%" }} />
        </colgroup>
        <thead>
          <tr>
            <th colSpan={4}>
              <div style={styles.bar01}>
                <div style={styles.button}>＜</div>
                <div>
                  {props.date} {props.time}
                </div>
                <div style={styles.button}>＞</div>
              </div>
            </th>
            <th>
              <div style={styles.bar02}>摘要</div>
            </th>
          </tr>
          <tr>
            <th colSpan={2}>
              <div style={styles.bar03}>出社時間</div>
            </th>
            <th>
              <div style={styles.bar04}>計画</div>
            </th>
            <th>
              <div style={styles.bar05}>実績</div>
            </th>
            <th>
              <div style={styles.bar06}>&nbsp;</div>
            </th>
          </tr>
        </thead>
      </table>
    </div>
  );
};

export default TimeTableHeader;
