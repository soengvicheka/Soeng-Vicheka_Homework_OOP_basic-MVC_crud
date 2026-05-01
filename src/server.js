

import express from "express"

//add this 
import userController from "./controller/userController.js";

const app = express();

router.get('/', userController.getAllUsers.bind(userController));
router.get('/:id', userController.getUserById.bind(userController));
router.post('/',userController.createUser.bind(userController));
router.put('/:id',userController.updateUser.bind(userController));
router.delete('/:id', userController.deleteUser.bind(userController));

app.use(express.json());

import router from "./route/userRoute.js";

app.get('/', (req, res) => {
    res.send("Hello world")
})

app.use('/users', router);

const port = process.env.PORT || 4000

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
})

export default router;