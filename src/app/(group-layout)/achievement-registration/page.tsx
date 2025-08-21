'use client';

import React from 'react';

import AchievementRegistration from '@/components/organisms/AchievementRegistration';

export interface DataAchievementRegistration {
  key: string;
  field1: string[];
  field2: string;
  field3: string;
  field4: string[];
  field5: string[];
  field6: number[];
}

const Page = () => {
  const data: DataAchievementRegistration[] = Array.from({ length: 10 }, (_, index) => ({
    key: `${index + 1}`,
    field1: ['製品A（A-000000001）', '製品A（A-000000001）', 'A1-123456789', '', ''],
    field2: '2024/12/12 08:30:00',
    field3: '2024/12/12 08:30',
    field4: ['2024/12/12 08:30', '2024/02/12 19:30', '2024/02/12 19:30'],
    field5: ['2024/12/12 08:30', '2024/02/12 19:30', '2024/02/12 19:30'],
    field6: [10, 20, 30],
  }));

  return <AchievementRegistration dataSource={data} />;
};

export default Page;
