'use client';
import { useEffect, useRef, useState } from 'react';

import { Checkbox, Form, Input } from 'antd';
import type { TableColumnsType } from 'antd';
import clsx from 'clsx';

import { DataProductDetailSettings } from '@/app/(group-layout)/product-detail-settings/page';
import { ButtonAddHeaderTable } from '@/components/atoms/ButtonAddHeaderTable';
import { ButtonAddItem } from '@/components/atoms/ButtonAddItem';
import ErrorMessage from '@/components/atoms/ErrorMessage';
import { FormItemRequired } from '@/components/atoms/FormItemRequired';
import InputDate from '@/components/atoms/InputDate';
import SelectKB from '@/components/atoms/SelectKB';
import ConfirmModal from '@/components/molecules/ConfirmModal';
import TableUI from '@/components/molecules/TableUI';
import { EModalType } from '@/utils/enum';
import { useRouter } from 'next/navigation';
import { options } from '@/app/(home-layout)/dashboard/product-detail-settings/page';
import InputNumberKB from '@/components/atoms/InputNumberKB';

export interface ProductDetailSettingsProps {
  dataSource: DataProductDetailSettings[];
  options: options;
}

const ProductDetailSettings: React.FC<ProductDetailSettingsProps> = (
  { dataSource, options }
) => {
  const titlePage = '製品詳細指示設定';

  const optionFake = [
    { value: 'A', label: 'A' },
    { value: 'B', label: 'B' },
  ];

  const nameColumnRef1 = useRef<HTMLTableCellElement | null>(null);
  const nameColumnRef2 = useRef<HTMLTableCellElement | null>(null);
  const nameColumnRef3 = useRef<HTMLTableCellElement | null>(null);
  const nameColumnRef4 = useRef<HTMLTableCellElement | null>(null);
  const nameColumnRef5 = useRef<HTMLTableCellElement | null>(null);
  const nameColumnRef6 = useRef<HTMLTableCellElement | null>(null);
  const nameColumnRef7 = useRef<HTMLTableCellElement | null>(null);
  const nameColumnRef8 = useRef<HTMLTableCellElement | null>(null);

  const nameColumnRefs = [
    nameColumnRef1,
    nameColumnRef2,
    nameColumnRef3,
    nameColumnRef4,
    nameColumnRef5,
    nameColumnRef6,
    nameColumnRef7,
    nameColumnRef8,
  ];

  const [widthTable, setWidthTable] = useState(0);
  const [widthFirstColumn, setWidthFirstColumn] = useState(0);

  useEffect(() => {
    const updateWidth = () => {
      const newWidths = nameColumnRefs.map((ref) => (ref.current ? ref.current.offsetWidth + 2 : 0));

      if (nameColumnRefs[0].current) {
        setWidthFirstColumn(nameColumnRefs[0].current.offsetWidth + 10);
      }

      const total = newWidths.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
      setWidthTable(total);
    };

    window.addEventListener('resize', updateWidth);
    updateWidth();

    // Cleanup
    return () => {
      window.removeEventListener('resize', updateWidth);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //部門
  const departmentOptions = options.department.map((item) => {
    return { value: item.han_name, label: item.han_name };
  });
  //工程
  const processOptions = options.procsess.map((item) => {
    return { value: item.kotei_name, label: item.kotei_name };
  });
  //小工程グループ
  const subProcessGroupOptions = options.subprocesgroup.map((item) => {
    return { value: item.syo_koutei_group_name, label: item.syo_koutei_group_name };
  });
  //小工程
  const subProcessOptions = options.subprocess.map((item) => {
    return { value: item.syo_koutei_name, label: item.syo_koutei_name };
  });
  //作業
  const taskOptions = options.task.map((item) => {
    return { value: item.sagyo_name, label: item.sagyo_name };
  });
  //装置
  const equipmentOptions = options.equipment.map((item) => {
    return { value: item.souchi_name, label: item.souchi_name };
  });
  //準備
  const preparationOptions = options.preparation.map((item) => {
    return { value: item.befaft_group_name, label: item.befaft_group_name };
  });
  //混載
  const mixedOptions = options.mixture.map((item) => {
    return { value: item.konasai_group_name, label: item.konasai_group_name };
  });

  const columns: TableColumnsType = [
    //工程*
    {
      title: (
        <div className="flex items-center justify-center gap-1 h-14">
          <div>工程</div>
          <ButtonAddHeaderTable name="新規登録" />
        </div>
      ),
      key: '工程',
      className: '!p-1 relative',
      align: 'center' as const,
      width: 170,
      render: (_: any) => (
        <div ref={nameColumnRef1}>
          <div className="absolute top-1 left-0 w-full">
            <div className="flex flex-col gap-4 px-[10px] w-full">
              <FormItemRequired label="部門" name={[2, 'test']} rules={[]}>
                <SelectKB style={{ width: '100%', height: 32 }} options={departmentOptions} />
              </FormItemRequired>
              <FormItemRequired label="工程" name={[3, 'test']} rules={[]}>
                <SelectKB style={{ width: '100%', height: 32 }} options={processOptions} />
              </FormItemRequired>
            </div>
          </div>

          <div className="absolute left-0 bottom-[6px] w-[calc(100%+2px)]">
            <ButtonAddItem color="blue" />
          </div>

          <div
            className="absolute left-0 bottom-0 h-[6px] bg-blue-button z-[999]"
            style={{ width: `${widthTable}px` }}
          ></div>
        </div>
      ),
    },

    //小工程グループ
    {
      title: '小工程グループ',
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 170,
      render: (_: any, record: any) => (
        <div className={`grid grid-rows-${record.field2.length} h-full`} ref={nameColumnRef2}>
          {[1, 2].map((i: any, index: number) => (
            <div
              className={clsx('row-span-1 w-full border-b flex flex-col !px-[10px] !py-1 border-primary relative', {
                'border-none': index === record.field2.length - 1,
              })}
              key={i}
            >
              <div className="flex justify-start mb-[10px]">
                <Checkbox />
              </div>

              <SelectKB style={{ width: '100%', height: 32 }} options={subProcessGroupOptions} />

              <div className="absolute left-0 bottom-[6px] w-[calc(100%+2px)]">
                <ButtonAddItem color="green" />
              </div>
              <div
                className="absolute left-0 bottom-0 w-[1318px] h-[6px] bg-green-button z-[888]"
                style={{ width: `${widthTable - widthFirstColumn}px` }}
              ></div>
            </div>
          ))}
        </div>
      ),
    },

    //小工程
    {
      title: (
        <div className="flex items-center justify-center gap-1 h-14">
          <div>小工程</div>
          <ButtonAddHeaderTable name="新規登録" />
        </div>
      ),
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 170,
      render: (_: any, record: any) => (
        <div className={`grid grid-rows-${record.field3.length} h-full`} ref={nameColumnRef3}>
          {record.field3.map((i: any, index: number) => (
            <div
              className={clsx(
                'row-span-1 w-full border-b flex flex-col !px-[10px] !py-1 gap-[10px] relative border-primary',
                {
                  'border-none': index === record.field3.length - 1,
                },
              )}
              key={i}
            >
              <div>
                <p className="text-left text-base font-bold mb-[10px]">処理区分</p>
                <Input />
              </div>

              <FormItemRequired label="小工程" name={[index, 'test11']} rules={[]}>
                <SelectKB style={{ width: '100%', height: 32 }} options={subProcessOptions} />
              </FormItemRequired>

              <div>
                <p className="text-left text-base font-bold mb-[10px]">担当者</p>
                <Input />
              </div>
              <div className="absolute left-0 bottom-[6px] w-[calc(100%+2px)]">
                <ButtonAddItem color="pink" />
              </div>
            </div>
          ))}
        </div>
      ),
    },

    // 作業 & 装置
    {
      title: (
        <div className="flex items-center justify-center gap-1">
          <div>作業</div>
          <ButtonAddHeaderTable name="新規登録" />
        </div>
      ),
      align: 'center' as const,
      children: [
        {
          title: (
            <div className="flex items-center justify-center gap-1">
              <div>装置</div>
              <ButtonAddHeaderTable name="新規登録" />
            </div>
          ),
          key: '開始日時',
          className: '!p-0 relative',
          align: 'center' as const,
          width: 150,
          render: (_: any, record: any) => (
            <div className={`grid grid-rows-${record.field4.length} h-full`} ref={nameColumnRef4}>
              {record.field4.map((_i: any, index: number) => (
                <div
                  className={clsx(
                    'row-span-1 w-full border-b flex flex-col !px-[10px] !py-1 gap-[10px] border-primary relative',
                    {
                      'border-none': index === record.field4.length - 1,
                    },
                  )}
                  key={index}
                >
                  <FormItemRequired label="作業" name={[index, 'test2222']} rules={[]}>
                    <SelectKB style={{ width: '100%', height: 32 }} options={taskOptions} />
                  </FormItemRequired>

                  <FormItemRequired
                    label="装置"
                    name={[index, 'test333']}
                    rules={[
                      {
                        required: true,
                        message: <ErrorMessage message="片方必ず設定" />,
                      },
                    ]}
                  >
                    <SelectKB style={{ width: '100%', height: 32 }} options={equipmentOptions} />
                  </FormItemRequired>
                </div>
              ))}
            </div>
          ),
        },
      ],
    },

    //グループ
    {
      title: 'グループ',
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 200,
      render: (_: any, record: any) => (
        <div className={`grid grid-rows-${record.field2.length} h-full`} ref={nameColumnRef5}>
          {record.field2.map((_i: any, index: number) => (
            <div
              className={clsx('row-span-1 w-full border-b flex flex-col !px-[10px] !py-1 gap-[10px] border-primary', {
                'border-none': index === record.field2.length - 1,
              })}
              key={index}
            >
              <div>
                <p className="text-left text-base font-bold mb-[10px]">前後作業省略グループ</p>
                <SelectKB style={{ width: '100%', height: 32 }} options={preparationOptions} />
              </div>
              <div>
                <p className="text-left text-base font-bold mb-[10px]">混載グループ</p>
                <SelectKB style={{ width: '100%', height: 32 }} options={mixedOptions} />
              </div>
            </div>
          ))}
        </div>
      ),
    },

    // 標準処理
    {
      title: '標準処理',
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 200,
      render: (_: any, record: any) => (
        <div className={`grid grid-rows-${record.field2.length} h-full`} ref={nameColumnRef6}>
          {record.field2.map((_i: any, index: number) => (
            <div
              className={clsx('row-span-1 w-full border-b flex flex-col !px-[10px] !py-1 gap-[10px] border-primary', {
                'border-none': index === record.field2.length - 1,
              })}
              key={index}
            >
              <div>
                <p className="text-left text-base font-bold mb-[10px]">基準ロット数</p>
                <Input />
              </div>

              <div>
                <p className="text-left text-base font-bold mb-[10px]">下限ロット数</p>
                <Input />
              </div>

              <FormItemRequired label="サイクルタイム (分)" name={[6, 'test']} rules={[]}>
                <Input />
              </FormItemRequired>

              <div className="mb-10">
                <p className="text-left text-base font-bold mb-[10px]">標準処理人数 (人)</p>
                <Input />
              </div>
            </div>
          ))}
        </div>
      ),
    },

    // 処理詳細設定
    {
      title: '処理詳細設定',
      key: 'action1',
      className: '!p-0',
      align: 'center' as const,
      width: 260,
      render: (_: any, record: any) => (
        <div className={`grid grid-rows-${record.field2.length} h-full`} ref={nameColumnRef7}>
          {[1, 2].map((_i: any, index: number) => (
            <div
              className={clsx('row-span-1 w-full border-b flex flex-col !px-[10px] !py-1 gap-[10px] border-primary', {
                'border-none': index === record.field2.length - 1,
              })}
              key={_i}
            >
              {[1, 2].map((e) => (
                <div className={clsx('row-span-1 w-full flex flex-col !py-1 gap-[10px]')} key={e}>
                  <div>
                    <p className="text-left text-base font-bold mb-[10px]">必要熟練者数(人)</p>
                    <Input />
                  </div>

                  {/* とりあえず手動で変更かける */}
                  <div key={e}>
                    <p className="text-left text-base font-bold">次の小工程からこの小工程の</p>

                    <div className="flex items-center my-[10px]">
                      <div className="flex items-center gap-1">
                        <SelectKB style={{ width: '75px', height: 32 }}
                          options={[
                            { value: '開始', label: '開始' },
                            { value: '終了', label: '終了' },
                          ]}
                          className="flex-1" />
                        <p className="font-bold text-base">から</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <SelectKB style={{ width: '75px', height: 32 }}
                          options={[
                            { value: '前に', label: '前に' },
                            { value: '後に', label: '後に' },
                          ]}
                          className="flex-1" />
                        <p className="font-bold text-base">に開始</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">

                      <SelectKB style={{ width: '80%', height: 32 }}
                        options={[
                          { value: 1, label: '1分後に' },
                          { value: 5, label: '5分後に' },
                          { value: 10, label: '10分後に' },
                          { value: 15, label: '15分後に' },
                          { value: 20, label: '20分後に' },
                        ]}
                        className="flex-1" />
                      <p className="font-bold text-base">に開始</p>
                    </div>

                    {/* <Input /> */}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ),
    },

    // ガントチャート
    {
      title: 'ガントチャート',
      align: 'center' as const,
      className: '!p-0',
      width: 170,
      render: (_: any, record: any) => (
        <div className={`grid grid-rows-${record.field5.length} h-full`} ref={nameColumnRef8}>
          {record.field5.map((_i: any, index: number) => (
            <div
              className={clsx('row-span-1 w-full border-b flex flex-col gap-[10px] !py-1 border-primary relative', {
                'border-none': index === record.field5.length - 1,
              })}
              key={index}
            >
              <div className="flex flex-col gap-[10px] !px-[10px]">
                <FormItemRequired label="着手時間" name={[7, 'test']} rules={[]}>
                  <InputDate />
                </FormItemRequired>

                <FormItemRequired label="終了時間" name={[8, 'test']} rules={[]}>
                  <InputDate />
                </FormItemRequired>
              </div>

              <div className="w-full">
                <ButtonAddItem color="orange" />
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const SearchItemComponent = () => {

    // 製品名称->製品名称オプション
    const productNameOptions = options.product.map((item) => {
      return { value: item.seihin_name, label: item.seihin_name };
    });

    const productCodeOptions = options.product.map((item) => {
      return { value: item.seihin_code, label: item.seihin_code };
    });

    const colorOptions = options.color.map((item) => {
      return { value: item.color_code, label: item.color_code };
    });

    return (
      <div className="flex items-center justify-center w-full gap-8">
        <FormItemRequired layout="horizontal" label="製品名称" name={[9, 'test']} rules={[]}>
          <SelectKB style={{ width: '190px', height: 32 }} options={productNameOptions} />
        </FormItemRequired>

        <div className="flex gap-2 items-center">
          <p className="flex-shrink-0 text-base font-bold">製品コード</p>
          <SelectKB style={{ width: '190px', height: 32 }} options={productCodeOptions} />
        </div>

        <div className="flex gap-2 items-center">
          <p className="flex-shrink-0 text-base font-bold">製品の色</p>
          <SelectKB style={{ width: '190px', height: 32 }} options={colorOptions} />
        </div>

        {/* 仕様書と違うように思うので、SelectKB->InputNumberKB　へ変更 */}
        <div className="flex gap-2 items-center">
          <p className="flex-shrink-0 text-base font-bold">製品下限数</p>
          <InputNumberKB
            style={{ width: '120px', height: 32 }}
            defaultValue={10}
            min={1}
            max={100}
            onChange={(value) => console.log('値が変更されました:', value)}
          />
        </div>
      </div>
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
            dataSource,
          }}
          showNewAddition={false}
          showIntake={true}
          SearchItemComponent={SearchItemComponent()}
          onBackPage={onBackPage}
          onDelete={onDelete}
        />
      </Form>

      <ConfirmModal isModalOpen={isModalOpen} type={modalType} handleCancel={handleCancel} handleOk={handleOk} />
    </div>
  );
};

export default ProductDetailSettings;
