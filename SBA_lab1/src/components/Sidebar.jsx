import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={{ width: "200px", borderRight: "1px solid #000", padding: "15px" }}>
      <Link to="/" style={{ display: "block", marginBottom: "10px" }}>
        Trang Chủ
      </Link>

      <Link to="/agents">
        Quản Lý Đại Lý
      </Link>
    </div>
  );
}
