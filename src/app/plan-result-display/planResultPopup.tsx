import React from "react";
import { Button, Checkbox, MenuItem, Select, TextField } from "@mui/material";
import {
  POPUP_COMMON_BUTTON_COLOR,
  POPUP_COMMON_SHADE_STYLE,
  POPUP_ROW_HEIGHT,
} from "../utils";

const styles = {
  mask: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    display: "flex",
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  base: {
    width: "400px",
    height: "352px",
    backgroundColor: "#fff",
    borderRadius: "30px",
    padding: "24px",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #A0B8CD",
    boxSizing: "border-box" as const,
  },
  head: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: POPUP_ROW_HEIGHT,
    marginTop: "-10px",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: POPUP_ROW_HEIGHT,
  },
  separator: {
    width: "100%",
    height: "1px",
    margin: "8px 0",
    backgroundColor: "#A0B8CD",
  },
};
const PlanResultPopup = () => {
  return (
    <div id="plan-result-modal" style={POPUP_COMMON_SHADE_STYLE}>
      <div style={styles.base}>
        <div style={styles.head}>
          <h3>実績編集</h3>
          <h3>選択中作業：連絡票確認</h3>
        </div>
        <div style={styles.row}>
          <Button
            style={{ backgroundColor: "#00B0F0", color: "#fff", width: "10em" }}
          >
            実績編集
          </Button>
          <Button style={{ ...POPUP_COMMON_BUTTON_COLOR, width: "10em" }}>
            作業差し込み
          </Button>
        </div>
        <div style={styles.row}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: "110px" }}>開始時刻</div>
            <Select sx={{ height: "38px", width: "6em" }}>
              <MenuItem value={1}>00:00</MenuItem>
              <MenuItem value={2}>00:05</MenuItem>
              <MenuItem value={3}>00:10</MenuItem>
            </Select>
          </div>
          ～
          <Select sx={{ height: "38px", width: "6em" }}>
            <MenuItem value={1}>00:00</MenuItem>
            <MenuItem value={2}>00:05</MenuItem>
            <MenuItem value={3}>00:10</MenuItem>
          </Select>
        </div>
        <div style={styles.row}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: "110px" }}>終了時刻</div>
            <Select sx={{ height: "38px", width: "6em" }}>
              <MenuItem value={1}>00:00</MenuItem>
              <MenuItem value={2}>00:05</MenuItem>
              <MenuItem value={3}>00:10</MenuItem>
            </Select>
          </div>
          ～
          <Select sx={{ height: "38px", width: "6em" }}>
            <MenuItem value={1}>00:00</MenuItem>
            <MenuItem value={2}>00:05</MenuItem>
            <MenuItem value={3}>00:10</MenuItem>
          </Select>
        </div>
        <div style={styles.row}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: "110px" }}>実績数量入力</div>
            <TextField
              sx={{
                "& .MuiInputBase-input": {
                  padding: "7px 4px", // 上下左右のパディング
                },
                width: "6em",
              }}
            ></TextField>
            <div style={{ marginLeft: "8px" }}>個</div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <label htmlFor="invalid-qty" style={{ cursor: "pointer" }}>
              数量なし
            </label>
            <Checkbox id="invalid-qty" style={{ paddingRight: 0 }}></Checkbox>
          </div>
        </div>
        <div style={styles.separator}></div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: POPUP_ROW_HEIGHT,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "180px",
            }}
          >
            <Button style={POPUP_COMMON_BUTTON_COLOR}>キャンセル</Button>
            <Button style={POPUP_COMMON_BUTTON_COLOR}>登録</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanResultPopup;
