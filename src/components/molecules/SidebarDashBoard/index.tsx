'use client';

import { signOut } from 'next-auth/react';

export const SidebarDashBoard: React.FC = () => {
  const handleLogout = async () => {
    await signOut({
      redirect: true,
      callbackUrl: '/login',
    });
  };

  return (
    <div className="w-32 min-h-screen bg-green-sidebar flex flex-col relative">
      <div className="absolute top-[100px] text-white flex flex-col gap-8">
        <button className="flex flex-col items-center">
          <img src="/images/icon-upload-dashboard.png" alt="" />
          <p className="text-xl font-bold">出力</p>
        </button>

        <button className="flex flex-col items-center">
          <img src="/images/icon-download.png" alt="" />
          <p className="text-xl font-bold">入力</p>
        </button>
      </div>

      <button
        className="absolute bottom-5 left-0 text-nowrap btn-primary-dashboard text-base w-full"
        onClick={() => handleLogout()}
      >
        ログアウト
      </button>
    </div>
  );
};
