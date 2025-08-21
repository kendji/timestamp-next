import React, { useEffect, useState } from "react";
import { Button } from "@mui/material";

const styles = {
  buttonA: {
    color: "#14AAAA",
    padding: "4px",
    width: "2em",
    height: "1em",
    minWidth: 0,
  },
  buttonB: {
    color: "#4DD4F2",
    padding: "4px",
    width: "2em",
    height: "1em",
    minWidth: 0,
  },
};

const CalendarArea = () => {
  const [calendar, setCalendar] = useState<(number | null)[][]>([]);

  useEffect(() => {
    const getCalendarMatrix = (year: number, month: number) => {
      const firstDay = new Date(year, month - 1, 1).getDay();
      const daysInMonth = new Date(year, month, 0).getDate();
      const calendar: (number | null)[] = [];

      // 先頭の空白
      for (let i = 0; i < firstDay; i++) {
        calendar.push(null);
      }
      // 日付セル
      for (let d = 1; d <= daysInMonth; d++) {
        calendar.push(d);
      }
      // 末尾の空白
      while (calendar.length % 7 !== 0) {
        calendar.push(null);
      }
      // 週ごとに分割
      const weeks = [];
      for (let i = 0; i < calendar.length; i += 7) {
        weeks.push(calendar.slice(i, i + 7));
      }
      return weeks;
    };

    // 例: 2024年10月のカレンダー
    const weeks = getCalendarMatrix(2024, 10);
    setCalendar(weeks);
  }, []);

  return (
    <div
      style={{
        display: "block",
        padding: "0 16px",
        flex: 1,
        justifyContent: "end",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          padding: "8px 0px",
          justifyContent: "end",
          alignItems: "center",
        }}
      >
        <Button style={styles.buttonA}>◀</Button>
        <span style={{ fontWeight: "bold" }}>2024年</span>
        <Button style={styles.buttonA}>▶</Button>　
        <Button style={styles.buttonB}>◀</Button>
        <span style={{ fontWeight: "bold" }}>10月</span>
        <Button sx={styles.buttonB}>▶</Button>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "60%",
        }}
      >
        {calendar.map((week, weekIndex) => (
          <div
            key={weekIndex}
            style={{
              display: "flex",
              fontSize: "10px",
            }}
          >
            {week.map((day, dayIndex) => (
              <div
                key={dayIndex}
                style={{
                  width: "2em",
                  height: "1em",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flex: 1,
                }}
              >
                {day}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarArea;
