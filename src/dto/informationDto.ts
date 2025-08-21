import { informationDtoInterface } from "./informationDtoInterface"

export class informationDto implements informationDtoInterface {
    private _processData: string[];
    private _caseesData: string[];
    private _achievementData: string[];

    constructor(
        process: string[],
        casees: string[],
        achievement: string[]
    ) {
        // 配列を新しいインスタンスとしてコピーする
        this._processData = [...process];
        this._caseesData = [...casees];
        this._achievementData = [...achievement];
    }

    get process() { return this._processData; }
    get casees() { return this._caseesData; }
    get achievement() { return this._achievementData; }
}