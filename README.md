
# データの格納手順 (Redis & MongoDB)

このドキュメントでは、`grandTest.json` を **Redis** と **MongoDB** に格納し、正しく保存されていることを確認する手順をまとめます。


---

## **1. Redis にデータを格納する**
### **① JSONデータを Redis に保存する**
以下のコマンドを実行し、`grandTest.json` の内容を Redis に保存します。

```sh
cat grandTest.json | docker exec -i tag_japan_redis redis-cli -x set grandTest
```

### **② Redis にデータが格納されたか確認する**
Redis CLI を起動し、データを確認します。

```sh
docker exec -it tag_japan_redis redis-cli
```

Redis CLI が起動したら、以下のコマンドを入力し、データを取得します。

```sh
get grandTest
```

正常に保存されていれば、`grandTest.json` の内容がそのまま表示されます。


※ `unknown command` のエラーが出た場合は、`get grandTest` を使用してください。

---

## **2. MongoDB にデータを格納する**
### **① JSONデータを MongoDB にコピーする**
ホストから Mongo コンテナに `grandTest.json` をコピーします。

```sh
docker cp grandTest.json tag_japan_mongo:/data/grandTest.json
```

### **② MongoDB に JSON をインポートする**
コピーしたファイルを MongoDB にインポートします。

```sh
docker exec -it tag_japan_mongo mongoimport --db mydatabase --collection mycollection --file /data/grandTest.json --jsonArray
```

**成功すると、以下のようなメッセージが表示されます。**
```
2025-02-24T11:48:06.811+0000    connected to: localhost
2025-02-24T11:48:06.928+0000    imported 30 documents
```

### **③ MongoDB に保存されたデータを確認する**
データが正しく保存されているか確認するために、MongoDB のシェルを開きます。

```sh
docker exec -it tag_japan_mongo mongo --eval "use mydatabase; db.mycollection.find().pretty();"
```

データが JSON 形式で表示されれば、MongoDB に正しく保存されています。

---

## **3. Redis のデータを削除する**
Redis に間違ったデータが保存されてしまった場合、以下のコマンドで削除できます。

```sh
docker exec -it tag_japan_redis redis-cli del grandTest
```

削除後、`get grandTest` を実行し、`(nil)` が返ってくることを確認してください。

---


