import bcrypt from "bcryptjs";
import User from "../entity/User.js";

const SALT_ROUNDS = 10;

const httpError = (status, message) => {
    const err = new Error(message);
    err.status = status;
    return err;
};

const sanitizeUser = (user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
});

export const createUser = async (userData) => {
    const newUser = await User.create(userData);
    return sanitizeUser(newUser);
};

export const registerUser = async ({ name, email, password }) => {
    if (!name || !email || !password) {
        throw httpError(400, "Name, email and password are required");
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
        throw httpError(409, "Email is already registered");
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    return createUser({ name, email, password: hashedPassword });
};

export const loginUser = async (email, password) => {
    if (!email || !password) {
        throw httpError(400, "Email and password are required");
    }

    const existingUser = await User.findOne({ where: { email } });
    if (!existingUser) {
        throw httpError(401, "Invalid email or password");
    }

    const passwordMatches = await bcrypt.compare(password, existingUser.password);
    if (!passwordMatches) {
        throw httpError(401, "Invalid email or password");
    }

    return sanitizeUser(existingUser);
};
