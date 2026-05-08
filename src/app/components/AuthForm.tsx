'use client';

import { useState } from 'react';

export default function AuthForm() {

    const [isLogin, setIsLogin] = useState(true);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        fullname: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        const typeToSend = isLogin ? 'login' : 'register';

        try {

            const res = await fetch('/api/auth', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                },

                body: JSON.stringify({
                    ...formData,
                    type: typeToSend,
                }),

            });

            const data = await res.json();

            if (res.ok) {

                alert(
                    isLogin
                        ? 'Đăng nhập thành công!'
                        : 'Đăng ký thành công!'
                );

                setFormData({
                    username: '',
                    email: '',
                    password: '',
                    fullname: '',
                });

            } else {

                alert(data.message || 'Có lỗi xảy ra');

            }

        } catch (error) {

            alert('Lỗi kết nối server');

        }
    };

    return (

        <div className="max-w-md mx-auto p-8 bg-white shadow-lg rounded-lg mt-10">

            <h2 className="text-2xl font-bold text-center mb-6">

                {isLogin ? 'Đăng nhập' : 'Đăng ký'}

            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                {!isLogin && (
                    <>
                        <input
                            type="text"
                            placeholder="Tên đăng nhập"
                            required
                            value={formData.username}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    username: e.target.value,
                                })
                            }
                            className="w-full p-3 border rounded-md"
                        />

                        <input
                            type="text"
                            placeholder="Họ và tên"
                            required
                            value={formData.fullname}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    fullname: e.target.value,
                                })
                            }
                            className="w-full p-3 border rounded-md"
                        />
                    </>
                )}

                <input
                    type="email"
                    placeholder="Email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            email: e.target.value,
                        })
                    }
                    className="w-full p-3 border rounded-md"
                />

                <input
                    type="password"
                    placeholder="Mật khẩu"
                    required
                    value={formData.password}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            password: e.target.value,
                        })
                    }
                    className="w-full p-3 border rounded-md"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded-md"
                >
                    {isLogin ? 'Đăng nhập' : 'Đăng ký'}
                </button>

            </form>

            <p className="mt-4 text-center text-sm">

                {isLogin
                    ? 'Chưa có tài khoản?'
                    : 'Đã có tài khoản?'
                }

                <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="ml-1 text-blue-600"
                >
                    {isLogin
                        ? 'Đăng ký ngay'
                        : 'Đăng nhập'
                    }
                </button>

            </p>

        </div>
    );
}