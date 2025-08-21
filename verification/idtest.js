// test-id-generator.js
const fs = require('fs');
const path = require('path');

// JSONファイルのパスを相対パスに変更
const ID_CONFIG_PATH = path.join(__dirname, 'id-counters.json');

class JsonIdGenerator {
  constructor() {
    try {
      // ファイルが存在しない場合は作成する
      if (!fs.existsSync(ID_CONFIG_PATH)) {
        fs.writeFileSync(ID_CONFIG_PATH, JSON.stringify({}, null, 2), 'utf8');
      }
      const data = fs.readFileSync(ID_CONFIG_PATH, 'utf8');
      this.counters = JSON.parse(data || '{}');
    } catch (error) {
      console.error('Error loading ID counters:', error);
      this.counters = {};
    }
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new JsonIdGenerator();
    }
    return this.instance;
  }

  generateId(tableName) {
    if (!this.counters[tableName]) {
      this.counters[tableName] = 1;
    }

    const currentId = this.counters[tableName];
    this.counters[tableName]++;
    this.saveCounters();

    return currentId;
  }

  getCurrentId(tableName) {
    return this.counters[tableName] || 1;
  }

  setId(tableName, id) {
    this.counters[tableName] = id;
    this.saveCounters();
  }

  saveCounters() {
    try {
      fs.writeFileSync(ID_CONFIG_PATH, JSON.stringify(this.counters, null, 2), 'utf8');
    } catch (error) {
      console.error('Error saving ID counters:', error);
    }
  }
}

// テスト実行コード
function runTest() {
  const idGenerator = JsonIdGenerator.getInstance();

  // いくつかのテーブルでIDを生成
  const tables = ['s_m_seihin_mst', 's_m_koutei_mst', 's_m_souchi_mst'];

  for (const table of tables) {
    console.log(`Current ID for ${table}: ${idGenerator.getCurrentId(table)}`);

    // 3回IDを生成
    for (let i = 0; i < 3; i++) {
      const newId = idGenerator.generateId(table);
      console.log(`Generated new ID for ${table}: ${newId}`);
    }

    console.log(`Current ID after generations for ${table}: ${idGenerator.getCurrentId(table)}`);
    console.log('-------------------');
  }

  // IDを明示的に設定
  idGenerator.setId('s_m_user_mst', 100);
  console.log(`Set ID for s_m_user_mst to 100, current value: ${idGenerator.getCurrentId('s_m_user_mst')}`);

  // 現在のカウンターの状態を表示
  console.log('\nCurrent counters state:');
  console.log(JSON.stringify(idGenerator.counters, null, 2));
}

// テスト実行
runTest();