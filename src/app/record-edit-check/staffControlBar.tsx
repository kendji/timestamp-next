import React, { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { MIN_WIDTH, OperationMode } from "../types";
import { updateClock } from "../utils";
import { useRouter } from "next/navigation";
import Dropdown from "./dropdown";

const styles = {
  controlBar: {
    position: "fixed" as const,
    top: "48px",
    left: 0,
    width: "100%",
    minWidth: MIN_WIDTH,
    height: "120px",
    overflowX: "auto" as const,
    display: "flex",
    padding: "16px",
    alignItems: "center" as const,
    justifyContent: "space-between" as const,
    boxSizing: "border-box" as const,
    zIndex: 100,
    backgroundColor: "#fff",
  },
  leftComponents: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between" as const,
  },
  rightComponents: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "300px",
    paddingLeft: "16px",
  },
  rightComponents2: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "360px",
    paddingLeft: "16px",
  },
  buttonPrint: {
    backgroundColor: "#A6A6A6",
    color: "#000",
    "&:hover": { backgroundColor: "#409EFF" },
    width: "4em",
    height: "38px",
    border: "1px solid #409EFF",
  },
  buttonEdit: {
    backgroundColor: "#A6A6A6",
    color: "#000",
    "&:hover": { backgroundColor: "#409EFF" },
    width: "4em",
    height: "38px",
    border: "1px solid #409EFF",
  },
  buttonClose: {
    backgroundColor: "#A6A6A6",
    color: "#000",
    "&:hover": { backgroundColor: "#409EFF" },
    width: "8em",
    height: "38px",
    border: "1px solid #409EFF",
  },
  buttonSave: {
    backgroundColor: "#A6A6A6",
    color: "#000",
    "&:hover": { backgroundColor: "#409EFF" },
    width: "7em",
    height: "38px",
    border: "1px solid #409EFF",
  },
  buttonCancel: {
    backgroundColor: "#A6A6A6",
    color: "#000",
    "&:hover": { backgroundColor: "#409EFF" },
    width: "7em",
    height: "38px",
    border: "1px solid #409EFF",
  },
  nameArea: {
    width: "140px",
    textAlign: "center" as const,
  },
};

export interface StaffControlBarProps {
  mode: OperationMode;
  setMode: (mode: OperationMode) => void;
  staffs: { id: string; name: string }[];
  storeName: string;
  departmentName: string;
  onSave: () => void;
  onCancel: () => void;
}

const StaffControlBar = (props: StaffControlBarProps) => {
  const router = useRouter();

  const [dropDownOptions, setDropDownOptions] = useState<
    { value: string; label: string }[]
  >([]);
  const [staffId, setStaffId] = useState<string>("");
  const [clock, setClock] = useState<string>("6月16日 11:10");

  // スタッフのドロップダウンオプション値を設定
  useEffect(() => {
    setDropDownOptions(
      props.staffs.map((staff) => ({
        value: staff.id,
        label: `${staff.name}さん`,
      }))
    );
  }, [props.staffs]);

  // スタッフIDの選択更新
  useEffect(() => {
    setStaffId(dropDownOptions[0]?.value ?? "");
  }, [dropDownOptions]);

  // 時刻の更新
  useEffect(() => {
    setClock(updateClock());
    const timer = setInterval(() => setClock(updateClock()), 1000);
    return () => clearInterval(timer);
  }, []);

  const onEditBtn = () => {
    props.setMode(OperationMode.Edit);
  };

  const onCancelBtn = () => {
    props.onCancel();
  };

  const onPrintBtn = () => {
    alert("印刷機能は未実装です");
  };

  const onCloseBtn = () => {
    router.back();
  };

  const onSaveBtn = () => {
    props.onSave();
  };

  return (
    <div style={styles.controlBar}>
      <div style={styles.leftComponents}>
        <h2>実績一覧確認</h2>
        <div>{clock}</div>
        <div>
          {props.storeName}店　{props.departmentName}部門
        </div>
        {props.mode === OperationMode.View ? (
          <Dropdown
            options={
              0 < dropDownOptions.length
                ? dropDownOptions
                : [{ value: "", label: "" }]
            }
            value={staffId}
            onChange={(value: string) => setStaffId(value)}
            sx={{ width: "200px", height: "38px" }}
            isEditing={false}
          />
        ) : (
          <div style={styles.nameArea}>{`${
            dropDownOptions.find((option) => option.value === staffId)?.label ??
            ""
          }`}</div>
        )}
      </div>
      {props.mode === OperationMode.View ? (
        <div style={styles.rightComponents}>
          <Button sx={styles.buttonPrint} onClick={onPrintBtn}>
            印刷
          </Button>
          <Button sx={styles.buttonEdit} onClick={onEditBtn}>
            編集
          </Button>
          <Button sx={styles.buttonClose} onClick={onCloseBtn}>
            閉じる
          </Button>
        </div>
      ) : (
        <div style={styles.rightComponents2}>
          <Button sx={styles.buttonSave} onClick={onSaveBtn}>
            登録
          </Button>
          <Button sx={styles.buttonCancel} onClick={onCancelBtn}>
            キャンセル
          </Button>
          <Button sx={styles.buttonClose} onClick={onCloseBtn}>
            閉じる
          </Button>
        </div>
      )}
    </div>
  );
};

export default StaffControlBar;
