// useFetchMasterAllData.ts
import { useState, useEffect } from "react";
import { fetchAllData } from "./fetchAllData";

// useFetchMasterAllData.ts の修正版
export const useFetchMasterAllData = (masterName: string) => {
    const [data, setData] = useState<any[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let isMounted = true;

        const fetchMasterData = async () => {
            setIsLoading(true);
            try {
                const result = await fetchAllData(masterName);

                if (isMounted) {
                    console.log(`${masterName}のデータ取得成功:`, result);
                    setData(result || []);
                    setError(null);
                }
            } catch (err: any) {
                console.error(`${masterName}のデータ取得エラー:`, err);

                if (isMounted) {
                    setError(err);
                    setData(null);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchMasterData();

        return () => {
            isMounted = false;
        };
    }, [masterName]);

    return { data, isLoading, error };
};