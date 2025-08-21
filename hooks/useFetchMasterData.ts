import { useState, useEffect } from "react";
import { fetchData } from "./fetchData";

type MasterData = {
    masterName: string;
    id: string;
};

export const useFetchMasterData = (masterName: string, id: string) => {
    const [data, setData] = useState<MasterData | null>(null);

    useEffect(() => {
        const fetchMasterData = async () => {
            try {
                const result = await fetchData(masterName, id);
                setData(result);
            } catch (err: any) {
                console.error("マスターデータ取得エラー:", err);
                throw new Error(`Error fetching master data: ${err.message}`);
            }
        };

        fetchMasterData();
    }, [masterName, id]);

    return data;
};