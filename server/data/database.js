import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

export const sequelize = new Sequelize("myapp_db", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

export const database = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    await sequelize.sync({ alter: true });
    console.log("✅ Tables created/updated successfully");
  } catch (error) {
    console.log("❌ Database connection error:", error);
  }
};
