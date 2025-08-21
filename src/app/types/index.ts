// 型定義ファイル
export const MIN_WIDTH = "1280px";

export enum OperationMode {
  View = "view",
  Edit = "edit",
}

export type AccountType = "personal" | "group";

export type TaskType = {
  id: string;
  label: string;
  type: number;
  priority: number;
};

export type PlanType = {
  id: string;
  taskId: string;
  startTime: string;
  endTime: string;
  date: string;
  staffId: string;
};

export type ResultType = {
  id: string;
  taskId: string;
  startTime: string;
  endTime: string;
  date: string;
  staffId: string;
};
