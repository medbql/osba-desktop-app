const DB = require('better-sqlite3');
const path = require('path')

class Table {
  constructor(table) {
    this.db = new DB(path.join(__dirname, '../dataBase/Osba.db'), { readonly: false });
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

  //add data to table
  Insert(data) {
    console.log(this.table, '\n')
    console.log(data)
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
        console.log('not')
      }
    } catch (error) {
      console.log(error)
    }
  }
}


const Personnes = new Table('Personnes');

module.exports = { Personnes }
