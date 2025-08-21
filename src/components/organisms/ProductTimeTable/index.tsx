'use client';

import React, { useState } from 'react';
import { Button, Dropdown, Form, MenuProps } from 'antd';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, Maximize2, Menu, AlertTriangle } from "lucide-react";
import ConfirmModal from '@/components/molecules/ConfirmModal';
import { EModalType } from '@/utils/enum';
import { DoubleLeftOutlined, FullscreenExitOutlined } from '@ant-design/icons';
import { siteConfig } from '@/config/site';

// ProductTimeTableコンポーネントとしてページを直接実装
const ProductTimeTable: React.FC = () => {
    const router = useRouter();
    const [form] = Form.useForm();
    const [currentDate, setCurrentDate] = useState(new Date(2024, 1, 27)); // 2月は0から始まるので1=2月
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('');
    const [hasEdited, setHasEdited] = useState(false);

    // 前日・翌日に移動する関数
    const goToPreviousDay = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() - 1);
        setCurrentDate(newDate);
    };

    const goToNextDay = () => {
        const newDate = new Date(currentDate);
        newDate.setDate(currentDate.getDate() + 1);
        setCurrentDate(newDate);
    };

    // 日付をフォーマットする関数
    const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const dayOfWeek = ["日", "月", "火", "水", "木", "金", "土"][date.getDay()];
        return `${year}年 ${month}月 ${day}日 (${dayOfWeek})`;
    };

    // 時間の配列を生成
    const hours = Array.from({ length: 13 }, (_, i) => i + 8); // 8:00から20:00まで

    // スケジュールデータ
    const scheduleData = [
        {
            product: "ホットサンド",
            deliveryDate: "3/8 21:32",
            quantity: "100",
            processType: "K成型 kt-01",
            processes: [
                { type: "粉軽量", code: "SK-0111", start: 9, duration: 1.5, status: "normal" },
                { type: "ミキシング", code: "SK-0112", start: 13, duration: 2, status: "striped" },
                { type: "成型", code: "SK-0113", start: 14, duration: 6, status: "normal" },
            ],
        },
        {
            product: "ホットサンド",
            deliveryDate: "3/8 21:32",
            quantity: "100",
            processType: "K成型 kt-01",
            processes: [
                { type: "粉軽量", code: "SK-0111", start: 11, duration: 5, status: "normal" },
                { type: "ミキシング", code: "SK-0112", start: 14, duration: 2, status: "normal" },
            ],
        },
        {
            product: "ホットサンド",
            deliveryDate: "3/8 21:32",
            quantity: "100",
            processType: "K成型 kt-01",
            processes: [
                { type: "粉軽量", code: "SK-0111", start: 11, duration: 2, status: "normal" },
                { type: "ミキシング", code: "SK-0112", start: 13, duration: 2, status: "striped" },
                { type: "成型", code: "SK-0113", start: 16, duration: 3, status: "normal" },
            ],
        },
    ];

    // モーダル関連の関数
    const openModalDelete = () => {
        setModalType(EModalType.DELETE);
        setIsModalOpen(true);
    };

    const openModalSaveData = () => {
        setModalType(EModalType.SAVE);
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleOk = () => {
        setIsModalOpen(false);
        switch (modalType) {
            case EModalType.SAVE:
                // saveData();
                router.back();
                break;
            case EModalType.DELETE:
                // DeleteData();
                break;
            default:
                break;
        }
    };

    // 戻るボタンのハンドラー
    const onBackPage = () => {
        if (hasEdited) {
            openModalSaveData();
        } else {
            router.back();
        }
    };

    // ダミー関数（ProductNameMasterとの互換性のため）
    const addNewRowTable = () => {
        console.log('Add new row');
    };

    const exportCSV = () => {
        console.log('Export CSV');
    };

    const importCSV = () => {
        console.log('Import CSV');
    };

    const saveData = () => {
        console.log('Save data');
    };

    // 斜線パターンのインラインスタイル
    const stripedStyle = {
        backgroundImage:
            "repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(255, 255, 255, 0.5) 5px, rgba(255, 255, 255, 0.5) 10px)",
    };

    const items: MenuProps['items'] = siteConfig.navItems.map((i) => {
        return {
            key: i.href,
            label: i.label,
        };
    });
    const handleChangePage: MenuProps['onClick'] = ({ key }) => {
        router.push(key);
    };
    return (
        <>
            <div className="flex flex-col h-screen bg-white">
                {/* ヘッダー */}
                <header style={{ backgroundColor: "#30a3b6" }} className="text-white flex items-center justify-between p-2">
                    <div className="flex items-center space-x-4">
                        <h1 className="text-xl font-bold">工程表</h1>
                        <button
                            style={{ backgroundColor: "white", color: "#30a3b6" }}
                            className="px-4 py-1 rounded hover:bg-gray-100"
                        >
                            工程表切替
                        </button>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="flex space-x-1 p-1">
                            <button className="h-8 w-8 text-gray-700 bg-white rounded  hover:bg-gray-100 flex items-center justify-center">
                                <DoubleLeftOutlined className="h-5 w-5 transform rotate-90" />
                            </button>
                            <button className="h-8 w-8 text-gray-700 bg-white rounded  hover:bg-gray-100 flex items-center justify-center">
                                <ChevronUp className="h-5 w-5" />
                            </button>
                            <button className="h-8 w-8 text-gray-700 bg-white rounded  hover:bg-gray-100 flex items-center justify-center">
                                <ChevronDown className="h-5 w-5" />
                            </button>
                            <button className="h-8 w-8 text-gray-700 bg-white rounded  hover:bg-gray-100 flex items-center justify-center">
                                <DoubleLeftOutlined className="h-5 w-5 transform -rotate-90" />
                            </button>
                        </div>

                        <button
                            // onClick={exportCSV}
                            style={{ backgroundColor: "white", color: "#30a3b6" }}
                            className="px-4 py-1 rounded hover:bg-gray-100"
                        >
                            出力
                        </button>
                        <button
                            style={{ backgroundColor: "white", color: "#30a3b6" }}
                            className="px-4 py-1 rounded hover:bg-gray-100"
                        >
                            取込
                        </button>
                    </div>

                    <div className="flex items-center space-x-2">
                        <button
                            onClick={onBackPage}
                            style={{ backgroundColor: "white", color: "#30a3b6" }}
                            className="px-4 py-1 rounded hover:bg-gray-100"
                        >
                            戻る
                        </button>
                        <Dropdown menu={{ items, onClick: handleChangePage }} trigger={['click']}>
                            <button onClick={(e) => e.preventDefault()} className="mr-2">
                                <Menu className="cursor-pointer text-white" />
                            </button>
                        </Dropdown>
                        <button className="h-8 w-8 bg-white text-gray-700 hover:bg-gray-100 flex items-center justify-center rounded">
                            <FullscreenExitOutlined className="h-5 w-5" />
                        </button>
                        <span className="text-gray-700 text-sm">縮小</span>
                    </div>
                </header>

                {/* サブヘッダー */}
                <div className="flex border-b">
                    <button style={{ backgroundColor: "#30a3b6" }} className="text-white text-sm px-4 py-2 ml-4 mr-52 mt-4 hover:bg-opacity-90 rounded">
                        検索
                    </button>
                    <button style={{ backgroundColor: "#30a3b6" }} className="text-white text-sm  px-4 py-2 mx-4 mt-4 hover:bg-opacity-90 rounded">
                        時間外
                    </button>
                    <button style={{ backgroundColor: "#30a3b6" }} className="text-white text-sm  px-4 py-2  mx-4 mt-4  hover:bg-opacity-90 rounded">
                        実績
                    </button>
                </div>

                {/* 日付ナビゲーション */}
                <div className="flex items-center justify-between p-2 border-b bg-gray-50">
                    <div className="flex items-center">
                        <button onClick={goToPreviousDay} className="px-2">
                            &lt;
                        </button>
                        <span className="text-lg font-bold mx-2">{formatDate(currentDate)}</span>
                        <button onClick={goToNextDay} className="px-2">
                            &gt;
                        </button>
                    </div>

                    {/* 時間スケール */}
                    <div className="flex-1 ml-[80px] -mr-[60px] flex justify-between px-4">
                        {hours.map((hour) => (
                            <div key={hour} className="text-center mx-auto font-medium">
                                {hour}:00
                            </div>
                        ))}
                    </div>
                </div>

                {/* スケジュール本体 */}
                <div className="flex-1 overflow-auto">
                    {scheduleData.map((item, index) => {
                        // 各アイテムの高さを計算（プロセス数 × 50px）
                        const itemHeight = item.processes.length * 50;

                        return (
                            <div key={index} className="flex border-b" style={{ height: `${itemHeight}px`, minHeight: '60px' }}>
                                {/* 左側の製品情報 */}
                                <div className="w-[180px] p-2 flex flex-col justify-center items-start border-r bg-gray-50">
                                    <div className="text-lg font-bold">{item.product}</div>
                                    <div className="text-sm">納期:{item.deliveryDate}</div>
                                    <div className="text-sm">数量:{item.quantity}</div>
                                </div>

                                {/* 工程タイプ */}
                                <div className="w-[100px] p-2 flex flex-col justify-center items-center border-r bg-gray-50">
                                    <div className="text-sm">{item.processType.split(" ")[0]}</div>
                                    <div className="text-sm font-bold">{item.processType.split(" ")[1]}</div>
                                </div>

                                {/* 工程リスト - 実際のプロセス数だけを表示 */}
                                <div className="w-[120px] border-r text-white flex flex-col">
                                    {item.processes.map((process, pIndex) => (
                                        <div
                                            key={pIndex}
                                            style={{ backgroundColor: "#FF69B4", height: '50px' }}
                                            className="flex items-center justify-center border-b last:border-b-0"
                                        >
                                            <div className="text-center">
                                                <div className="text-xs">{process.type}</div>
                                                <div className="text-xs">{process.code}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* タイムライングリッド */}
                                <div className="flex-1 relative mx-0 grid grid-cols-12 border-r">
                                    {/* グリッドライン */}
                                    {Array.from({ length: 12 }).map((_, i) => (
                                        <div key={i} className="border-r border-gray-200 h-full"></div>
                                    ))}

                                    {/* 縦方向のグリッドライン (より細かい区切り) */}
                                    <div className="absolute inset-0 w-full h-full pointer-events-none">
                                        {Array.from({ length: 48 }).map((_, i) => (
                                            <div
                                                key={i}
                                                className={`absolute h-full ${i % 2 === 0 ? 'border-r border-gray-300' : 'border-r border-dashed border-gray-200'}`}
                                                style={{ left: `${(i / 48) * 100}%` }}
                                            ></div>
                                        ))}

                                        {/* 横方向のグリッドライン (プロセス間の境界) */}
                                        {item.processes.length > 1 && Array.from({ length: item.processes.length - 1 }).map((_, i) => (
                                            <div
                                                key={`horizontal-${i}`}
                                                className="absolute w-full border-b border-gray-300"
                                                style={{ top: `${(i + 1) * 50}px` }}
                                            ></div>
                                        ))}
                                    </div>

                                    {/* プロセスバー - 実際のプロセス数だけを表示 */}
                                    {item.processes.map((process, pIndex) => {
                                        const startPosition = ((process.start - 8) / 12) * 100;
                                        const width = (process.duration / 12) * 100;

                                        return (
                                            <div
                                                key={pIndex}
                                                className="absolute h-[20px] z-10"
                                                style={{
                                                    left: `${startPosition}%`,
                                                    width: `${width}%`,
                                                    top: `${pIndex * 50 + 5}px`,
                                                }}
                                            >
                                                {process.status === "warning" ? (
                                                    <div className="flex justify-center items-center h-full">
                                                        <AlertTriangle className="text-red-500 h-6 w-6" />
                                                    </div>
                                                ) : (
                                                    <div
                                                        className={`h-5 w-full rounded-md border border-[#00a0e9] ${process.status === "striped"
                                                            ? "bg-white [background-image:repeating-linear-gradient(135deg,#00a0e9,#00a0e9_1px,transparent_1px,transparent_6px)]"
                                                            : "bg-[#00a0e9]"
                                                            }`}
                                                    ></div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <footer style={{ backgroundColor: "#30a3b6" }} className="text-white flex items-center justify-between p-2 h-5"></footer>
            </div>

            <ConfirmModal isModalOpen={isModalOpen} type={modalType} handleCancel={handleCancel} handleOk={handleOk} />
        </>
    );
};

export default ProductTimeTable;