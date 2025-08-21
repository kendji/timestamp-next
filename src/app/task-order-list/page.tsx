"use client";

import React from "react";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import StaffAppBar from "./staffAppBar";

const styles = {
  container: {
    padding: "48px 16px 16px 16px",
  },
  button: {
    backgroundColor: "#409EFF",
    color: "#fff",
    "&:hover": { backgroundColor: "#357ae8" },
    height: "43px",
    marginBottom: "2em",
    marginTop: "1em",
  },
};

const TaskOrderList = () => {
  const router = useRouter();

  const goToRecordEditCheck = () => {
    router.push("/record-edit-check");
  };
  const goToPlanResultDisplay = () => {
    router.push("/plan-result-display");
  };

  return (
    <>
      <StaffAppBar />
      <div style={styles.container}>
        <h1>Task Order List</h1>
        <div style={{ display: "flex" }}>
          <Button sx={styles.button} onClick={goToRecordEditCheck}>
            No.3 実績編集確認画面
          </Button>
          <div style={{ width: "1em" }} />
          <Button sx={styles.button} onClick={goToPlanResultDisplay}>
            No.4 計画実績表示画面
          </Button>
        </div>
      </div>
    </>
  );
};

export default TaskOrderList;
