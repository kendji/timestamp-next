import { s_d_role_controllerFindByIdRequestDto, s_d_role_controllerFindByIdResponseDto } from "./s_d_role_controllerFindByIdDto";
import { s_d_role_controllerRepository } from "./s_d_rolerRepository";

export class s_d_role_FindByIdUseCase {
    constructor(private repository: s_d_role_controllerRepository) { }

    async execute(request: s_d_role_controllerFindByIdRequestDto): Promise<s_d_role_controllerFindByIdResponseDto | null> {
        console.log(" `usecase.execute()` が呼ばれました。ID:", request.role_id);

        // `findById()` の戻り値が `{ status, code, data }` なので `data` を取得
        const result = await this.repository.findById(request.role_id);
        console.log("`repository.findById()` の結果:", result);

        // エラーハンドリング
        if (!result || result.status === "error" || !result.data) {
            console.log("データが見つかりませんでした。");
            return null;
        }

        const data = result.data; // ここで `data` を取得

        return {
            role_id: data.role_id,
            controller: data.controller,
            value: data.value,
            deletedFlag: data.deletedFlag,
            createdAt: data.createdAt,
            create_user: data.create_user,
            updata_ata: data.updata_ata,
            update_user: data.update_user,
            yobi: data.yobi
        };
    }
}
