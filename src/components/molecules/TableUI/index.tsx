'use client';

import React, { useEffect, useState } from 'react';

import type { TableColumnsType } from 'antd';
import { Table } from 'antd';
import clsx from 'clsx';

import { DataAchievementRegistration } from '@/app/(group-layout)/achievement-registration/page';
import { DataDepartmentMaster } from '@/app/(group-layout)/department-master/page';
import { DataEquipmentNameMaster } from '@/app/(group-layout)/equipment-name-master/page';
import { DataMixedGroupMaster } from '@/app/(group-layout)/mixed-group-master/page';
import { DataOperationTimeSetting } from '@/app/(group-layout)/operation-time-settings/page';
import { DataProductDetailSettings } from '@/app/(group-layout)/product-detail-settings/page';
import { DataProductNameMaster } from '@/app/(group-layout)/product-name-master/page';
import { DataTaskGroupMaster } from '@/app/(group-layout)/task-group-master/page';
import { DataTaskNameMaster } from '@/app/(group-layout)/task-name-master/page';
import HeaderFooterBar from '@/components/molecules/HeaderFooterBar';
import SelectKB from '@/components/atoms/SelectKB';

interface TableMasterProps {
  titlePage: string;
  tableProps: {
    columns: TableColumnsType;
    dataSource:
    | DataDepartmentMaster[]
    | DataAchievementRegistration[]
    | DataEquipmentNameMaster[]
    | DataProductNameMaster[]
    | DataTaskNameMaster[]
    | DataMixedGroupMaster[]
    | DataTaskGroupMaster[]
    | DataOperationTimeSetting[]
    | DataProductDetailSettings[];
    rowSelection?: any;
  };
  showNewAddition?: boolean;
  showIntake?: boolean;
  HeaderItemComponent?: JSX.Element;
  SearchItemComponent?: JSX.Element;
  onBackPage?: () => void;
  onDelete?: () => void;
  onSave?: () => void;
  onUpdate?: () => void;
  addNewRowTable?: () => void;
  DeleteData?: () => void;
}

const TableUI: React.FC<TableMasterProps> = ({
  tableProps,
  titlePage,
  showNewAddition = true,
  SearchItemComponent,
  HeaderItemComponent,
  showIntake,
  onBackPage,
  onDelete,
  onSave,
  onUpdate,
  addNewRowTable,
  DeleteData,
}) => {
  const buttonDisabled = clsx('btn btn-disabled');
  const [windowHeight, setWindowHeight] = useState<number>(0);

  useEffect(() => {
    const handleResize = () => {
      setWindowHeight(window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex flex-col">
      <HeaderFooterBar
        titlePage={titlePage}
        onBackPage={onBackPage}
        addNewRowTable={addNewRowTable}
        saveData={onSave}
        updateData={onUpdate}
        deleteData={DeleteData}
      >
        <div className="flex items-center">
          {HeaderItemComponent || (
            <div className="flex items-center gap-6">
              {/* {showNewAddition && <button className="btn-default">新規追加</button>} */}
              {showIntake && (
                <>
                  {/* <p className="text-white">製品</p> */}
                  <div className="flex gap-2 items-center">
                    <p className="flex-shrink-0 text-white font-bold">製品</p>
                    <SelectKB
                      style={{ width: '190px', height: 25 }}
                    //  options={} 
                    />
                  </div>

                  {/* <button className="btn-default">取込</button>
                  <button className="btn-default">出力</button> */}
                </>
              )}
            </div>
          )}
        </div>
      </HeaderFooterBar>

      <div className="flex items-center gap-4 min-h-10 px-5 my-5">{SearchItemComponent}</div>
      <div className="px-5">
        <Table
          className="table__header__primary"
          columns={tableProps.columns}
          dataSource={tableProps.dataSource}
          rowSelection={tableProps.rowSelection}
          pagination={false}
          scroll={{ x: 1000, y: windowHeight - 240 }}
          bordered
        />
      </div>

      <div className="flex items-center justify-end gap-5 w-full bg-gray-footer-table h-10 mt-[15px] p-[10px] fixed bottom-0 z-[9999]">
        <button className="btn-default" onClick={onSave}>保存</button> {/* ←ここを追加 */}
        <button className={buttonDisabled} onClick={onDelete}>
          削除
        </button>
      </div>
    </div>
  );
};

export default TableUI;
