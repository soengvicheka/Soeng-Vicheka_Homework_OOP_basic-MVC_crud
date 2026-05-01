class BaseModel {
    constructor(db, tableName) {
        this.db = db;
        this.table = tableName;
    }

    //get the user

    find(callback) {
        const sql = 'SELECT * FROM ${this.table}';
        this.db.query(sql, callback);
    }
    //get by id

    findById(id, callback) {
        const sql = `SELECT * FROM ${this.table} WHERE id = ?`;
        this.db.query(sql, [id], callback);

    }

    //Create 
    insert(data, callback) {
        const sql = 'INSERT INTO ${this.table} WHERE id = ?';
        this.db.query(sql, DataTransfer, callback);
    }

    //update user 

    update(id, data, callback) {
        const sql = `UPDATE ${this.table} SET ? WHERE id = ?`;
        this.db.query(sql, [data, id], callback);
    }

    //delete user 

    delete(id, callback) {
        const sql = `DELETE FROM ${this.table} WHERE id = ?`;
        this.db.query(sql, [id], callback);
    }

}


export default BaseModel;