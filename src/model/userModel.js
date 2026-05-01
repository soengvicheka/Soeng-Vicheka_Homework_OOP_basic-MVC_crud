
import BaseModel from './BaseModel.js';
import { connection } from '../config/db.js'

const userModel = {
    // get all users
    getAllUsers: (callback) => {
        connection.query('SELECT * FROM users', callback);
    },
    // get user by id
    getUserById: (id, callback) => {
        connection.query('SELECT * FROM users WHERE id = ?', [id], callback);
    },
    // create user
    createUser: (user, callback) => {
        connection.query('INSERT INTO users SET ?', user, callback);
    },
    // update user
    updateUser: (id, user, callback) => {
        connection.query('UPDATE users SET ? WHERE id = ?', [user, id], callback);
    },
    // delete user
    deleteUser: (id, callback) => {
        connection.query('DELETE FROM users WHERE id = ?', [id], callback);
    }
}

export default userModel;