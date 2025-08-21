'use client';

import React, { useEffect, useState } from 'react';

import { SearchOutlined, PlusSquareOutlined } from '@ant-design/icons';
import { Input, Button, Checkbox, InputNumber } from 'antd';
import type { CheckboxChangeEvent, TableColumnsType } from 'antd';
import clsx from 'clsx';
import dayjs from 'dayjs';

import { CoolSettingsData } from '@/app/(group-layout)/cool-settings/page';
import DatePickerJP from '@/components/atoms/DatePickerJP';
import TimePickerJP from '@/components/atoms/TimePickerJP';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableUI from '@/components/molecules/TableUI';
import { EModalType } from '@/utils/enum';
import { s_m_cool_day_mstCreateRequestDto } from '@/app/api/shared/s_m_cool_day_mst/s_m_cool_day_mstCreateDto';
import axios from 'axios';
import { ENDPOINT } from '@/app/api/shared/common/ENDPOINT';
import { s_m_cool_time_mstCreateRequestDto } from '@/app/api/shared/s_m_cool_time_mst/s_m_cool_time_mstCreateDto';

interface CoolSettingsProps {
  dataSource: CoolSettingsData[];
  addNewRowTable: () => void;
  onSave: () => void;
  onUpdate: () => void;
  DeleteData: () => void;
  setSelectedRowKeys: React.Dispatch<React.SetStateAction<(number | string)[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  selectedRowKeys: (string | number)[];
  setCoolSettingsData: React.Dispatch<React.SetStateAction<CoolSettingsData[]>>;
}

const CoolSettings: React.FC<CoolSettingsProps> = ({
  dataSource,
  addNewRowTable,
  onSave,
  setSelectedRowKeys,
  selectAll,
  setSelectAll,
  selectedRowKeys,
  setCoolSettingsData,
  onUpdate,
  DeleteData,
}) => {
  const [typeSetting, setTypeSetting] = useState('general');
  const [startDate, setStartDate] = useState<dayjs.Dayjs | null>(null);
  const [endDate, setEndDate] = useState<dayjs.Dayjs | null>(null);
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  // 選択状態が変更されたときに親コンポーネントに通知する効果
  useEffect(() => {
    const selectedKeys = Object.entries(rowSelection)
      .filter(([_, isSelected]) => isSelected)
      .map(([key, _]) => key);

    setSelectedRowKeys(selectedKeys);
  }, [rowSelection, setSelectedRowKeys]);
  // デバッグ用のコードを追加 - 何が選択されているか確認するため
  useEffect(() => {
    console.log('選択された行キー:', selectedRowKeys);
  }, [selectedRowKeys]);

  // 行の選択状態を切り替える関数
  const toggleRowSelection = (key: string) => {
    setRowSelection(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // すべての行の選択状態を設定
  const handleSelectAll = (checked: boolean) => {
    const newSelection: Record<string, boolean> = {};

    dataSource.forEach(item => {
      const key = String(item.key);
      newSelection[key] = checked;
    });

    setRowSelection(newSelection);
    setSelectAll(checked);
  };
  // console.logで初期データを確認
  console.log('初期データ:', dataSource);

  // ディープコピーを作成して初期化（単純なスプレッド演算子では不十分な場合がある）
  const [localDataSource, setLocalDataSource] = useState<CoolSettingsData[]>(
    dataSource.map(item => ({ ...item }))
  );

  // データが空の場合のフォールバック
  // useEffectでdataSourceが変更された場合に対応
  React.useEffect(() => {
    if (dataSource && dataSource.length > 0) {
      setLocalDataSource(dataSource.map(item => ({ ...item })));
    }
  }, [dataSource]);

  // この関数をコンポーネント内に追加
  // 日付更新のための関数
  const updateRecordDate = (recordIndex: number, dateType: 'startDate' | 'endDate', value: dayjs.Dayjs | null) => {
    // 配列のコピーを作成
    const updatedDataSource = [...localDataSource];

    // インデックスの範囲チェック
    if (recordIndex < 0 || recordIndex >= updatedDataSource.length) {
      console.warn(`インデックス範囲外: ${recordIndex}, 配列長: ${updatedDataSource.length}`);
      return;
    }

    // 対象レコードを取得
    const targetRecord = updatedDataSource[recordIndex];

    // field1の型チェックと処理
    if (targetRecord) {
      // field1がオブジェクトでない場合、初期化
      if (typeof targetRecord.field1 !== 'object') {
        targetRecord.field1 = { startDate: '', endDate: '' };
      }

      // 型アサーション
      const field1 = targetRecord.field1 as { startDate: string; endDate: string };

      // 既存の値を保持しながら更新
      field1[dateType] = value ? value.format('YYYY-MM-DD') : '';

      // 更新されたオブジェクトを設定
      updatedDataSource[recordIndex] = {
        ...targetRecord,
        field1
      };

      // デバッグ情報を出力
      console.log(`日付更新: レコード[${recordIndex}].field1.${dateType} = ${field1[dateType]}`);
      console.log('更新後のデータソース:', updatedDataSource);

      // 状態を更新
      setLocalDataSource(updatedDataSource);
      setCoolSettingsData(updatedDataSource);
    }
  };

  // TimePickerJP用の更新関数
  const updateRecordTime = (recordIndex: number, fieldKey: 'field2' | 'field3', itemIndex: number, value: dayjs.Dayjs | null) => {
    // 配列のコピーを作成
    const updatedDataSource = [...localDataSource];

    // インデックスの範囲チェック
    if (recordIndex < 0 || recordIndex >= updatedDataSource.length) {
      console.warn(`インデックス範囲外: ${recordIndex}, 配列長: ${updatedDataSource.length}`);
      return;
    }

    // 対象レコードを取得
    const targetRecord = updatedDataSource[recordIndex];

    if (targetRecord && Array.isArray(targetRecord[fieldKey])) {
      // 配列のコピーを作成
      const newTimeArray = [...targetRecord[fieldKey]];

      // 値を更新
      newTimeArray[itemIndex] = value ? value.format(timeFormat) : '';

      // 更新された配列で対象レコードを更新
      updatedDataSource[recordIndex] = {
        ...targetRecord,
        [fieldKey]: newTimeArray
      };

      // デバッグ情報
      console.log(`時間更新: レコード[${recordIndex}].${fieldKey}[${itemIndex}] = ${value?.format(timeFormat) || '未選択'}`);

      // 状態を更新
      setLocalDataSource(updatedDataSource);
      setCoolSettingsData(updatedDataSource);
    } else {
      console.warn(`レコード[${recordIndex}]の${fieldKey}が配列ではありません`, targetRecord);
    }
  };

  // InputNumberの値更新関数
  const updateRecordInputNumber = (recordIndex: number, itemIndex: number, value: string | number | null) => {
    // 配列のコピーを作成
    const updatedDataSource = [...localDataSource];

    // インデックスの範囲チェック
    if (recordIndex < 0 || recordIndex >= updatedDataSource.length) {
      console.warn(`インデックス範囲外: ${recordIndex}, 配列長: ${updatedDataSource.length}`);
      return;
    }

    // 対象レコードを取得
    const targetRecord = updatedDataSource[recordIndex];

    if (targetRecord && Array.isArray(targetRecord.field4)) {
      // 配列のコピーを作成
      const newArray = [...targetRecord.field4];

      // 値を更新
      newArray[itemIndex] = value !== null ? String(value) : '';

      // 更新された配列で対象レコードを更新
      updatedDataSource[recordIndex] = {
        ...targetRecord,
        field4: newArray
      };

      // デバッグ情報
      console.log(`構成比率更新: レコード[${recordIndex}].field4[${itemIndex}] = ${value}`);

      // 状態を更新
      setLocalDataSource(updatedDataSource);
      setCoolSettingsData(updatedDataSource);
    } else {
      console.warn(`レコード[${recordIndex}]のfield4が配列ではありません`, targetRecord);
    }
  };

  // 新しい項目を追加する関数
  const addNewTimeItem = (recordIndex: number) => {
    // 配列のコピーを作成
    const updatedDataSource = [...localDataSource];

    // インデックスの範囲チェック
    if (recordIndex < 0 || recordIndex >= updatedDataSource.length) {
      console.warn(`インデックス範囲外: ${recordIndex}, 配列長: ${updatedDataSource.length}`);
      return;
    }

    // 対象レコードを取得
    const targetRecord = updatedDataSource[recordIndex];

    if (targetRecord) {
      // 各フィールドが配列であることを確認
      if (!Array.isArray(targetRecord.field2)) targetRecord.field2 = [];
      if (!Array.isArray(targetRecord.field3)) targetRecord.field3 = [];
      if (!Array.isArray(targetRecord.field4)) targetRecord.field4 = [];

      // 各フィールドに空の項目を追加
      updatedDataSource[recordIndex] = {
        ...targetRecord,
        field2: [...targetRecord.field2, ''], // 開始時刻に空の項目を追加
        field3: [...targetRecord.field3, ''], // 終了時刻に空の項目を追加
        field4: [...targetRecord.field4, ''] // 構成比率に空の項目を追加
      };

      // デバッグ情報
      console.log(`レコード[${recordIndex}]に新しい項目を追加しました`);
      console.log('更新後のデータ:', updatedDataSource[recordIndex]);

      // 状態を更新
      setLocalDataSource(updatedDataSource);
      setCoolSettingsData(updatedDataSource);
    }
  };

  // 日付文字列から安全にdayjsオブジェクトを作成する関数
  const getSafeTime = (timeString: string | null | undefined) => {
    if (!timeString) return null;
    const timeObj = dayjs(timeString, timeFormat);
    return timeObj.isValid() ? timeObj : null;
  };

  const timeFormat = 'HH:mm';
  const styleClassName = {
    settingPrivate: '!bg-green-forest h-full',
  };
  const [time, setTime] = useState(dayjs('08:30', 'HH:mm'));
  const titlePage = (type: string) => {
    const label = menuSettings.find((i) => i.value === type)?.subTitle;
    return `クール設定（${label}）`;
  };

  const menuSettings = [
    { value: 'general', label: '全体１日をクール分ける', subTitle: '１日' },
    { value: 'separate', label: '出荷予定クール', subTitle: '出荷' },
  ];

  const handleSelectAllChange = (e: CheckboxChangeEvent) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    if (checked) {
      setSelectedRowKeys(dataSource.map((row) => row.key));
    } else {
      setSelectedRowKeys([]);
    }
  };

  const handleCheckboxChange = (key: string | number, e: CheckboxChangeEvent) => {
    e.stopPropagation(); // イベント伝播を停止

    // 現在の選択状態を確認
    const isSelected = selectedRowKeys.includes(key);

    if (isSelected) {
      // すでに選択されている場合は選択解除
      setSelectedRowKeys(prev => prev.filter(k => k !== key));
    } else {
      // 選択されていない場合は選択追加
      setSelectedRowKeys(prev => [...prev, key]);
    }

    // 開発時のデバッグ用
    console.log('チェックボックス切り替え:', key, !isSelected);
  };

  // チェックボックスカラムの修正
  const columns: TableColumnsType = [
    {
      title: (
        <Checkbox
          indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < dataSource.length}
          checked={selectAll}
          onChange={handleSelectAllChange}
        />
      ),
      key: 'checkbox',
      className: '!p-0',
      align: 'center' as const,
      width: 40,
      render: (_: any, record: any, index: number) => {
        console.log(`チェックボックスレンダリング[${index}]: key=${record.key}`);

        return (
          <div className={`${record.type === 'Private' ? '!bg-green-forest h-full p-2' : ''}`}>
            <Checkbox
              checked={selectedRowKeys.includes(record.key)}
              onChange={(e) => {
                const checked = e.target.checked;
                const rowKey = record.key;

                console.log(`チェックボックス変更: key=${rowKey}, checked=${checked}`);

                if (checked) {
                  setSelectedRowKeys(prev => {
                    const newKeys = [...prev, rowKey];
                    console.log('新しい選択キー:', newKeys);
                    return newKeys;
                  });
                } else {
                  setSelectedRowKeys(prev => {
                    const newKeys = prev.filter(key => key !== rowKey);
                    console.log('新しい選択キー:', newKeys);
                    return newKeys;
                  });
                }
              }}
            />
          </div>
        );
      },
    },

    // Column 期間*
    {
      title: (
        <div>
          期間<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      align: 'center' as const,
      className: '!p-0',
      sorter: (a: any, b: any) => {
        // ソート関数のロバスト化
        const aLength = typeof a?.field1 === 'object' ?
          (a.field1.startDate?.length || 0) + (a.field1.endDate?.length || 0) :
          typeof a?.field1 === 'string' ? a.field1.length : 0;

        const bLength = typeof b?.field1 === 'object' ?
          (b.field1.startDate?.length || 0) + (b.field1.endDate?.length || 0) :
          typeof b?.field1 === 'string' ? b.field1.length : 0;

        return aLength - bLength;
      },
      render: (_: any, record: any, index: number) => {
        console.log(`レンダリング期間 レコード[${index}]:`, record);

        return (
          <div
            className={`${record.type === 'Private' ? 'flex items-center justify-center ' + styleClassName['settingPrivate'] : ''} px-2`}
          >
            {record && record.type === 'Public' ? (
              <div className="flex flex-col gap-4 h-full justify-between py-2">
                <DatePickerJP
                  value={typeof record.field1 === 'object' && record.field1?.startDate ?
                    dayjs(record.field1.startDate) : null}
                  format="YYYY年  MM月  DD日"
                  onChange={(date) => {
                    updateRecordDate(index, 'startDate', date);
                    setStartDate(date);
                  }}
                />
                <p className="rotate-90">～</p>
                <DatePickerJP
                  value={typeof record.field1 === 'object' && record.field1?.endDate ?
                    dayjs(record.field1.endDate) : null}
                  format="YYYY年  MM月  DD日"
                  onChange={(date) => {
                    updateRecordDate(index, 'endDate', date);
                    setEndDate(date);
                  }}
                />
              </div>
            ) : (
              <Input value={typeof record.field1 === 'string' ? record.field1 : ''} />
            )}
          </div>
        );
      },
    },

    {
      title: <Checkbox />,
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 40,
      render: (_: any, record: any) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {record.field2.map((i: any, index: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': index === record.field2.length - 1,
              })}
              key={index}
            >
              <Checkbox />
            </div>
          ))}
        </div>
      ),
    },

    // Column 開始時刻*
    {
      title: (
        <div>
          開始時刻<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 180,
      sorter: (a: any, b: any) => a?.field2.length - b?.field2.length,
      render: (_: any, record: any, index: number) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {Array.isArray(record.field2) && record.field2.map((time: any, itemIndex: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': itemIndex === record.field2.length - 1,
              })}
              key={itemIndex}
            >
              <TimePickerJP
                value={getSafeTime(time)}
                className="w-full"
                format={timeFormat}
                placeholder="開始時刻"
                onChange={(value) => {
                  // 時間更新関数を呼び出す
                  updateRecordTime(index, 'field2', itemIndex, value);
                  // UI表示用の状態も更新（必要な場合）
                  value && setTime(value);

                  console.log('🕓 選択:', value?.format(timeFormat) || '未選択');
                }}
              />
            </div>
          ))}
        </div>
      ),
    },

    // 終了時刻カラムの修正
    {
      title: (
        <div>
          終了時刻<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 180,
      sorter: (a: any, b: any) => a?.field3.length - b?.field3.length,
      render: (_: any, record: any, index: number) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {Array.isArray(record.field3) && record.field3.map((time: any, itemIndex: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': itemIndex === record.field3.length - 1,
              })}
              key={itemIndex}
            >
              <TimePickerJP
                value={getSafeTime(time)}
                className="w-full"
                format={timeFormat}
                placeholder="終了時刻"
                onChange={(value) => {
                  // 時間更新関数を呼び出す
                  updateRecordTime(index, 'field3', itemIndex, value);
                  // UI表示用の状態も更新（必要な場合）
                  value && setTime(value);

                  console.log('🕓 選択:', value?.format(timeFormat) || '未選択');
                }}
              />
            </div>
          ))}
        </div>
      ),
    },

    // Column 構成比率*
    {
      title: (
        <div>
          構成比率<span className="text-dark-red">＊</span>
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 180,
      sorter: (a: any, b: any) => a?.field4.length - b?.field4.length,
      render: (_: any, record: any, index: number) => (
        <div
          className={`${record.type === 'Private' ? 'flex items-center justify-center ' + styleClassName['settingPrivate'] : ''}`}
        >
          {record.field4.map((value: any, itemIndex: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 !h-10 border-gray-table', {
                'border-none': itemIndex === record.field4.length - 1,
              })}
              key={itemIndex}
            >
              <InputNumber<string>
                value={value} // defaultValueではなくvalueを使用
                style={{ width: '100%' }}
                min="0"
                max="1000"
                step="1"
                stringMode
                placeholder="構成比率"
                onChange={(newValue) => updateRecordInputNumber(index, itemIndex, newValue)}
              />
            </div>
          ))}
        </div>
      ),
    },
    // プラスボタンのカラム定義を修正
    {
      title: '',
      key: 'action1',
      className: '!p-0',
      width: 80,
      align: 'center' as const,
      render: (_: any, record: any, index: number) => (
        <div
          className={`flex flex-col items-center justify-center ${record.type === 'Private' ? styleClassName['settingPrivate'] : ''}`}
        >
          {Array.isArray(record.field3) && record.field3.map((_i: any, itemIndex: number) => (
            <div
              className={clsx('w-full border-b flex items-center justify-center !px-2 h-10 border-gray-table', {
                'border-none': itemIndex === record.field3.length - 1,
              })}
              key={itemIndex}
            >
              <Button
                onClick={() => addNewTimeItem(index)}
                title="新しい時間項目を追加"
              >
                <PlusSquareOutlined />
              </Button>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const ChangeTypeSetting = (i: { value: string; label: string }) => {
    setTypeSetting(i.value);
  };

  const HeaderItemComponent = () => {
    return (
      <div className="flex items-center justify-between gap-40">
        <button className="btn-default">期間追加</button>

        <div className="flex flex-col gap-1">
          {menuSettings.map((i) => (
            <button
              className="flex items-center gap-1 cursor-pointer"
              key={i.value}
              onClick={() => ChangeTypeSetting(i)}
            >
              <div
                className={`w-2 h-2 rounded-full ${typeSetting === i.value ? 'bg-yellow-orange' : 'bg-white'}`}
              ></div>
              <p className={`text-xs ${typeSetting === i.value ? 'text-yellow-orange' : 'text-white'}`}>{i.label}</p>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const SearchItemComponent = () => {
    return (
      <>
        <Input className="w-[200px]" placeholder="期間" />
        <Button shape="circle" icon={<SearchOutlined />} />
      </>
    );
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

  const handleOk = () => {
    setIsModalOpen(false);
    switch (modalType) {
      case EModalType.SAVE:
        console.log(modalType);
        break;
      case EModalType.DELETE:
        console.log(modalType);
        break;
      default:
        break;
    }
  };

  // const saveData = async (data: any, pass: string) => {
  //   const save_dir = ENDPOINT + pass;
  //   console.log("fetch api dir:", save_dir);
  //   try {
  //     const response = await axios.post(save_dir, data);
  //     console.log("📡 レスポンス:", response.data);
  //     return response.data;
  //   } catch (error) {
  //     console.error("🚨 保存エラー:", error);
  //     throw error;
  //   }
  // };
  const toNumber = (value: string | number | undefined | null, defaultValue = 0): number => {
    const num = Number(value);
    return isNaN(num) ? defaultValue : num;
  };

  return (
    <div>
      <TableUI
        titlePage={titlePage(typeSetting)}
        tableProps={{
          columns,
          dataSource: localDataSource && localDataSource.length > 0 ? localDataSource : dataSource,
          // 空のデータ時のカスタムメッセージ
          // locale: {
          //   emptyText: 'データがありません。データを追加してください。'
          // }
        }}
        addNewRowTable={addNewRowTable}
        HeaderItemComponent={HeaderItemComponent()}
        SearchItemComponent={SearchItemComponent()}
        onBackPage={onBackPage}
        onDelete={onDelete}
        onSave={onSave}
        onUpdate={onUpdate}
        DeleteData={DeleteData}

      // () => {
      // console.log('保存するデータ:', localDataSource)

      // // 保存処理
      // localDataSource.forEach((item: CoolSettingsData) => {
      //   if (typeof item.field1 === 'string') {
      //     // デフォルト行はスキップ or 特別な処理
      //     return;
      //   }
      //   const cool_day_dto: s_m_cool_day_mstCreateRequestDto = {
      //     cool_day_id: 1,
      //     day: [
      //       dayjs(item.field1.startDate).toDate(),
      //       dayjs(item.field1.endDate).toDate()
      //     ],
      //     default_flag: true,
      //   };

      //   console.log("保存するcool日付データ:", cool_day_dto);
      //   saveData(cool_day_dto, 'api/shared/s_m_cool_day_mst');

      //   const cool_time_dto: s_m_cool_time_mstCreateRequestDto = {
      //     cool_time_id: 1,
      //     cool_day_id: 1,
      //     cool_from: item.field2[0],
      //     cool_to: item.field3[0],
      //     default_flag: toNumber(item.field4[0]),
      //   };

      //   console.log("保存するcool時間データ:", cool_time_dto)
      //   saveData(cool_time_dto, 'api/shared/s_m_cool_time_mst');

      //   alert("保存しました")
      // }

      />
      <ConfirmModal isModalOpen={isModalOpen} type={modalType} handleCancel={handleCancel} handleOk={handleOk} />
    </div>
  );
};

export default CoolSettings;
