import { Sequelize } from "sequelize"
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
    process.env.DATABASE_URL,
    process.env.DATABASE_USERNAME,
    process.env.DATABASE_PASSWORD,
    {
        dialect: "mysql",
        host: "localhost",
        logging: console.log,
    }
)

export async function connect() {
    try {
        await sequelize.authenticate();
    } catch (error) {
        console.error("Unable to connect with database: " + error);
    }
}

export default sequelize;