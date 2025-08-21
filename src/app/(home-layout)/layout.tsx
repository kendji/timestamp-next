'use client';

import { usePathname } from 'next/navigation';
import { NavbarDashBoard } from '@/components/molecules/NavbarDashBoard';
import { SidebarDashBoard } from '@/components/molecules/SidebarDashBoard';
import { mPlus1 } from '@/config/fonts';
import { ConfigProvider } from 'antd';

const MainPageLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  // 特定のパスのリスト - これらのパスではNavBarとSidebarを表示しない
  const hiddenNavBarPaths = [
    '/cool-settings',
    '/department-master',
    '/equipment-name-master',
    '/mixed-group-master',
    '/operation-time-settings',
    '/permission-settings',
    '/process-name-master',
    '/product-detail-settings',
    '/product-name-master',
    '/sub-process-name-master',
    '/task-group-master',
    '/task-name-master',
    '/user-settings',
    '/product-timetable',
    '/product-process-master'
  ];

  // パスが上記リストに含まれているかチェック
  const shouldHideNavbar = hiddenNavBarPaths.some(path => pathname.includes(path));

  return (
    <div>
      <ConfigProvider theme={{ token: { fontFamily: mPlus1.variable } }}>
        {!shouldHideNavbar && <NavbarDashBoard />}

        <div className="flex">
          {!shouldHideNavbar && <SidebarDashBoard />}

          <main className={`w-full flex-grow ${!shouldHideNavbar ? 'mt-20' : ''} p-5`}>
            {children}
          </main>
        </div>
      </ConfigProvider>
    </div>
  );
};

export default MainPageLayout;