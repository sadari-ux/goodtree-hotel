"use client"; // Bắt buộc có dòng này ở đầu file Next.js khi dùng fetch/useState
import { useState, useEffect } from 'react';

export default function UserList() {
  // Tạo kho chứa dữ liệu
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Thay thế chuỗi này bằng ĐƯỜNG LINK BẠN VỪA COPY Ở BƯỚC 1
    const apiUrl = 'https://69d0ae9890cd06523d5d6014.mockapi.io/User'; 

    // Bắt đầu gọi API
    fetch(apiUrl)
      .then((res) => res.json()) // Biến dữ liệu thô thành dạng JSON
      .then((data) => {
        setUsers(data); // Đưa dữ liệu vào kho chứa
        setIsLoading(false); // Tắt hiệu ứng loading
      })
      .catch((error) => console.error("Lỗi lấy dữ liệu:", error));
  }, []);

  // Trong lúc chờ tải dữ liệu thì hiển thị chữ này
  if (isLoading) return <div className="p-8 text-xl">Đang tải danh sách...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Danh sách Tài khoản (Khách/Nhân viên)</h1>
      
      {/* Vẽ một cái bảng HTML cơ bản để hiển thị */}
      <table className="min-w-full border-collapse border border-gray-300 shadow-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">ID</th>
            <th className="border border-gray-300 px-4 py-2">Họ & Tên</th>
            <th className="border border-gray-300 px-4 py-2">Email</th>
            <th className="border border-gray-300 px-4 py-2">Mật khẩu</th>
          </tr>
        </thead>
        <tbody>
          {/* Lặp qua từng user lấy được và in ra các hàng (row) */}
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50 text-center">
              <td className="border border-gray-300 px-4 py-2">{user.id}</td>
              {/* LƯU Ý: Phải gọi đúng user.Name, user.Email viết hoa chữ đầu như trong hình chụp của bạn */}
              <td className="border border-gray-300 px-4 py-2 font-medium">{user.Name}</td>
              <td className="border border-gray-300 px-4 py-2">{user.Email}</td>
              <td className="border border-gray-300 px-4 py-2 text-gray-500">{user.Password}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}