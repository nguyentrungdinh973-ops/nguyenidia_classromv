import { connection } from '../../../lib/db'; // Đảm bảo đường dẫn này đúng với file db.js của bạn
import bcrypt from 'bcrypt';
import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        const body = await req.json();
        const { type } = body;

        // 1. Xử lý Đăng ký
        if (type === 'register') {
            const { email, password, fullname } = body;
            const username = email; // Lấy luôn email làm username
            const hashedPassword = await bcrypt.hash(password, 10);
            
            const query = 'INSERT INTO users (username, email, password_hash, fullname) VALUES (?, ?, ?, ?)';
            await connection.execute(query, [username, email, hashedPassword, fullname]);
            
            return NextResponse.json({ message: 'Đăng ký thành công!' }, { status: 201 });
        } 

        // 2. Xử lý Đăng nhập
        else if (type === 'login') {
            const { email, password } = body;
            const [rows] = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);

            if (rows.length === 0) {
                return NextResponse.json({ message: 'Email không tồn tại' }, { status: 401 });
            }

            const user = rows[0];
            const isMatch = await bcrypt.compare(password, user.password_hash);

            if (!isMatch) {
                return NextResponse.json({ message: 'Sai mật khẩu' }, { status: 401 });
            }

            return NextResponse.json({ 
                message: 'Đăng nhập thành công', 
                user: { username: user.username } 
            }, { status: 200 });
        }

        // 3. Xử lý Liên hệ (Phần mới thêm vào, không ảnh hưởng đến 2 phần trên)
        else if (type === 'contact') {
            const { firstName, lastName, email, phone, message } = body;

            // Câu lệnh SQL nạp vào bảng contacts trong XAMPP
            const query = 'INSERT INTO contacts (first_name, last_name, email, phone, message) VALUES (?, ?, ?, ?, ?)';
            await connection.execute(query, [firstName, lastName, email, phone, message]);

            return NextResponse.json({ message: 'Gửi liên hệ thành công!' }, { status: 200 });
        }

        // Nếu action không khớp
        else {
            return NextResponse.json({ message: 'Action không hợp lệ' }, { status: 400 });
        }

    } catch (error) {
        console.error("Lỗi server:", error);
        return NextResponse.json({ message: 'Lỗi server: ' + error.message }, { status: 500 });
    }
} // <--- Đây là dấu đóng hàm quan trọng nhất bị thiếu trong ảnh của bạn