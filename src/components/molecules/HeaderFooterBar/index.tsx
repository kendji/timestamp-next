'use client';
import { Dropdown, MenuProps } from 'antd';
import { useRouter } from 'next/navigation';

import { siteConfig } from '@/config/site';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import SaveSuccessToast from '@/components/SaveSuccessToast';
import DeleteSuccessToast from '@/components/DeleteSuccessToast';
import SaveFailedToast from '@/components/SaveFailedToast';
import DeleteFailedToast from '@/components/DeleteFailedToast';

interface HeaderFooterBarProps {
  children?: React.ReactNode;
  titlePage?: string;
  onBackPage?: () => void;
  addNewRowTable?: () => void;
  saveData?: () => void;
  updateData?: () => void;
  deleteData?: () => void;
}

const HeaderFooterBar: React.FC<HeaderFooterBarProps> = ({
  children,
  titlePage,
  onBackPage,
  addNewRowTable,
  saveData,
  updateData,
  deleteData,
}) => {
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [showSaveFailedToast, setShowSaveFailedToast] = useState(false);
  const [showDeleteToast, setShowDeleteToast] = useState(false);
  const [showDeleteFailedToast, setShowDeleteFailedToast] = useState(false);


  // 保存処理
  const handleSaveClick = async () => {
    try {
      const success = await saveData?.(); // 👈 Promise<boolean>

      if (success) {
        setShowSaveToast(true);
      } else {
        setShowSaveFailedToast(true);
      }
    } catch (error) {
      console.error('保存処理中に例外:', error);
      setShowSaveFailedToast(true);
    }
  };



  // 更新処理
  const handleUpdateClick = async () => {
    try {
      const success = await updateData?.(); // 👈 Promise<boolean>

      if (success) {
        setShowSaveToast(true);
      } else {
        setShowSaveFailedToast(true);
      }
    } catch (error) {
      console.error('更新処理中に例外:', error);
      setShowSaveFailedToast(true);
    }
  };



  // 削除処理
  const handleDeleteClick = async () => {

    try {
      const success = await deleteData?.(); // 👈 Promise<boolean>

      if (success) {
        setShowDeleteToast(true);
      } else {
        setShowDeleteFailedToast(true);
      }
    } catch (error) {
      console.error('保存処理中に例外:', error);
      setShowDeleteFailedToast(true);
    }
  };

  const router = useRouter();
  const items: MenuProps['items'] = siteConfig.navItems.map((i) => {
    return {
      key: i.href,
      label: i.label,
    };
  });

  const handleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  };

  const handleChangePage: MenuProps['onClick'] = ({ key }) => {
    router.push(key);
  };

  return (
    <div className="flex items-center justify-between h-10 w-full bg-primary pl-[10px] pr-4 gap-6">
      <div className="flex items-center gap-4">
        {/* メニューアイコンをタイトルの左側に配置 */}
        <Dropdown menu={{ items, onClick: handleChangePage }} trigger={['click']}>
          <button onClick={(e) => e.preventDefault()} className="mr-2">
            <Menu className="cursor-pointer text-white" />
          </button>
        </Dropdown>

        <div className="flex-shrink-0 text-white font-bold text-base">{titlePage}</div>
        <div className="">{children}</div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 flex-nowrap">
          {/* 検索ボタン */}
          <button
            className="bg-white text-primary mx-10 px-2 py-1 rounded-md"
          // onClick={onSearch}
          >
            検索
          </button>

          {/*更新ボタンとトースト通知の親要素 */}
          <div className="relative">
            {/*更新ボタン */}
            <button
              className="bg-gray-500 text-white px-2 py-1 rounded-md"
              onClick={handleUpdateClick}
            >
              更新
            </button>
            {/*更新成功トースト */}
            {/* 保存 成功 */}
            {showSaveToast && (
              <SaveSuccessToast message="更新しました" onClose={() => setShowSaveToast(false)} />
            )}
            {/* 更新 失敗 */}
            {showSaveFailedToast && (
              <SaveFailedToast message="更新に失敗しました" onClose={() => setShowSaveFailedToast(false)} />
            )}

          </div>

          {/* 保存ボタンとトースト通知の親要素 */}
          <div className="relative">
            {/* 保存ボタン */}
            <button
              className="bg-blue-400 text-white px-2 py-1 rounded-md"
              onClick={handleSaveClick}
            >
              保存
            </button>
            {/* 保存成功トースト */}
            {/* 保存 成功 */}
            {showSaveToast && (
              <SaveSuccessToast message="保存しました" onClose={() => setShowSaveToast(false)} />
            )}
            {/* 保存 失敗 */}
            {showSaveFailedToast && (
              <SaveFailedToast message="保存に失敗しました" onClose={() => setShowSaveFailedToast(false)} />
            )}

          </div>

          {/* +追加ボタン */}
          <button
            className="bg-red-400 text-white mx-4 px-2 py-1 rounded-md"
            onClick={addNewRowTable}
          >
            +追加
          </button>

          {/* 削除ボタンとトースト通知の親要素 */}
          <div className="relative">

            {/* 削除ボタン */}
            <button
              className="bg-gray-500 text-white px-2 py-1 rounded-md"
              onClick={handleDeleteClick}
            >
              削除
            </button>
            {/* 削除成功トースト */}
            {/* 削除 成功 */}
            {showDeleteToast && (
              <DeleteSuccessToast message="削除しました" onClose={() => setShowDeleteToast(false)} />
            )}
            {/* 削除 失敗 */}
            {showDeleteFailedToast && (
              <DeleteFailedToast message="削除に失敗しました" onClose={() => setShowDeleteFailedToast(false)} />
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderFooterBar;