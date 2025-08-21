'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { SearchOutlined } from '@ant-design/icons';
import { Input, Button, Checkbox, Select, Form } from 'antd';
import type { TableColumnsType } from 'antd';

import { DataUserSetting } from '@/app/(group-layout)/user-settings/page';
import clsx from 'clsx';
import TableUI from '@/components/molecules/TableUI';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import { EModalType } from '@/utils/enum';
import { useRouter } from 'next/navigation';

import { s_m_user_mstCreateRequestDto, s_m_user_mstCreateResponseDto } from '@/app/api/shared/s_m_user_mst/CreateDto';
import { s_m_user_mstCreateController } from '@/app/api/shared/s_m_user_mst/s_m_user_mstCreateController';
import { ENDPOINT } from '@/app/api/shared/common/ENDPOINT';

interface UserSettingProps {
  dataSource: DataUserSetting[];
}

const UserSetting: React.FC<UserSettingProps> = ({ dataSource }: { dataSource: any }) => {
  // フォームデータの状態を追加
  const [editedData, setEditedData] = useState(dataSource);
  const titlePage = 'ユーザー設定';

  // dataSourceが変更されたら状態を更新
  useEffect(() => {
    setEditedData(dataSource);
  }, [dataSource]);

  // 入力値の変更を処理する関数（部門など単一フィールド用）
  const handleInputChange = (value: string, recordKey: string | number) => {
    const newData = [...editedData];
    const index = newData.findIndex(item => item.key === recordKey);
    if (index > -1) {
      newData[index].field1 = value;
      setEditedData(newData);
    }
  };

  // 配列フィールドの変更を処理する関数
  const handleArrayFieldChange = (value: string, recordKey: string | number, fieldName: string, index: number) => {
    const newData = [...editedData];
    const recordIndex = newData.findIndex(item => item.key === recordKey);
    if (recordIndex > -1) {
      newData[recordIndex][fieldName][index] = value;
      setEditedData(newData);
    }
  };

  const columns: TableColumnsType = [
    {
      title: <Checkbox />,
      key: 'action1',
      className: '!p-1',
      align: 'center' as const,
      width: 40,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, _record: any) => <Checkbox />,
    },

    // Column 部門*
    {
      title: (
        <div>
          部門<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      align: 'center' as const,
      width: 200,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, record: any) => (
        <Input
          defaultValue={record.field1}
          placeholder="選択してください"
          onChange={(e) => handleInputChange(e.target.value, record.key)}
        />
      ),
    },

    {
      title: <Checkbox />,
      key: 'action1',
      className: '!p-1',
      align: 'center' as const,
      width: 40,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, _record: any) => <Checkbox />,
    },

    // Column スタッフ名*
    {
      title: (
        <div>
          スタッフ名<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 200,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, record: any) => (
        <div className="flex flex-col">
          {record.field2.map((i: any, index: number) => (
            <div
              className={clsx('border-b flex items-center !px-2 h-10 border-gray-table', {
                'border-none': index === record.field2.length - 1,
              })}
              key={index}
            >
              <Input
                defaultValue={i}
                placeholder="スタッフ名"
                style={{ width: '100%' }}
                onChange={(e) => handleArrayFieldChange(e.target.value, record.key, 'field2', index)}
              />
            </div>
          ))}
        </div>
      ),
    },

    // Column ユーザーネーム*
    {
      title: (
        <div>
          ユーザーネーム<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      align: 'center' as const,
      className: '!p-0',
      width: 200,
      render: (_: any, record: any) => (
        <div className="flex flex-col">
          {record.field3.map((i: any, index: number) => (
            <div
              className={clsx('border-b flex items-center !px-2 h-10 border-gray-table', {
                'border-none': index === record.field3.length - 1,
              })}
              key={index}
            >
              <Input
                defaultValue={i}
                placeholder="ユーザネーム"
                style={{ width: '100%' }}
                onChange={(e) => handleArrayFieldChange(e.target.value, record.key, 'field3', index)}
              />
            </div>
          ))}
        </div>
      ),
    },

    // Column パスワード*
    {
      title: (
        <div>
          パスワード<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      align: 'center' as const,
      className: '!p-0',
      width: 200,
      render: (_: any, record: any) => (
        <div className="flex flex-col">
          {record.field4.map((i: any, index: number) => (
            <div
              className={clsx('border-b flex items-center !px-2 h-10 border-gray-table', {
                'border-none': index === record.field4.length - 1,
              })}
              key={index}
            >
              <Input
                defaultValue={i}
                type="password"
                placeholder="パスワード"
                style={{ width: '100%' }}
                onChange={(e) => handleArrayFieldChange(e.target.value, record.key, 'field4', index)}
              />
            </div>
          ))}
        </div>
      ),
    },

    // Column 権限種類*
    {
      title: (
        <div>
          権限種類<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      align: 'center' as const,
      className: '!p-0',
      width: 200,
      sorter: (a: any, b: any) => a?.field5.length - b?.field5.length,
      render: (_: any, record: any) => (
        <div className="flex flex-col">
          {record.field5.map((i: any, index: number) => (
            <div
              className={clsx('border-b flex items-center !px-2 h-10 border-gray-table', {
                'border-none': index === record.field5.length - 1,
              })}
              key={index}
            >
              <Select
                value={i}
                placeholder="選択してください"
                style={{ width: '100%' }}
                allowClear
                onChange={(value) => handleArrayFieldChange(value, record.key, 'field5', index)}
              />
            </div>
          ))}
        </div>
      ),
    },

    // Column 幹部の右腕ユーザID
    {
      title: '幹部の右腕ユーザID',
      key: 'action1',
      align: 'center' as const,
      className: '!p-0',
      width: 200,
      sorter: (a: any, b: any) => a?.field6.length - b?.field6.length,
      render: (_: any, record: any) => (
        <div className="flex flex-col">
          {record.field6.map((i: any, index: number) => (
            <div
              className={clsx('border-b flex items-center !px-2 h-10 border-gray-table', {
                'border-none': index === record.field6.length - 1,
              })}
              key={index}
            >
              <Input
                defaultValue={i}
                placeholder="幹部の右腕ユーザID"
                style={{ width: '100%' }}
                onChange={(e) => handleArrayFieldChange(e.target.value, record.key, 'field6', index)}
              />
            </div>
          ))}
        </div>
      ),
    },

    // Column メールアドレス*
    {
      title: 'メールアドレス',
      key: 'action1',
      align: 'center' as const,
      className: '!p-0',
      width: 200,
      render: (_: any, record: any) => (
        <div className="flex flex-col">
          {record.field7.map((i: any, index: number) => (
            <div
              className={clsx('border-b flex items-center !px-2 h-10 border-gray-table', {
                'border-none': index === record.field7.length - 1,
              })}
              key={index}
            >
              <Input
                defaultValue={i}
                placeholder="メールアドレス"
                style={{ width: '100%' }}
                onChange={(e) => handleArrayFieldChange(e.target.value, record.key, 'field7', index)}
              />
            </div>
          ))}
        </div>
      ),
    },
  ];

  //保存用の関数
  // const saveData = async (data: s_m_user_mstCreateResponseDto) => {
  //   // ここで保存処理を行う
  //   console.log('保存するデータ:', data);
  //   s_m_user_mstCreateController(data);
  // };

  const SearchItemComponent = () => {
    return (
      <>
        <Select className="w-[150px]" placeholder="部門" allowClear />
        <Input className="w-[150px]" placeholder="スタッフ名" />
        <Button shape="circle" icon={<SearchOutlined />} />
        {/* <Button
          className="btn-default"
          onClick={() => {
            // 編集されたデータを取得して表示
            console.log('保存するデータ:', editedData);

            // 各レコードをDTOに変換して保存
            editedData.forEach((record: DataUserSetting) => {
              // DTO形式に変換
              const userDto: s_m_user_mstCreateRequestDto = {
                han_id: 1, // 部門IDを固定値として設定
                role_id: parseInt(record.field5[0]) || 1, // 権限IDに変換、存在しない場合はデフォルト値
                staff_name: record.field2[0] || '', // スタッフ名
                user_name: record.field3[0] || '', // ユーザー名
                password: record.field4[0] || '', // パスワード
                kb_login_id: record.field6[0] || '', // 幹部の右腕ユーザID
                mail: record.field7[0] || '' // メールアドレス
              };

              // ユーザデータをコンソールに出力（デバッグ用）
              console.log('保存するユーザー:', userDto);

              // MongoDB保存処理を呼び出し
              saveData(userDto);
            });

            // 完了メッセージ
            alert(`${editedData.length}件のユーザーデータを保存しました`);
          }}
        >
          開発用保存ボタン
        </Button> */}
      </>
    );
  };

  // ユーザー保存関数
  // UserSetting/index.tsx の saveData 関数を修正

  const saveData = async (data: s_m_user_mstCreateRequestDto, pass: string) => {
    const save_dir = ENDPOINT + pass;
    console.log("fetch api dir:", save_dir);
    try {
      const response = await axios.post(save_dir, data);
      console.log("📡 レスポンス:", response.data);
      return response.data;
    } catch (error) {
      console.error("🚨 保存エラー:", error);
      throw error;
    }
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');

  const onBackPage = () => {
    setModalType(EModalType.SAVE);
    setIsModalOpen(true);
  };

  const onDelete = () => {
    setModalType(EModalType.DELETE);
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const router = useRouter();

  const handleOk = () => {
    setIsModalOpen(false);
    switch (modalType) {
      case EModalType.SAVE:
        router.back();
        break;
      case EModalType.DELETE:
        console.log(modalType);
        break;
      default:
        break;
    }
  };

  return (
    <div>
      <Form>
        <TableUI
          titlePage={titlePage}
          tableProps={{
            columns,
            dataSource: editedData, // 編集されたデータを使用
          }}
          SearchItemComponent={SearchItemComponent()}
          onBackPage={onBackPage}
          onDelete={onDelete}
          onSave={() => {
            console.log('保存するデータ:', editedData);

            editedData.forEach((record: DataUserSetting) => {
              const userDto: s_m_user_mstCreateRequestDto = {
                han_id: 1,
                role_id: parseInt(record.field5[0]) || 1,
                staff_name: record.field2[0] || '',
                user_name: record.field3[0] || '',
                password: record.field4[0] || '',
                kb_login_id: record.field6[0] || '',
                mail: record.field7[0] || ''
              };

              console.log('保存するユーザー:', userDto);
              saveData(userDto, 'api/shared/s_m_user_mst');
            });

            alert(`${editedData.length}件のユーザーデータを保存しました`);
          }}
        />
      </Form>

      <ConfirmModal isModalOpen={isModalOpen} type={modalType} handleCancel={handleCancel} handleOk={handleOk} />
    </div>
  );
};

export default UserSetting;