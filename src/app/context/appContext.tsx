"use client";

import React, { createContext, useContext, useState } from "react";

type AppContextType = {
  isLoggedIn: boolean;
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

// 1. Contextの作成
const AppContext = createContext<AppContextType | undefined>(undefined);

// 2. Providerコンポーネント
export const AppContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const value = { isLoggedIn, setIsLoggedIn };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// 3. Contextを使うカスタムフック
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useAppContext must be used within AppContextProvider");
  return context;
};
