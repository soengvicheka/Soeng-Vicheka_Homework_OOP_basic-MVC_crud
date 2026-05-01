
import BaseController from './BaseController.js'
import userModel from '../model/userModel.js'

const userController = {
    // get all users
    getAllUsers: (req, res) => {
        userModel.getAllUsers((err, results) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json(results);
            }
        });
    },
    // get user by id
    getUserById: (req, res) => {
        const { id } = req.params;
        userModel.getUserById(id, (err, results) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else if (results.length === 0) {
                res.status(404).json({ message: 'User not found' });
            } else {
                res.json(results[0]);
            }
        });
    },
    // create user
    createUser: (req, res) => {
        const user = req.body;
        userModel.createUser(user, (err, results) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.status(201).json({ message: 'User created', id: results.insertId });
            }
        });
    },
    // update user
    updateUser: (req, res) => {
        const { id } = req.params;
        const user = req.body;
        userModel.updateUser(id, user, (err, results) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else if (results.affectedRows === 0) {
                res.status(404).json({ message: 'User not found' });
            } else {
                res.json({ message: 'User updated' });
            }
        });
    },
    // delete user
    deleteUser: (req, res) => {
        const { id } = req.params;
        userModel.deleteUser(id, (err, results) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else if (results.affectedRows === 0) {
                res.status(404).json({ message: 'User not found' });
            } else {
                res.json({ message: 'User deleted' });
            }
        });
    }
}

export default userController;