import React from "react";
import { AccountType } from "../types";

const styles = {
  appBar: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#2DA2BB",
    height: "48px",
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    color: "#FFFFFF",
    padding: "0 16px",
  },
};

export interface PlanRecordAppBarProps {
  accountType: AccountType | null;
  storeName: string;
  departmentName: string;
  staffName: string;
}

const PlanRecordAppBar = (props: PlanRecordAppBarProps) => {
  return (
    <>
      {props.accountType === "group" && (
        <div style={styles.appBar}>
          <div>
            {props.storeName} {props.departmentName} 表示中アカウント：
            {props.staffName}さん
          </div>
        </div>
      )}
    </>
  );
};

export default PlanRecordAppBar;
