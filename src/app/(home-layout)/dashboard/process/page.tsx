'use client';

import { SubprocessMainSubOptions } from "@/utils/enum";
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Process() {
    const router = useRouter();

    // 親コンポーネントを強制的に非表示にする
    useEffect(() => {
        // ダッシュボードの親要素を探して非表示にする
        const parentElements = document.querySelectorAll('[class*="dashboard"], [class*="Dashboard"], [id*="dashboard"], [id*="Dashboard"]');
        const allParents = document.querySelectorAll('div');

        // 明らかな親コンテナを探す
        allParents.forEach(el => {
            // このコンポーネントが子要素として含まれている直接の親を探す
            if (el.children.length > 0 && el !== document.body) {
                const thisElement = document.getElementById('process-root');
                if (thisElement && el.contains(thisElement) && el !== thisElement) {
                    // 親要素のスタイルを保存
                    el.setAttribute('data-original-style', el.getAttribute('style') || '');

                    // スタイルを上書き - 型アサーションを使用
                    const htmlEl = el as HTMLElement;
                    htmlEl.style.padding = '0';
                    htmlEl.style.margin = '0';
                    htmlEl.style.width = '100vw';
                    htmlEl.style.height = '100vh';
                    htmlEl.style.maxWidth = '100vw';
                    htmlEl.style.maxHeight = '100vh';
                    htmlEl.style.overflow = 'hidden';
                }
            }
        });

        // ProcessコンポーネントをZインデックスで前面に出す
        const processElement = document.getElementById('process-root');
        if (processElement) {
            const htmlProcessElement = processElement as HTMLElement;
            htmlProcessElement.style.position = 'relative';
            htmlProcessElement.style.zIndex = '1000';
            htmlProcessElement.style.width = '100vw';
            htmlProcessElement.style.height = '100vh';
            htmlProcessElement.style.backgroundColor = 'white';
        }

        // 他の可能性のある親要素を探して非表示にする
        parentElements.forEach(el => {
            // 元のスタイルを保存
            el.setAttribute('data-original-style', el.getAttribute('style') || '');

            // 非表示に設定 - 型アサーションを使用
            const htmlEl = el as HTMLElement;
            htmlEl.style.display = 'none';
        });

        // クリーンアップ関数
        return () => {
            // 元に戻す - これは個別に処理する必要があるかもしれません
            parentElements.forEach(el => {
                el.setAttribute('style', el.getAttribute('data-original-style') || '');
            });

            allParents.forEach(el => {
                if (el.hasAttribute('data-original-style')) {
                    el.setAttribute('style', el.getAttribute('data-original-style') || '');
                }
            });
        };
    }, []);

    const processData = {
        mainData: [
            {
                main: "ホットサンド",
                deadline: new Date(2025, 2, 8, 21, 32), // 2025年3月8日 21:32
                count: 100,
                sub: [
                    { subName: "K成型", subNumber: "kt-01" }
                ],
                steps: [
                    { name: "粉計量", code: "SK-0111" },
                    { name: "ミキシング", code: "SK-0112" },
                    { name: "成型", code: "SK-0113" },
                ],
            },
            {
                main: "カレーライス",
                deadline: new Date(2025, 2, 8, 21, 32),
                count: 50,
                sub: [
                    { subName: "K成型", subNumber: "kt-01" }
                ],
                steps: [
                    { name: "粉計量", code: "SK-0211" },
                    { name: "煮込み", code: "SK-0212" },
                    { name: "成型", code: "SK-0213" },
                ],
            },
            {
                main: "うどん",
                deadline: new Date(2025, 2, 8, 21, 32),
                count: 100,
                sub: [
                    { subName: "K成型", subNumber: "kt-01" }
                ],
                steps: [
                    { name: "粉計量", code: "SK-0311" },
                    { name: "こねる", code: "SK-0312" },
                    { name: "成型", code: "SK-0313" },
                ],
            },
        ],
    };

    function formatDeadline(date: Date) {
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, "0");
        let time = `${month}/${day} ${hours}:${minutes}`;
        return time;
    }

    const handleBack = () => {
        router.back(); // ダッシュボードに戻る
    };

    return (
        <div id="process-root" className="fixed top-0 left-0 w-screen h-screen bg-white z-50 overflow-auto">
            <div className="w-full py-2 flex justify-between bg-[#2DA2BB]">
                <div className="flex">
                    <h1 className="text-xl ml-6 mr-36 font-bold text-white">工程表</h1>
                    <div className="rounded-md whitespace-nowrap bg-white px-4 mr-10 text-[#2DA2BB] text-center flex-none">工程表切替</div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-1 bg-white"><svg className="h-6 w- text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="7 11 12 6 17 11" />  <polyline points="7 17 12 12 17 17" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-1 bg-white"><svg className="h-6 w-6 text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 15 12 9 18 15" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-1 bg-white"><svg className="h-6 w-6 text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 9 12 15 18 9" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-4 bg-white"><svg className="h-6 w-6 text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="7 7 12 12 17 7" />  <polyline points="7 13 12 18 17 13" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap bg-white px-4 ml-6 mr-4 text-[#2DA2BB]">出力</div>
                    <div className="btn rounded-md whitespace-nowrap bg-white px-4 mr-4 text-[#2DA2BB]">取込</div>
                </div>

                <div className="flex">
                    <button
                        onClick={handleBack}
                        className="btn rounded-md whitespace-nowrap  bg-white px-4 mr-4 text-right text-[#2DA2BB] flex-1"
                    >
                        戻る
                    </button>
                    <div className="btn rounded-md whitespace-nowrap  mr-4 text-white bg-white px-4"><svg className="h-6 w-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg></div>
                    <div className="btn rounded-xl whitespace-nowrap px-8 mr-4 text-white"><svg className="h-6 w-6" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="5 9 9 9 9 5" />  <line x1="3" y1="3" x2="9" y2="9" />  <polyline points="5 15 9 15 9 19" />  <line x1="3" y1="21" x2="9" y2="15" />  <polyline points="19 9 15 9 15 5" />  <line x1="15" y1="9" x2="21" y2="3" />  <polyline points="19 15 15 15 15 19" />  <line x1="15" y1="15" x2="21" y2="21" /></svg></div>
                    <button className="btn-primary rounded-xl whitespace-nowrap px-8 mr-4 text-white">縮小</button>
                </div>
            </div>

            <div className="w-full ml-4 py-2 flex">
                <button className="btn rounded-md text-lg bg-[#2DA2BB] text-white whitespace-nowrap px-4 mr-4">検索</button>
                <button className="btn rounded-md text-lg bg-[#2DA2BB] whitespace-nowrap px-2 mr-4 text-white ml-60">時間外</button>
                <button className="btn rounded-md text-lg bg-[#2DA2BB] whitespace-nowrap px-4 mr-4 text-white">実績</button>
            </div>

            {/* ここまでOK */}

            <div className="w-full flex py-2 bg-[#EAF6F8]">
                <div className="flex w-2/12">
                    <div className="flex">
                        <svg className="h-6 w-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        <p className="ml-2 text-lg font-semibold"><span>2024年</span><span className="mx-4">02月</span><span>27日</span><span>（火）</span></p>
                        <svg className="h-6 w-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>

                <div className="w-10/12 flex text-lg">
                    <div className="w-[48px]">◀</div>
                    <div className="w-10/12 flex">
                        {Array.from({ length: 15 }, (_, index) => {
                            const hour = 8 + index; // 開始時間8:00から計算
                            return (
                                <div key={hour} className="w-[96px]">
                                    {hour}:00
                                </div>
                            );
                        })}
                    </div>
                    <div className="w-[48px]">▶</div>
                </div>
            </div>

            <div className="flex-1 overflow-auto">
                {/* 1回目 */}
                <div className="flex">
                    <div className="flex w-2/12">
                        <div className="bg-white text-[#708DA2] border text-center w-40">
                            <p>{processData.mainData[0].main}</p>
                            <p>納期:{formatDeadline(processData.mainData[0].deadline)}</p>
                            <p>数量:{processData.mainData[0].count}</p>
                        </div>
                        <div className="bg-white text-[#708DA2] border w-28 text-center">
                            <p>{processData.mainData[0].sub[0].subName}</p>
                            <p>{processData.mainData[0].sub[0].subNumber}</p>
                        </div>
                        <div className="bg-[#FF69B4] text-white text-center w-28">
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[0].steps[0].name}</p>
                                <p>{processData.mainData[0].steps[0].code}</p>
                            </div>
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[0].steps[1].name}</p>
                                <p>{processData.mainData[0].steps[1].code}</p>
                            </div>
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[0].steps[2].name}</p>
                                <p>{processData.mainData[0].steps[2].code}</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-10/12">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="flex">
                                <div className="bg-[#ADD8E6] w-[48px] h-[48px]">
                                    {/* 青色 */}
                                </div>
                                <table className="h-[48px]">
                                    <tbody>
                                        <tr>
                                            {Array.from({ length: 52 }).map((_, i) => (
                                                <td key={i} className="w-[24px] border"></td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2回目 */}
                <div className="flex">
                    <div className="flex w-2/12">
                        <div className="bg-white text-[#708DA2] border text-center w-40">
                            <p>{processData.mainData[1].main}</p>
                            <p>納期:{formatDeadline(processData.mainData[1].deadline)}</p>
                            <p>数量:{processData.mainData[1].count}</p>
                        </div>
                        <div className="bg-white text-[#708DA2] border w-28 text-center">
                            <p>{processData.mainData[1].sub[0].subName}</p>
                            <p>{processData.mainData[1].sub[0].subNumber}</p>
                        </div>
                        <div className="bg-[#FF69B4] text-white text-center w-28">
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[1].steps[0].name}</p>
                                <p>{processData.mainData[1].steps[0].code}</p>
                            </div>
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[1].steps[1].name}</p>
                                <p>{processData.mainData[1].steps[1].code}</p>
                            </div>
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[1].steps[2].name}</p>
                                <p>{processData.mainData[1].steps[2].code}</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-10/12">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="flex">
                                <div className="bg-[#ADD8E6] w-[48px] h-[48px]">
                                    {/* 青色 */}
                                </div>
                                <table className="h-[48px]">
                                    <tbody>
                                        <tr>
                                            {Array.from({ length: 52 }).map((_, i) => (
                                                <td key={i} className="w-[24px] border"></td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3回目 */}
                <div className="flex">
                    <div className="flex w-2/12">
                        <div className="bg-white text-[#708DA2] border text-center w-40">
                            <p>{processData.mainData[2].main}</p>
                            <p>納期:{formatDeadline(processData.mainData[2].deadline)}</p>
                            <p>数量:{processData.mainData[2].count}</p>
                        </div>
                        <div className="bg-white text-[#708DA2] border w-28 text-center">
                            <p>{processData.mainData[2].sub[0].subName}</p>
                            <p>{processData.mainData[2].sub[0].subNumber}</p>
                        </div>
                        <div className="bg-[#FF69B4] text-white text-center w-28">
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[2].steps[0].name}</p>
                                <p>{processData.mainData[2].steps[0].code}</p>
                            </div>
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[2].steps[1].name}</p>
                                <p>{processData.mainData[2].steps[1].code}</p>
                            </div>
                            <div className="border-b-2 h-[48px]">
                                <p>{processData.mainData[2].steps[2].name}</p>
                                <p>{processData.mainData[2].steps[2].code}</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-10/12">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="flex">
                                <div className="bg-[#ADD8E6] w-[48px] h-[48px]">
                                    {/* 青色 */}
                                </div>
                                <table className="h-[48px]">
                                    <tbody>
                                        <tr>
                                            {Array.from({ length: 52 }).map((_, i) => (
                                                <td key={i} className="w-[24px] border"></td>
                                            ))}
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}