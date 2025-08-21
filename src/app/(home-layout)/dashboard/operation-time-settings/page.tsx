'use client';

import { DataOperationTimeSetting } from '@/app/(group-layout)/operation-time-settings/page';
import OperationTimeSetting from '@/components/organisms/OperationTimeSetting';

interface DateOperationDate {
    kado_day_id: string | number;
    day:
    | {
        startDate: string;
        endDate: string;
    } | string;
    default_flag: boolean;
}

interface DataOperationTime {
    kado_time_id: string | number;
    kado_day_id: string | number;
    kado_from: string;
    kado_to: string;
}

const generateDateOperationDate = (count: number = 10): DateOperationDate[] => {
    return Array.from({ length: count }, (_, index) => ({
        kado_day_id: index + 1,
        day: { startDate: '2024/12/12', endDate: '2066/12/12' },
        default_flag: true,
    }))
}

const generateDataOperationTime = (count: number = 10): DataOperationTime[] => {
    return Array.from({ length: count }, (_, index) => ({
        kado_time_id: index + 1,
        kado_day_id: index + 1,
        kado_from: '2024/12/12 08:30',
        kado_to: '2024/12/12 08:30',
    }))
}

const Page = () => {
    const operationDate = generateDateOperationDate(1);
    const operationTime = generateDataOperationTime(3);

    const data: DataOperationTimeSetting[] = operationDate.map((date, index) => ({
        key: `${index + 1}`,
        field1: date.day,
        field2: date.default_flag ? ['稼働', '稼働', ''] : ['稼働', ''],
        field3: operationTime.map((time, index) => time.kado_from),
        field4: operationTime.map((time, index) => time.kado_to),
        type: 'Public',
    }));

    return (
        <div>
            <OperationTimeSetting dataSource={data} />
        </div>
    );
};

export default Page;
