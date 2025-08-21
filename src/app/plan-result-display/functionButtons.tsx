import React, { useEffect } from "react";
import { Button } from "@mui/material";
import { MoreHoriz } from "@mui/icons-material";
import { calcTaskColor } from "../utils";

export interface FunctionButtonsProps {
  taskMasters: { id: string; label: string; type: number; priority: number }[];
}

const FunctionButtons = (props: FunctionButtonsProps) => {
  const [sortedMaster, setSortedMaster] = React.useState<
    { id: string; label: string; type: number; priority: number }[]
  >([]);
  useEffect(() => {
    // 初期化処理
    setSortedMaster(
      props.taskMasters
        .filter((task) => task.priority > -1)
        .sort((a, b) => a.priority - b.priority)
    );
  }, [props.taskMasters]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        left: 0,
        right: 0,
        height: "96px",
        backgroundColor: "#fff",
        padding: "6px",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1px solid #aaa",
      }}
    >
      {sortedMaster.map((task) => {
        if (-1 < task.priority) {
          const { bgColor, fgColor } = calcTaskColor(task.type);
          return (
            <Button
              key={task.id}
              style={{
                color: fgColor,
                backgroundColor: bgColor,
                fontSize: "16px",
                boxSizing: "border-box",
                width: "80px",
                height: "80px",
                padding: "6px 15px",
                boxShadow: "3px 3px 6px rgba(0,0,0,0.6)",
                borderTopLeftRadius: 6,
                borderTopRightRadius: 0,
                borderBottomRightRadius: 6,
                borderBottomLeftRadius: 0,
              }}
            >
              <div>{task.label}</div>
            </Button>
          );
        }
      })}
      <Button
        style={{
          color: "#fff",
          backgroundColor: "#5B9BD5",
          fontSize: "16px",
          boxSizing: "border-box",
          width: "80px",
          height: "80px",
          padding: "6px 15px",
          boxShadow: "3px 3px 6px rgba(0,0,0,0.6)",
          borderTopLeftRadius: 6,
          borderTopRightRadius: 0,
          borderBottomRightRadius: 6,
          borderBottomLeftRadius: 0,
        }}
      >
        <MoreHoriz />
      </Button>
    </div>
  );
};

export default FunctionButtons;
