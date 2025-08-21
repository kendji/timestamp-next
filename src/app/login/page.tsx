"use client";

import { Button, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "../context/appContext";

const styles = {
  pageBase: {
    width: "100%",
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  titleGradient: {
    background: "linear-gradient(135deg, #DEB132, #BE6301)",
    WebkitBackgroundClip: "text", // 文字部分だけに背景を適用
    WebkitTextFillColor: "transparent", // 文字色を透明にして背景を見せる
  },
  contentBase: {
    width: "428px",
    textAlign: "center" as const,
  },
  card: {
    border: "2px solid #DEB132",
    borderRadius: "4px",
    padding: "16px 2em",
    margin: "16px 0",
  },
  loginLabel: {
    marginBottom: "2em",
  },
  textField: {
    marginBottom: "1.5em",
    "& .MuiInputBase-input": {
      padding: "10px 14px", // 上下左右のパディング
    },
  },
  loginButton: {
    backgroundColor: "#409EFF",
    color: "#fff",
    "&:hover": { backgroundColor: "#357ae8" },
    width: "100%",
    height: "43px",
    marginBottom: "2em",
    marginTop: "1em",
  },
  label: {
    textAlign: "left" as const,
    marginBottom: "0.25em",
  },
};

const Login = () => {
  const router = useRouter();

  const [valueLogin, setValueLogin] = useState("");
  const [errorMessageLogin, setErrorMessageLogin] = useState("");
  const [hasErrorLogin, setHasErrorLogin] = useState(false);

  const [valuePassword, setValuePassword] = useState("");
  const [errorMessagePassword, setErrorMessagePassword] = useState("");
  const [hasErrorPassword, setHasErrorPassword] = useState(false);

  const { setIsLoggedIn } = useAppContext();

  useEffect(() => {
    setTimeout(() => {
      if (valueLogin === "") {
        setHasErrorLogin(true);
        setErrorMessageLogin("ログインIDが入力されていません。");
      } else {
        setHasErrorLogin(false);
        setErrorMessageLogin("");
      }
    }, 1000);
  }, []);

  const handleChangeLogin = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValueLogin(event.target.value);
  };

  const handleChangePassword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValuePassword(event.target.value);
  };

  const goToTop = () => {
    setIsLoggedIn(true);
    router.push("/task-order-list"); // プログラムで遷移
  };

  const goToTopAdmin = () => {
    setIsLoggedIn(true);
    router.push("/admin-task-order-list"); // プログラムで遷移
  };

  return (
    <div style={styles.pageBase}>
      <div style={styles.contentBase}>
        <h1 style={styles.titleGradient}>TIME PICKER</h1>
        <div style={styles.card}>
          <div style={styles.loginLabel}>
            <h2>ログイン</h2>
          </div>
          <div style={styles.label}>ログインID</div>
          <TextField
            placeholder="ログインID" // プレースホルダー
            error={hasErrorLogin} // エラー状態（true/false）
            helperText={errorMessageLogin} // エラー時のメッセージ
            value={valueLogin} // 入力値
            onChange={handleChangeLogin} // 入力変更時の処理
            sx={styles.textField} // スタイル
            fullWidth
          />
          <div style={styles.label}>パスワード</div>
          <TextField
            placeholder="パスワード" // プレースホルダー
            type="password" // パスワード入力
            error={hasErrorPassword} // エラー状態（true/false）
            helperText={errorMessagePassword} // エラー時のメッセージ
            value={valuePassword} // 入力値
            onChange={handleChangePassword} // 入力変更時の処理
            sx={styles.textField} // スタイル
            fullWidth
          />
          <div style={{ display: "block" }}>
            <Button sx={styles.loginButton} onClick={goToTop}>
              ログイン（モックスタッフ）
            </Button>
            <Button sx={styles.loginButton} onClick={goToTopAdmin}>
              ログイン（モック管理者）
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
