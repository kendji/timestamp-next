# 📖 API テンプレートディレクトリ (`template`)

このディレクトリには、API のエンドポイントを追加する際のテンプレートが含まれています。
API の追加や変更を行う際は、**このテンプレートを参考に実装してください。**

---

## 📌 `GET` 以外のエンドポイントの作成方法

### **対応する HTTP メソッドと処理の流れ**

| メソッド | 処理内容 |
|----------|----------|
| `POST`   | データの新規作成 |
| `PUT`    | データの更新 |
| `DELETE` | データの削除 |

### **共通の `Handler` を `Common` ディレクトリに配置**

共通の処理 (`バリデーション`, `エラーハンドリング` など) は `Common` ディレクトリに格納し、各エンドポイントで再利用できるようにします。

- `Common/Handler.ts` → API 共通のバリデーションやレスポンスフォーマットを管理
- `Common/Validation.ts` → `Zod` などを使用したリクエストバリデーション
- `Common/StatusCode.ts` → 統一されたエラーハンドリング

---

## 📌 `req` (リクエスト) および `res` (レスポンス) の DTO 定義

**DTO (Data Transfer Object) を定義することで、型安全性を向上させ、一貫性のある API を実装できます。**

### **📌 リクエスト DTO (`req` の型定義)**

#### `POST` のリクエスト DTO 例

```typescript
export interface CreateDataRequestDto {
    name: string;
    description: string;
    createdAt: Date;
    createdBy: string;
}
```

#### `PUT` のリクエスト DTO 例

```typescript
export interface UpdateDataRequestDto {
    id: number;
    name?: string;
    description?: string;
    updatedAt: Date;
    updatedBy: string;
}
```

#### `DELETE` のリクエスト DTO 例

```typescript
export interface DeleteDataRequestDto {
    id: number;
}
```

---

### **📌 レスポンス DTO (`res` の型定義)**

#### `POST` / `PUT` のレスポンス DTO 例

```typescript
export interface DataResponseDto {
    id: number;
    name: string;
    description: string;
    status: "success" | "error";
    createdAt: Date;
    updatedAt?: Date;
}
```

#### `DELETE` のレスポンス DTO 例

```typescript
export interface DeleteResponseDto {
    id: number;
    status: "deleted";
}
```

---

## 📌 `POST`, `PUT`, `DELETE` のエンドポイント実装方法

### **`POST` の実装例**

```typescript
import { NextRequest, NextResponse } from "next/server";
import { CreateDataRequestDto } from "../dto/CreateDataRequestDto";
import { createDataUseCase } from "../usecases/CreateDataUseCase";

export async function POST(req: NextRequest) {
    try {
        const body: CreateDataRequestDto = await req.json();
        const result = await createDataUseCase.execute(body);
        return NextResponse.json(result, { status: 201 });
    } catch (error) {
        return NextResponse.json({ status: "error", message: "Internal Server Error" }, { status: 500 });
    }
}
```

### **`PUT` の実装例**

```typescript
import { NextRequest, NextResponse } from "next/server";
import { UpdateDataRequestDto } from "../dto/UpdateDataRequestDto";
import { updateDataUseCase } from "../usecases/UpdateDataUseCase";

export async function PUT(req: NextRequest) {
    try {
        const body: UpdateDataRequestDto = await req.json();
        const result = await updateDataUseCase.execute(body);
        return NextResponse.json(result, { status: 200 });
    } catch (error) {
        return NextResponse.json({ status: "error", message: "Internal Server Error" }, { status: 500 });
    }
}
```

### **`DELETE` の実装例**

```typescript
import { NextRequest, NextResponse } from "next/server";
import { DeleteDataRequestDto } from "../dto/DeleteDataRequestDto";
import { deleteDataUseCase } from "../usecases/DeleteDataUseCase";

export async function DELETE(req: NextRequest) {
    try {
        const { id }: DeleteDataRequestDto = await req.json();
        await deleteDataUseCase.execute(id);
        return NextResponse.json({ id, status: "deleted" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ status: "error", message: "Internal Server Error" }, { status: 500 });
    }
}
```

---

## **📌 まとめ**
✅ **`Common` ディレクトリに共通処理 (`Handler`, `Validation`, `StatusCode`) を配置**
✅ **`req`, `res` の DTO を定義して、型安全な API を設計**
✅ **`POST`, `PUT`, `DELETE` のエンドポイントを統一フォーマットで実装**
✅ **このテンプレートを活用し、API の拡張をスムーズに行えるようにする**

