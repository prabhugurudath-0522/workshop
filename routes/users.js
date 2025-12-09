const express = require("express");
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  patchUser
} = require("../controllers/userController");


const router = express.Router();


// POST /api/users - Create a new user
router.post("/", createUser);
// GET /api/users - Get all users

router.get("/",getAllUsers);


// GET /api/users/:id - Get user by ID

router.get("/:id",getUserById);
//GET /api/users/:id


// put /api/users/:id - Get user by ID

router.put("/:id",updateUser);
// patch /api/users/:id - Partially update user by ID
router.patch("/:id", patchUser);



// delete /api/users/:id - Get user by ID

router.delete("/:id",deleteUser);
module.exports=router;