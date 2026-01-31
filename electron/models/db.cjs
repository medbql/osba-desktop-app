const DB = require('better-sqlite3');
const path = require('path')
const { app } = require('electron');

const dbPath = app.isPackaged ? path.join(process.resourcesPath, 'electron/db/Osba.db')
  : path.join(__dirname, '../db/Osba.db');

class Table {
  constructor(table) {
    this.db = new DB(dbPath, { readonly: false });
    this.table = table;
  }
  //get all rows in table
  async All() {
    return new Promise((resolve, reject) => {
      try {
        const all_rows = this.db.prepare(`SELECT * FROM ${this.table}`).all();
        resolve(all_rows)
      } catch (error) {
        reject(error)
      }

    })
  }

  //get by id
  async Row(id) {
    try {
      const data = this.db.prepare(`SELECT * FROM ${this.table} WHERE CIN = ?`).get(id);
      return Promise.resolve({ status: 200, data: data });
    } catch (err) {
      return err;
    }
  }
  //add data to table
  async Insert(data) {
    try {
      if (data.length > 0) {
        const sql_query = this.db.prepare(`INSERT INTO ${this.table} (${Object.keys(data[0])})
                                           VALUES (?,?,?,?);`);
        const saveUsers = this.db.transaction(() => {
          data.forEach(element => {
            sql_query.run(Object.values(element))
          });
        })
        saveUsers();
      } else {
        const sql_query = this.db.prepare(`INSERT INTO ${this.table} (${Object.keys(data)})
                                                 VALUES (${Object.keys(data).map(() => '?').toString()})`);
        sql_query.run(Object.values(data));
        return Promise.resolve({ status: 201 })
      }
    } catch (error) {
      throw new Error(error)
    }
  }
}



const Personnes = new Table('Personnes');

module.exports = { Personnes }
