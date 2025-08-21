
export default function manufacture() {
    return (
        <div className="mx-auto">
            <div className="w-full mx-auto py-2 flex justify-between bg-[#2DA2BB]">


                <div className="flex">
                    <h1 className="text-xl ml-6 mr-36 font-bold text-white">製品工程マスタ</h1>
                    <div className="rounded-md whitespace-nowrap bg-white px-4 mr-10 text-[#2DA2BB] text-center flex-none">工程表切替</div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-1 bg-white"><svg className="h-6 w- text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="7 11 12 6 17 11" />  <polyline points="7 17 12 12 17 17" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-1 bg-white"><svg className="h-6 w-6 text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 15 12 9 18 15" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-1 bg-white"><svg className="h-6 w-6 text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="6 9 12 15 18 9" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap px-2 mr-4 bg-white"><svg className="h-6 w-6 text-gray-900" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">  <path stroke="none" d="M0 0h24v24H0z" />  <polyline points="7 7 12 12 17 7" />  <polyline points="7 13 12 18 17 13" /></svg></div>
                    <div className="btn rounded-md whitespace-nowrap bg-white px-4 ml-6 mr-4 text-[#2DA2BB]">出力</div>
                    <div className="btn rounded-md whitespace-nowrap bg-white px-4 mr-4 text-[#2DA2BB]">取込</div>
                </div>

                <div className="flex">
                    <div className="btn rounded-md whitespace-nowrap  bg-white px-4 mr-4 text-right text-[#2DA2BB] flex-1">戻る         </div>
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



            <div className="w-full flex py-2 bg-[#EAF6F8]">
                <div className="flex w-2/12">
                    <svg className="h-8 w-8 text-gray-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">  <polyline points="7 13 12 18 17 13" />  <polyline points="7 6 12 11 17 6" />
                    </svg>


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

                    <div className="w-[48px]">▶</div>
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
            {/* ここまでOK */}

            <div className="flex">
                <div className="flex w-2/12">
                    <div className="bg-white text-[#708DA2] border text-center w-40">


                    </div>
                    <div className="bg-white text-[#708DA2] border w-28 text-center">

                        <p>K成型</p>

                        <p>kt-01</p>

                    </div>
                    <div className="bg-[#FF69B4] text-white text-center w-28">


                        <div className="border-b-2 h-[48px]">
                            <p>粉計量</p>
                            <p>SK-0111</p>
                        </div>

                        <div className="border-b-2 h-[48px]">
                            <p>ミキシング</p>
                            <p>SK-0112</p>
                        </div>

                        <div className="border-b-2 h-[48px]">
                            <p>成型</p>
                            <p>SK-0113</p>
                        </div>


                    </div>

                </div>


                <div className="w-10/12">

                    {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="flex">
                            <div className="bg-[#ADD8E6] w-[48px] h-[48px]">
                                {/* aoiro */}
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
            <div className="flex">
                <div className="flex w-2/12">
                    <div className="bg-white text-[#708DA2] border text-center w-40">


                    </div>
                    <div className="bg-white text-[#708DA2] border w-28 text-center">

                        <p>K成型</p>

                        <p>kt-01</p>

                    </div>
                    <div className="bg-[#FF69B4] text-white text-center w-28">


                        <div className="border-b-2 h-[48px]">
                            <p>粉計量</p>
                            <p>SK-0111</p>
                        </div>

                        <div className="border-b-2 h-[48px]">
                            <p>ミキシング</p>
                            <p>SK-0112</p>
                        </div>

                        <div className="border-b-2 h-[48px]">
                            <p>成型</p>
                            <p>SK-0113</p>
                        </div>


                    </div>

                </div>

                <div className="w-10/12">


                    {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="flex">
                            <div className="bg-[#ADD8E6] w-[48px] h-[48px]">
                                {/* aoiro */}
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
            <div className="flex">
                <div className="flex w-2/12">
                    <div className="bg-white text-[#708DA2] border text-center w-40">



                    </div>
                    <div className="bg-white text-[#708DA2] border w-28 text-center">

                        <p>K成型</p>

                        <p>kt-01</p>

                    </div>
                    <div className="bg-[#FF69B4] text-white text-center w-28">

                        <div className="border-b-2 h-[48px]">
                            <p>粉計量</p>
                            <p>SK-0111</p>
                        </div>

                        <div className="border-b-2 h-[48px]">
                            <p>ミキシング</p>
                            <p>SK-0112</p>
                        </div>

                        <div className="border-b-2 h-[48px]">
                            <p>成型</p>
                            <p>SK-0113</p>
                        </div>


                    </div>

                </div>

                <div className="w-10/12">

                    {Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="flex">
                            <div className="bg-[#ADD8E6] w-[48px] h-[48px]">
                                {/* aoiro */}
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


                    {/* ここから下が表より下になる。 */}

                </div>

            </div>

        </div>

    );
}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          