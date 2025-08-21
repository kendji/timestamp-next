'use client';
import React from 'react';

import { SearchOutlined } from '@ant-design/icons';
import { Input, Button, Checkbox } from 'antd';
import type { TableColumnsType } from 'antd';

import { DataPermissionSetting } from '@/app/(group-layout)/permission-settings/page';
import TableUI from '@/components/molecules/TableUI';
import { RoleType } from '@/app/(home-layout)/dashboard/permission-settings/page';

interface PermissionSettingProps {
  dataSource: DataPermissionSetting[];
  roleTypes: RoleType[];
}

const PermissionSetting: React.FC<PermissionSettingProps> = ({
  dataSource,
  roleTypes = [] // デフォルト値を設定
}) => {
  const titlePage = '権限種類設定';
  const paddingHeader = '!p-1';

  // データから動的にカラムを生成
  const generateColumns = (): TableColumnsType => {
    const columns: TableColumnsType = [
      // チェックボックスカラム
      {
        title: '',
        key: 'checkbox',
        className: '!p-1',
        align: 'center' as const,
        children: [
          {
            title: <Checkbox />,
            key: 'checkbox',
            className: '!p-1',
            fixed: 'left',
            width: 40,
            render: (_: any, _record: any) => <Checkbox />,
          },
        ],
      },

      // 権限項目カラム
      {
        title: (
          <div>
            権限種類名<span className="text-dark-red">＊</span>
          </div>
        ),
        key: 'permission_item',
        className: paddingHeader,
        align: 'center' as const,
        width: 200,
        children: [
          {
            title: '権限項目',
            key: 'permission_item',
            className: '!p-1',
            align: 'center' as const,
            fixed: 'left',
            width: 200,
            render: (_: any, record: any) => (
              <p className="font-bold text-left">
                {record.controller_name || record.field1 || `画面${record.key}`}
              </p>
            ),
          },
        ],
      },
    ];

    // 権限種類ごとにカラムを追加
    const roleColumns = (roleTypes.length > 0 ? roleTypes : Array(9).fill(null))
      .map((role, index) => ({
        title: (
          <Input
            placeholder="権限種類名"
            defaultValue={role?.role_name || ''}
          />
        ),
        key: `role_${role?.role_id || index}`,
        align: 'center' as const,
        children: [
          // 閲覧権限カラム
          {
            title: <p className="!font-normal">閲覧</p>,
            key: `view_${role?.role_id || index}`,
            className: `!p-1`,
            align: 'center' as const,
            width: 60,
            fixed: 'top',
            render: (_: any, record: any) => {
              // 権限値が1以上なら閲覧可能
              const hasViewPermission = role?.role_id &&
                record.permissions &&
                record.permissions[role.role_id] >= 1;

              return <Checkbox checked={hasViewPermission} />;
            },
          },
          // 更新権限カラム
          {
            title: <p className="!font-normal">更新</p>,
            key: `edit_${role?.role_id || index}`,
            className: `!p-1`,
            align: 'center' as const,
            width: 60,
            fixed: 'top',
            render: (_: any, record: any) => {
              // 権限値が2なら更新可能
              const hasEditPermission = role?.role_id &&
                record.permissions &&
                record.permissions[role.role_id] === 2;

              return <Checkbox checked={hasEditPermission} />;
            },
          },
        ],
      }));

    return [...columns, ...roleColumns];
  };

  const SearchItemComponent = () => {
    return (
      <>
        <Input className="w-[150px]" placeholder="権限種類名" />
        <Button shape="circle" icon={<SearchOutlined />} />
      </>
    );
  };

  const onBackPage = () => { };

  return (
    <TableUI
      titlePage={titlePage}
      tableProps={{
        columns: generateColumns(),
        dataSource: dataSource as any,
      }}
      showIntake={false}
      onBackPage={onBackPage}
      SearchItemComponent={SearchItemComponent()}
    />
  );
};

export default PermissionSetting;