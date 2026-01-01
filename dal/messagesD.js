import pool from '../db/mysql.js'

export async function insertMessage(username,cipher_type,encrypted_text,inserted_at) {
  const [rows]=await pool.execute(`INSERT INTO messages (username,cipher_type,encrypted_text,inserted_at) VALUES (${username},${cipher_type},${encrypted_text},${inserted_at})`)
  return rows
}