import { useState, useEffect } from "react";
import axios from "axios";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

/* ===============================
   HOME PAGE (/)
================================ */
function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setData(res.data.slice(0, 5)));
  }, []);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <nav className="flex justify-between mb-6">
        <h1 className="text-xl font-bold">S.Tech News</h1>
        <Link to="/login" className="text-blue-600 font-medium">
          Admin Login
        </Link>
      </nav>

      {data.map((item) => (
        <div key={item.id} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-bold">{item.title}</h3>
          <p className="text-gray-500 text-sm">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

/* ===============================
   LOGIN PAGE (/login)
================================ */
function Login({ setIsAuth }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      localStorage.setItem("isAuth", "true");
      setIsAuth(true);
      navigate("/admin", { replace: true });
    } else {
      alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Admin Login
        </h2>

        <input
          className="w-full p-2 border rounded mb-4"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-2 border rounded mb-4"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Login
        </button>

        <p className="text-center mt-4 text-sm">
          <Link to="/" className="text-blue-500">
            ← กลับหน้า Home
          </Link>
        </p>
      </form>
    </div>
  );
}

/* ===============================
   ADMIN PAGE (/admin)
================================ */
function Admin({ setIsAuth }) {
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setData(res.data.slice(0, 5)));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !body) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    if (editingId !== null) {
      setData((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, title, body }
            : item
        )
      );
    } else {
      setData([{ id: Date.now(), title, body }, ...data]);
    }

    setTitle("");
    setBody("");
    setEditingId(null);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setTitle(item.title);
    setBody(item.body);
    window.scrollTo(0, 0);
  };

  const handleDelete = (id) => {
    if (window.confirm("ต้องการลบข่าวนี้หรือไม่?")) {
      setData((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("isAuth");
    setIsAuth(false);
    navigate("/", { replace: true });
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <nav className="flex justify-between mb-6">
        <Link to="/" className="text-blue-500">
          Home
        </Link>
        <button
          onClick={logout}
          className="text-red-500 font-bold"
        >
          Logout
        </button>
      </nav>

      <form
        onSubmit={handleSubmit}
        className={`bg-white p-4 rounded shadow mb-6 border-t-4
        ${editingId ? "border-orange-500" : "border-blue-500"}`}
      >
        <h2 className="font-bold mb-3">
          {editingId ? "แก้ไขข่าว" : "เพิ่มข่าวใหม่"}
        </h2>

        <input
          className="w-full p-2 border mb-3"
          placeholder="หัวข้อข่าว"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full p-2 border mb-3"
          rows="3"
          placeholder="เนื้อหาข่าว"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="flex gap-3">
          <button className="flex-1 bg-blue-600 text-white py-2 rounded">
            บันทึก
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTitle("");
                setBody("");
              }}
              className="flex-1 bg-gray-400 text-white rounded"
            >
              ยกเลิก
            </button>
          )}
        </div>
      </form>

      {data.map((item) => (
        <div
          key={item.id}
          className="bg-white p-4 rounded shadow mb-3 flex justify-between"
        >
          <div>
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-sm text-gray-500">
              {item.body}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleEdit(item)}
              className="text-orange-500 text-sm"
            >
              แก้ไข
            </button>
            <button
              onClick={() => handleDelete(item.id)}
              className="text-red-500 text-sm"
            >
              ลบ
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ===============================
   APP + ROUTER
================================ */
function App() {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("isAuth") === "true") {
      setIsAuth(true);
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* ถ้า login แล้ว ห้ามเข้า /login */}
        <Route
          path="/login"
          element={
            isAuth ? (
              <Navigate to="/admin" />
            ) : (
              <Login setIsAuth={setIsAuth} />
            )
          }
        />

        {/* ถ้าไม่ได้ login แล้วเข้า /admin → กลับหน้า Home */}
        <Route
          path="/admin"
          element={
            isAuth ? (
              <Admin setIsAuth={setIsAuth} />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

