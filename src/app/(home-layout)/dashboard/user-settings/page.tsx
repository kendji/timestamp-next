'use client';

import { DataUserSetting } from '@/app/(group-layout)/user-settings/page';
import UserSetting from '@/components/organisms/UserSetting';
import { useEffect, useState } from 'react';

interface DepartmentMaster {
    han_id: string | number; // 部門ID
    han_name: string;
}

interface UserMaster {
    user_id: string | number;
    han_id: string | number; // 部門ID
    staff_name: string; //スタッフ名
    user_name: string;  // ユーザーネーム
    password: string;   // パスワード
    role_id: string | number;  //権限種類
    kb_login_id: string;       //幹部の右腕ユーザID
    mail: string;        //メールアドレス
}

const mockDepartmentMaster = (count: number = 10): DepartmentMaster[] => {
    return Array.from({ length: count }, (_, index) => ({
        han_id: index + 1,
        han_name: `部門 ${index + 1}`,
    }));
}

const mockUserMaster = (count: number = 10): UserMaster[] => {
    return Array.from({ length: count }, (_, index) => ({
        user_id: index + 1,
        han_id: index + 1,
        staff_name: `スタッフ名 ${index + 1}`,
        user_name: `ユーザー名 ${index + 1}`,
        password: `パスワード ${index + 1}`,
        role_id: `権限種類 ${index + 1}`,
        kb_login_id: `幹部の右腕ユーザ ${index + 1}`,
        mail: `メール ${index + 1}`,
    }));
}

const Page = () => {
    const [departmentMaster, setDepartmentMaster] = useState<DepartmentMaster[]>([]);
    const [userMaster, setUserMaster] = useState<UserMaster[]>([]);
    const [data, setData] = useState<DataUserSetting[]>([]);

    useEffect(() => {
        // 1つの部門と3人のユーザーを作成
        const departments = mockDepartmentMaster(1);
        const users = mockUserMaster(3).map(user => ({
            ...user,
            han_id: departments[0].han_id // すべてのユーザーに同じ部門IDを設定
        }));

        console.log("Departments:", departments);
        console.log("Users:", users);

        setDepartmentMaster(departments);
        setUserMaster(users);

        // const data: DataUserSetting[] = Array.from({ length: 3 }, (_, index) => ({
        //     key: `${index + 1}`,
        //     field1: '',
        //     field2: ['', '', ''],
        //     field3: ['', '', ''],
        //     field4: ['', '', ''],
        //     field5: ['権限1', '権限2', '権限3'],
        //     field6: ['', '', ''],
        //     field7: ['', '', ''],
        // }));

        // 部門ごとにデータを構成
        const formattedData: DataUserSetting[] = departments.map((department) => {
            // その部門に属するユーザーを取得
            const matchingUsers = users.filter(user => user.han_id === department.han_id);

            return {
                key: `${department.han_id}`,
                field1: department.han_name,
                field2: matchingUsers.map(user => user.staff_name || ''),
                field3: matchingUsers.map(user => user.user_name || ''),
                field4: matchingUsers.map(user => user.password || ''),
                field5: matchingUsers.map(user => String(user.role_id) || ''),
                field6: matchingUsers.map(user => user.kb_login_id || ''),
                field7: matchingUsers.map(user => user.mail || '')
            };
        });

        // const combinedData = [...data, ...formattedData];

        console.log("Formatted Data:", formattedData);
        // setData(combinedData);
        setData(formattedData);
    }, []);

    return (
        <div>
            <UserSetting dataSource={data} />
        </div>
    );
};

export default Page;