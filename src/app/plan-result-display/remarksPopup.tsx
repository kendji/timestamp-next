import React from "react";
import { Button, Checkbox, MenuItem, Select, TextField } from "@mui/material";
import { POPUP_ROW_HEIGHT } from "../../utils";

const RemarksPopup = () => {
  return (
    <div
      id="plan-result-modal"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        display: "flex",
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(255, 255, 255, 0.5)",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          width: "400px",
          height: "418px",
          backgroundColor: "#fff",
          borderRadius: "30px",
          padding: "24px",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid #A0B8CD",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "40px",
            marginTop: "-10px",
          }}
        >
          <h3>摘要編集　　：整理整頓</h3>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "30px",
          }}
        >
          <h3>作業カテゴリ：バックヤード</h3>
        </div>
        <div>
          <div
            style={{
              margin: "14px 0 4px 0",
            }}
          >
            定型文を選ぶ
          </div>
          <Select sx={{ height: "38px", width: "100%" }}>
            <MenuItem value={1}>00:00</MenuItem>
            <MenuItem value={2}>00:05</MenuItem>
            <MenuItem value={3}>00:10</MenuItem>
          </Select>
        </div>
        <div>
          <div
            style={{
              margin: "14px 0 4px 0",
            }}
          >
            任意でテキストを入力する
          </div>
          <TextField
            multiline
            minRows={4}
            sx={{ marginBottom: "8px", width: "100%" }}
          />
        </div>
        <div
          style={{
            width: "100%",
            height: "1px",
            margin: "8px 0",
            backgroundColor: "#A0B8CD",
          }}
        ></div>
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
            <Button style={{ backgroundColor: "#9DC3E6", color: "#000" }}>
              キャンセル
            </Button>
            <Button style={{ backgroundColor: "#9DC3E6", color: "#000" }}>
              登録
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RemarksPopup;
