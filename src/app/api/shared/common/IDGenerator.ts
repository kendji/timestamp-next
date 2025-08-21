import fs from 'fs';
import path from 'path';
import { IdGeneratorInterface } from './IDGenerator.interface';

const ID_CONFIG_PATH = path.join(process.cwd(), 'config/IDData.json');

export class IdGenerator implements IdGeneratorInterface {
    private static instance: IdGenerator;
    private counters: Record<string, number>;

    private constructor() {
        // ✅ `IDData.json` の存在チェック
        if (!fs.existsSync(ID_CONFIG_PATH)) {
            console.warn(`⚠️ ${ID_CONFIG_PATH} が見つかりません。新しく作成します。`);
            fs.mkdirSync(path.dirname(ID_CONFIG_PATH), { recursive: true });
            fs.writeFileSync(ID_CONFIG_PATH, JSON.stringify({}, null, 2), 'utf8');
        }

        // ✅ ID データをロード
        try {
            const data = fs.readFileSync(ID_CONFIG_PATH, 'utf8');
            this.counters = JSON.parse(data);
        } catch (error) {
            console.error('🚨 IDData.json の読み込みに失敗:', error);
            this.counters = {};
        }
    }

    public static getInstance(): IdGenerator {
        if (!IdGenerator.instance) {
            IdGenerator.instance = new IdGenerator();
        }
        return IdGenerator.instance;
    }

    /**
     * ✅ 一時的にランダムなIDを返す（`100000` 〜 `999999`）
     */
    public generateId(tableName: string): number {
        const randomId = Math.floor(Math.random() * 900000) + 100000; // 100000〜999999 のランダムな整数
        console.log(`⚡ [${tableName}] 生成されたランダムID:`, randomId);
        return randomId;
    }

    /**
     * 現在の ID を取得（使わない場合は `generateId()` のみを使う）
     */
    public getCurrentId(tableName: string): number {
        return this.counters[tableName] || Math.floor(Math.random() * 900000) + 100000;
    }

    /**
     * ID を手動設定（ランダム化中は使用しない）
     */
    public setId(tableName: string, id: number): void {
        this.counters[tableName] = id;
        this.saveCounters();
    }

    /**
     * ID のカウンターを保存（ランダム化中は影響なし）
     */
    private saveCounters(): void {
        try {
            fs.writeFileSync(ID_CONFIG_PATH, JSON.stringify(this.counters, null, 2), 'utf8');
        } catch (error) {
            console.error('🚨 IDData.json の保存に失敗:', error);
        }
    }
}

// ✅ アプリ起動時に `IDData.json` をチェック
IdGenerator.getInstance();
