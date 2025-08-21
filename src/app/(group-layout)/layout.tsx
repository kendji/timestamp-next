import { antdToken } from '@/config/antdToken';
import { ConfigProvider } from 'antd';

const MainPageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <ConfigProvider theme={antdToken}>
        <main className="w-full flex-grow">
          {children}
          {/* <ToastContainer /> */}
        </main>
      </ConfigProvider>

      <footer className="w-full flex items-center justify-center py-3">
        {/* <p className="text-primary">Footer Kanban</p> */}
      </footer>
    </>
  );
};

export default MainPageLayout;
