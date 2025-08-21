import React from "react";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { MIN_WIDTH } from "@/app/types";

const styles = {
  appBar: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#3CB7BF",
    height: "48px",
    zIndex: 100,
    padding: "0 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minWidth: MIN_WIDTH,
  },
};

const AdminAppBar = () => {
  const router = useRouter();

  const logout = () => {
    router.push("/");
  };

  return (
    <div style={styles.appBar}>
      <img src={"/assets/timestamp01.png"} alt="Logo" />
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{ fontSize: "20px", marginRight: "16px" }}>隊務　太郎</div>
        <Button
          style={{
            backgroundColor: "#60D8F2",
            color: "#000",
            borderRadius: "20px",
            width: "120px",
          }}
          onClick={logout}
        >
          ログアウト
        </Button>
      </div>
    </div>
  );
};

export default AdminAppBar;
