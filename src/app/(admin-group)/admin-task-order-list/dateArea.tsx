import React from "react";

const styles = {
  dateArea: {
    display: "block",
    flex: 1,
    padding: "0px 16px 0 16px",
    boxSizing: "border-box" as const,
  },
};

const DateArea = () => {
  return (
    <div style={styles.dateArea}>
      <div
        style={{
          display: "flex",
          fontWeight: "bold",
          fontSize: "27px",
          width: "100%",
        }}
      >
        <div
          style={{
            flex: 1,
          }}
        >
          2024年
        </div>
        <div style={{ transform: "translateX(10px)" }}>（月）</div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "end",
          alignItems: "end",
        }}
      >
        <div
          style={{
            fontSize: "64px",
            fontWeight: "bold",
            transform: "scale(1.2, 1)",
            marginRight: "0.1em",
          }}
        >
          10
        </div>
        <div style={{ fontSize: "48px", fontWeight: "bold" }}>月</div>
        <div
          style={{
            fontSize: "64px",
            fontWeight: "bold",
            transform: "scale(1.2, 1)",
            margin: "0 0.1em 0 0.1em",
          }}
        >
          7
        </div>
        <div style={{ fontSize: "48px", fontWeight: "bold" }}>日</div>
      </div>
    </div>
  );
};

export default DateArea;
