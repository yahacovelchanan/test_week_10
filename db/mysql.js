import mysql from "mysql2/promise"
import dotenv from "dotenv";
dotenv.config();


const pool = mysql.createPool({
  host: process.env.HOST || 'localhost',
  user: process.env.USER || 'root',
  password: process.env.PASSWORD || '12345678',
  database: process.env.DATABASE || 'test_week_10',
});

export async function createDatabase() {
  const [database]=await pool.execute(`create database if not exists test_week_10`)
  return database
   }

export async function createTable() {
  const [table]=await pool.execute(`CREATE TABLE if not exists messages(ID int AUTO_INCREMENT primary key,username varchar(50) unique not null,cipher_type varchar(20),encrypted_text text,inserted_at date)`)
  return table
}
// createDatabase()
// createTable()








export default pool;