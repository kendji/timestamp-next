import React from "react";
import DateArea from "./dateArea";
import CalendarArea from "./calendarArea";
import { MIN_WIDTH } from "@/app/types";

const styles = {
  toolbar: {
    position: "fixed" as const,
    top: "48px",
    left: 0,
    right: 0,
    backgroundColor: "#F2F2F2",
    height: "174px",
    zIndex: 100,
    padding: "16px",
    display: "flex",
    alignItems: "start",
    justifyContent: "space-between",
    gap: "16px",
    minWidth: MIN_WIDTH,
  },
  leftSide: {
    display: "flex",
    width: "50%",
    border: "2px solid #71DCF1",
    backgroundColor: "#fff",
  },
  splitter: {
    height: "calc(100% - 24px)",
    width: "1px",
    backgroundColor: "#000",
    margin: "12px 0",
  },
  rightSide: { width: "50%" },
};

const AdminToolBar = () => {
  return (
    <div style={styles.toolbar}>
      <div style={styles.leftSide}>
        <div style={{ display: "flex", width: "100%" }}>
          <DateArea />
          <div style={styles.splitter}></div>
          <CalendarArea />
        </div>
      </div>
      <div style={styles.rightSide}></div>
    </div>
  );
};

export default AdminToolBar;
