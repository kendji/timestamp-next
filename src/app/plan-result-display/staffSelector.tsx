import React from "react";
import { Button } from "@mui/material";

const styles = {
  base: {
    width: "160px",
    marginTop: "48px",
    borderRight: "1px solid #000",
    padding: "16px 4px 0 4px",
    height: "calc(100vh - 48px)",
    boxSizing: "border-box" as const,
  },
  buttonOdd: {
    width: "100%",
    height: "48px",
    fontSize: "20px",
    justifyContent: "flex-start",
    color: "black",
    backgroundColor: "#DAE3F3",
    border: "2px solid #475F85",
    marginBottom: "3px",
    paddingLeft: "12px",
    borderRadius: "10px",
  },
  buttonEven: {
    width: "100%",
    height: "48px",
    fontSize: "20px",
    justifyContent: "flex-start",
    color: "white",
    backgroundColor: "#00B0F0",
    border: "2px solid #475F85",
    marginBottom: "3px",
    paddingLeft: "12px",
    borderRadius: "10px",
  },
};

export interface StaffSelectorProps {
  staffMaster: { id: string; name: string }[];
  selectedStaff?: string | null;
  setSelectedStaff?: (id: string) => void;
}

const StaffSelector = (props: StaffSelectorProps) => {
  return (
    <div style={styles.base}>
      {props.staffMaster.map((staff, index) => (
        <Button
          key={staff.id}
          sx={(index + 1) % 2 === 0 ? styles.buttonEven : styles.buttonOdd}
          onClick={() => props.setSelectedStaff?.(staff.id)}
          style={
            staff.id === props.selectedStaff ? { border: "6px solid red" } : {}
          }
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flex: 1,
            }}
          >
            <div>{staff.name}</div>
            <div
              style={{
                display: staff.id === props.selectedStaff ? "block" : "none",
              }}
            >
              ▶
            </div>
          </div>
        </Button>
      ))}
    </div>
  );
};

export default StaffSelector;
