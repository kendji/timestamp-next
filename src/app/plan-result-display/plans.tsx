import React, { useEffect } from "react";
import { PlanType, TaskType } from "../types";
import { calcPlanTaskColor } from "../utils";

export interface PlansProps {
  clientWidth: number;
  plans: PlanType[];
  startHour: number;
  taskMasters: TaskType[];
}

const Plans = (props: PlansProps) => {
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

  const convHM = (time: string) => {
    return time.split(":").map((item, index) => {
      return index === 2 ? (
        ""
      ) : (
        <span key={index}>
          {item}
          {index === 0 && ":"}
        </span>
      );
    });
  };

  return (
    <div>
      {props.plans.map((plan) => {
        const left = props.clientWidth * 0.1;
        const width = props.clientWidth * 0.4;
        const top =
          (parseInt(plan.startTime.split(":")[0]) - props.startHour) * 97 +
          (97 / 60) * parseInt(plan.startTime.split(":")[1]);
        const height =
          (parseInt(plan.endTime.split(":")[0]) - props.startHour) * 97 +
          (97 / 60) * parseInt(plan.endTime.split(":")[1]) -
          top -
          1;
        const { bgColor } = calcPlanTaskColor(
          taskKeyValue[plan.taskId]?.type ?? 0
        );
        return (
          <div
            key={plan.id}
            style={{
              position: "absolute",
              left: left,
              top: top,
              width: width - 1,
              height: height,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#000",
              backgroundColor: bgColor,
              borderTopLeftRadius: 6,
              borderTopRightRadius: 0,
              borderBottomRightRadius: 6,
              borderBottomLeftRadius: 0,
              boxShadow: "3px 3px 6px rgba(0,0,0,0.6)",
              fontSize: `${50 <= height * 0.6 ? 50 : height * 0.6}px`,
              fontWeight: 400,
            }}
          >
            <div>
              {taskKeyValue[plan.taskId]?.label}
              {95 < height && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 4,
                    fontSize: "10px",
                  }}
                >
                  {convHM(plan.startTime)}
                </div>
              )}
              {95 < height && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 4,
                    fontSize: "10px",
                  }}
                >
                  {convHM(plan.endTime)}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Plans;
