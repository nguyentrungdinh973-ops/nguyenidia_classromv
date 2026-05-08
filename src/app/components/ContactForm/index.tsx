'use client';

import { useState } from 'react';

export default function ContactForm() {

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        try {

            const res = await fetch('/api/auth', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                },

                body: JSON.stringify({
                    ...formData,
                    type: 'contact',
                }),

            });

            const data = await res.json();

            if (res.ok) {

                alert('Gửi liên hệ thành công!');

                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    message: '',
                });

            } else {

                alert(data.message || 'Có lỗi xảy ra');

            }

        } catch (error) {

            alert('Lỗi server');

        }
    };

    return (

        <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-lg mt-10 dark:border-gray-800 transition-colors duration-300">

            <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">

                Liên Hệ Với Chúng Tôi

            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div className="grid grid-cols-2 gap-4">

                    <input
                        type="text"
                        placeholder="Tên"
                        required
                        value={formData.firstName}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                firstName: e.target.value,
                            })
                        }
                        className="w-full p-3 border rounded-md bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <input
                        type="text"
                        placeholder="Họ"
                        required
                        value={formData.lastName}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                lastName: e.target.value,
                            })
                        }
                        className="w-full p-3 border rounded-md bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                </div>

                <div className="grid grid-cols-2 gap-4">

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
                        className="w-full p-3 border rounded-md bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                    <input
                        type="text"
                        placeholder="Số điện thoại"
                        value={formData.phone}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                phone: e.target.value,
                            })
                        }
                        className="w-full p-3 border rounded-md bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                    />

                </div>

                <textarea
                    placeholder="Lời nhắn"
                    required
                    value={formData.message}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            message: e.target.value,
                        })
                    }
                    className="w-full p-3 border rounded-md h-32 bg-white text-black dark:bg-gray-800 dark:text-white dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-md"
                >
                    Gửi đi
                </button>

            </form>

        </div>
    );
}