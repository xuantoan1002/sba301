import { Link } from "react-router-dom";
import PaginationInfo from "../components/PaginationInfo";

export default function AgentList() {
  return (
    <div>
      <h3>DANH SÁCH ĐẠI LÝ</h3>

      {/* FILTER */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "15px" }}>
        <div>
          <label>Tài khoản:</label>
          <input style={{ marginLeft: "10px" }} />
        </div>

        <div>
          <label>Trạng Thái:</label>
          <select style={{ marginLeft: "10px" }}>
            <option>Tất cả</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Tên Đại Lý:</label>
        <input style={{ marginLeft: "10px", width: "300px" }} />
        <button style={{ marginLeft: "15px" }}>Tìm Đại Lý</button>
      </div>

      {/* TABLE */}
      <table border="1" width="100%" cellPadding="5">
        <thead style={{ background: "#bcd" }}>
          <tr>
            <th>STT</th>
            <th>Email</th>
            <th>Tên Đại Lý</th>
            <th>Địa Chỉ</th>
            <th>Trạng Thái</th>
            <th>Ngày Đăng Ký</th>
            <th>Số Dư Tài Khoản</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>
              <Link to="/agents/1">thanhvn@gmail.com</Link>
            </td>
            <td>Nguyen Van Thanh</td>
            <td>Số 35, Xuân Đỉnh, Hà Nội</td>
            <td></td>
            <td>20-01-2015</td>
            <td>33000</td>
            <td>
              <Link to="/agents/1">Xem Chi Tiết</Link>
            </td>
          </tr>
        </tbody>
      </table>

      {/* FOOT TABLE */}
      <PaginationInfo from={0} to={0} total={0} />
    </div>
  );
}
