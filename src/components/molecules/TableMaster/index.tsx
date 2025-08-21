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
import { DataProcessNameMaster } from '@/app/(group-layout)/process-name-master/page';
import { DataProductDetailSettings } from '@/app/(group-layout)/product-detail-settings/page';
import { DataProductNameMaster } from '@/app/(group-layout)/product-name-master/page';
import { DataSubProcessNameMaster } from '@/app/(group-layout)/sub-process-name-master/page';
import { DataTaskGroupMaster } from '@/app/(group-layout)/task-group-master/page';
import { DataTaskNameMaster } from '@/app/(group-layout)/task-name-master/page';
import NotificationTable from '@/components/atoms/Notification';
import HeaderFooterBar from '@/components/molecules/HeaderFooterBar';
import 'react-toastify/dist/ReactToastify.css';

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
    | DataProductDetailSettings[]
    | DataSubProcessNameMaster[]
    | DataProcessNameMaster[];
    rowSelection?: any;
  };
  showNewAddition?: boolean;
  HeaderItemComponent?: JSX.Element;
  SearchItemComponent?: JSX.Element;
  onSave?: () => void;
  onDelete?: () => void;
  addNewRowTable?: () => void;
  exportCSV?: () => void;
  importCSV?: React.Dispatch<React.SetStateAction<Array<any>>>;
  selectedRowKeys: (string | number)[];
  onBackPage: () => void;
  onScroll: React.Dispatch<React.SetStateAction<boolean>>;
  message: string;
  status: string;
  saveData?: () => void;
  updateData?: () => void;
}

type DataCSVMaster = DataProductNameMaster;

const TableMaster: React.FC<TableMasterProps> = ({
  tableProps,
  titlePage,
  showNewAddition = true,
  SearchItemComponent,
  HeaderItemComponent,
  addNewRowTable,
  importCSV,
  exportCSV,
  onDelete,
  selectedRowKeys,
  onBackPage,
  onScroll,
  onSave,
  message,
  status,
  saveData,
  updateData
}) => {
  const buttonDisabled = clsx('btn', {
    'btn-disabled': !selectedRowKeys[0],
    'btn-danger': selectedRowKeys[0],
  });

  const handleUploadAndReadCSV = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';

    input.onchange = (event: Event) => {
      const target = event.target as HTMLInputElement;
      const file = target.files ? target.files[0] : null;

      if (file) {
        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
          const text = e.target?.result as string;
          parseCSV(text);
        };

        reader.readAsText(file);
      }
    };

    input.click();
  };

  const parseCSV = (data: string) => {
    const lines = data.split('\n');
    const result: DataCSVMaster[] = [];

    const headers = lines[0].split(',');

    for (let i = 1; i < lines.length; i++) {
      const obj = {} as DataCSVMaster;
      const currentLine = lines[i].split(',');

      headers.forEach((header, index) => {
        obj[header] = currentLine[index];
      });

      result.push(obj);
    }

    if (importCSV) importCSV(result);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement, UIEvent>) => {
    const target = e.currentTarget as HTMLDivElement;
    const { scrollTop, scrollHeight, clientHeight } = target;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      onScroll(true);
    } else {
      onScroll(false);
    }
  };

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
        saveData={saveData}
        updateData={updateData}
        deleteData={onDelete}
      >
        <div className="flex items-center">
          {HeaderItemComponent || (
            <div className="flex items-center gap-6">
              {showNewAddition && (
                <button className="btn-default" onClick={addNewRowTable}>
                  新規追加
                </button>
              )}
              <button className="btn-default" onClick={handleUploadAndReadCSV}>
                取込
              </button>
              <button className="btn-default" onClick={exportCSV}>
                出力
              </button>
            </div>
          )}
        </div>
      </HeaderFooterBar>

      <div className="flex items-center gap-4 min-h-10 px-5 my-5">{SearchItemComponent}</div>

      <div className="relative px-5">
        <Table
          className="table__header__primary"
          columns={tableProps.columns}
          dataSource={tableProps.dataSource}
          rowSelection={tableProps.rowSelection}
          pagination={false}
          scroll={{ x: 1000, y: windowHeight - 220 }}
          bordered
          onScroll={(e) => handleScroll(e)}
        />
        <div className="flex items-center justify-end mt-[15px]">
          <NotificationTable message={message} status={status} />
        </div>
      </div>

      <div className="flex items-center justify-end gap-5 w-full h-10 bg-gray-footer-table p-[10px] fixed bottom-0 z-[9999]">
        <button className="btn-default" onClick={onSave}>
          保存
        </button>
        <button className={buttonDisabled} onClick={onDelete}>
          削除
        </button>
      </div>
    </div>
  );
};

export default TableMaster;
