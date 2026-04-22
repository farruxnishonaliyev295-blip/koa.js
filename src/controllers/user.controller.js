const User = require("../models/user.model");

const createUser = async (ctx) => {
    try {
        const user = await User.create(ctx.request.body);
        ctx.body = { success: true, data: user };
    } catch (error) {
        ctx.status = 400;
        ctx.body = { success: false, message: error.message };
    }
};

const getUsers = async (ctx) => {
    const users = await User.find();
    ctx.body = { success: true, data: users };
};

const getUserById = async (ctx) => {
    const user = await User.findById(ctx.params.id);

    if (!user) {
        ctx.status = 404;
        ctx.body = { message: "User not found" };
        return;
    }

    ctx.body = { success: true, data: user };
};

const updateUser = async (ctx) => {
    const user = await User.findByIdAndUpdate(
        ctx.params.id,
        ctx.request.body,
        { new: true }
    );

    if (!user) {
        ctx.status = 404;
        ctx.body = { message: "User not found" };
        return;
    }

    ctx.body = { success: true, data: user };
};

const deleteUser = async (ctx) => {
    const user = await User.findByIdAndDelete(ctx.params.id);

    if (!user) {
        ctx.status = 404;
        ctx.body = { message: "User not found" };
        return;
    }

    ctx.body = { success: true, message: "User deleted" };
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
};