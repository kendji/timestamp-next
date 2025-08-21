import React from "react";

const styles = {
  appBar: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#14B891",
    height: "48px",
    zIndex: 100,
  },
};

const StaffAppBar = () => {
  return <div style={styles.appBar}></div>;
};

export default StaffAppBar;
