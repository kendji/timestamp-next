'use client';
import PermissionSetting from '@/components/organisms/PermissionSetting';

export interface RoleSettingItem {
    controller_id: string | number;        // 画面部品識別
    controller_name: string;      // 画面部品名 (UI上では「画面1」などと表示)
}

export interface RoleType {
    role_id: string | number;              // 権限種類ID
    role_name: string;            // 権限種類名
}

export interface RolePermission {
    role_id: string | number;              // 権限種類ID
    controller_id: string | number;        // 画面部品識別
    value: string | number;                // 権限値 (0:不可/1:閲覧可/2:更新可)
}

export interface DataPermissionSetting {
    key: string;
    controller_id: string | number;        // 画面部品識別
    controller_name: string;      // 画面部品名
    permissions: {
        [role_id: number]: number;  // 権限種類IDをキーとした権限値のマップ
    };
}

const Page = () => {

    console.log('Page');
    // 権限種類マスタのモックデータ
    const roleTypes = Array.from({ length: 10 }, (_, index) => ({
        role_id: index + 1,
        role_name: `権限種類${index + 1}`
    }));

    // 画面部品のモックデータ
    const controllers = Array.from({ length: 12 }, (_, index) => ({
        controller_id: index + 1,
        controller_name: `画面${index + 1}`
    }));

    // 権限データの作成
    const data: DataPermissionSetting[] = controllers.map(controller => {
        // 各権限種類に対する権限値をランダムに生成
        const permissions: { [role_id: number]: number } = {}; // ここで型を明示的に定義

        roleTypes.forEach(role => {
            // 0:不可/1:閲覧可/2:更新可
            permissions[role.role_id] = Math.floor(Math.random() * 3);
        });

        return {
            key: String(controller.controller_id),
            controller_id: controller.controller_id,
            controller_name: controller.controller_name,
            permissions
        };
    });
    // 新しいデータ構造を既存のコンポーネントが期待する形式に変換
    const adaptedData = data.map(item => ({
        key: item.key,
        field1: item.controller_name,
        field2: `ID-${item.controller_id}`,
        field3: JSON.stringify(item.permissions),
    }));

    console.log(adaptedData);

    return (
        <div>
            <PermissionSetting dataSource={adaptedData} roleTypes={roleTypes} />
        </div>
    );
};

export default Page;