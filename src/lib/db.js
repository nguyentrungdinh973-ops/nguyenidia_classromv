// src/lib/db.js
import mysql from 'mysql2/promise';

export const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Nếu bạn có đặt mật khẩu XAMPP thì điền vào, không thì để trống
  database: 'ctech_db',
  port: 3636 // Kiểm tra lại port XAMPP của bạn (thường là 3306, nếu là 3636 thì sửa lại nhé)
});