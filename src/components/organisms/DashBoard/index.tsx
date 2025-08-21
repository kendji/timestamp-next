'use client';

import { CardDateDashBoard } from '@/components/molecules/CardDateDashBoard';
import { CardInfomationDashBoard } from '@/components/molecules/CardInfomationDashBoard';
import { CardScreenDashBoard, colorCard } from '@/components/molecules/CardScreenDashBoard';
import { CardShowDateDashBoard } from '@/components/molecules/CardShowDateDashBoard';
import { CardWarningDashBoard } from '@/components/molecules/CardWarningDashBoard';
import dayjs, { Dayjs } from 'dayjs';
import { useEffect, useState } from 'react';
import { AchievementsDataRequestDto, CaseDataRequestDto, LittleScheduleDataRequestDto, ScheduleDataRequestDto, useFetchInformations } from '@/hooks/useFetchInformation';
import { useWarningNotifications } from '../../../../hooks/useWarningIngormaton';
import { useRouter } from 'next/navigation';

enum screenName {
  Products = '製品・店舗管理',
  Process = '工程管理',
  Settings = '各種設定',
}

enum informationAbout {
  Process = '工程表',
  NumberCase = '案件数',
  Achievements = '実　績',
}

export const DashBoard: React.FC = () => {
  const router = useRouter();
  const [dateSelected, setDateSelected] = useState<Dayjs>(dayjs());

  const menus = {
    Products: [
      { scName: '製品名称マスタ', path: 'product-name-master' },
      { scName: '製品詳細設定', path: 'product-detail-settings' },
      { scName: '製品工程マスタ', path: 'product-process-master' },
      { scName: '部門・店舗マスタ', path: 'department-master' },
    ],
    Process: [
      { scName: '作業名称マスタ', path: 'task-name-master' },
      { scName: '工程名称マスタ', path: 'process-name-master' },
      { scName: '小工程名称マスタ', path: 'sub-process-name-master' },
      { scName: '装置名称マスタ', path: 'equipment-name-master' },
      { scName: '前後作業省略グループマスタ', path: 'task-group-master' },
      { scName: '混載グループマスタ', path: 'mixed-group-master' },
    ],
    Settings: [
      { scName: 'クール設定', path: 'cool-settings' },
      { scName: 'ユーザ設定', path: 'user-settings' },
      { scName: '権限種類設定', path: 'permission-settings' },
      { scName: '稼働時刻設定', path: 'operation-time-settings' },
      { scName: '基本設定', path: '3' },
    ],
  };

  const { warnings, removeAllWarnings } = useWarningNotifications();

  const scheduleDataArray: ScheduleDataRequestDto[] = [{ ScheduleName: 's_d_kouteihyo', ScheduleId: '500' }]
  const littleScheduleDataArray: LittleScheduleDataRequestDto[] = [{ LittleScheduleName: 's_m_syo_koutei_group', LittleScheduleId: '700' }]
  const caseDataArray: CaseDataRequestDto[] = [{ CaseName: 's_m_production', CaseId: '601' }]
  const achievementDataArray: AchievementsDataRequestDto[] = [{ AchieveName: 's_d_achievements_gannt', AchievementId: '100' }]
  // 最新の `dateSelected` に対する情報を取得
  const infomations = useFetchInformations(dateSelected, scheduleDataArray, littleScheduleDataArray, caseDataArray, achievementDataArray);
  const [, forceUpdate] = useState({});
  const onChangeDate = (date: Dayjs) => {
    setDateSelected(() => date); // 最新の値に確実に更新
  };

  useEffect(() => {
    forceUpdate({});
  }, [infomations]);

  // 工程表ページへの遷移関数
  const navigateToProductTimeTable = () => {
    router.push('/dashboard/product-timetable/');
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between gap-6 w-full">
        <CardShowDateDashBoard dateSelected={dateSelected} />
        <CardWarningDashBoard data={warnings} removeData={removeAllWarnings} />
      </div>

      <div className="flex gap-5">
        <CardDateDashBoard onChangeDate={onChangeDate} />
        {/* 工程表 - クリックで工程表ページへ遷移 */}
        <CardInfomationDashBoard
          data={infomations.process}
          informationAbout={informationAbout.Process}
          onOpen={navigateToProductTimeTable}
        />
        {/* 案件数 */}
        <CardInfomationDashBoard
          data={infomations.casees}
          informationAbout={informationAbout.NumberCase}
          options='案件のクローズ考慮なし'
          onOpen={() => alert('Foo')}
        />
        {/* 実績 */}
        <CardInfomationDashBoard
          data={infomations.achievement}
          informationAbout={informationAbout.Achievements}
          onOpen={() => alert('Bar')}
        />
      </div>

      <div className="flex gap-8">
        <CardScreenDashBoard cardName={screenName.Products} data={menus['Products']} color={colorCard.BLUE} />
        <CardScreenDashBoard cardName={screenName.Process} data={menus['Process']} color={colorCard.GREEN} />
        <CardScreenDashBoard cardName={screenName.Settings} data={menus['Settings']} color={colorCard.GRAY} />
      </div>
    </div>
  );
};