import React, { useEffect } from "react";
import { ResultType, TaskType } from "../types";
import { calcTaskColor } from "../utils";

export interface ResultsProps {
  clientWidth: number;
  results: ResultType[];
  startHour: number;
  taskMasters: TaskType[];
}

const Results = (props: ResultsProps) => {
  const [taskKeyValue, setTaskKeyValue] = React.useState<{
    [key: string]: TaskType | undefined;
  }>({});

  useEffect(() => {
    const taskMap: { [key: string]: TaskType | undefined } = {};
    props.taskMasters.forEach((task) => {
      taskMap[task.id] = task;
    });
    setTaskKeyValue(taskMap);
  }, [props.taskMasters]);

  return (
    <div>
      {props.results.map((result) => {
        const left = props.clientWidth * 0.5;
        const width = props.clientWidth * 0.2;
        const top =
          (parseInt(result.startTime.split(":")[0]) - props.startHour) * 97 +
          (97 / 60) * parseInt(result.startTime.split(":")[1]);
        const height =
          (parseInt(result.endTime.split(":")[0]) - props.startHour) * 97 +
          (97 / 60) * parseInt(result.endTime.split(":")[1]) -
          top -
          1;
        const { bgColor, fgColor } = calcTaskColor(
          taskKeyValue[result.taskId]?.type ?? 0
        );
        return (
          <div
            key={result.id}
            style={{
              position: "absolute",
              left: left,
              top: top,
              width: width - 1,
              height: height,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: fgColor,
              backgroundColor: bgColor,
              borderTopLeftRadius: 6,
              borderTopRightRadius: 0,
              borderBottomRightRadius: 6,
              borderBottomLeftRadius: 0,
              boxShadow: "3px 3px 6px rgba(0,0,0,0.6)",
              fontSize: `${30 <= height * 0.6 ? 30 : height * 0.6}px`,
              fontWeight: 400,
            }}
          >
            <div>{taskKeyValue[result.taskId]?.label}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Results;
