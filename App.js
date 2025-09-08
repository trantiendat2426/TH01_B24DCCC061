
import React, { useState, useEffect } from "react";

// Bài 1
function Bai1Display({ value }) {
  return <h2>Giá trị hiện tại: {value}</h2>;
}

// Bài 2
function CongViec({ name }) {
  return <p>- {name}</p>;
}

// Bài 3
function Box({ color }) {
  return (
    <div
      style={{
        width: "150px",
        height: "150px",
        backgroundColor: color,
        margin: "20px auto",
        border: "1px solid #000"
      }}
    ></div>
  );
}

// Bài 4
function StudentCard({ student }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{student.name}</h3>
      <button onClick={() => setShow(!show)}>
        {show ? "Ẩn chi tiết" : "Xem chi tiết"}
      </button>
      {show && (
        <div>
          <p>Tuổi: {student.age}</p>
          <p>Lớp: {student.class}</p>
        </div>
      )}
    </div>
  );
}

// Bài 5
function ClockDisplay({ time }) {
  return <h2>{time}</h2>;
}

function App() {
  //  State cho Bài 1
  const [count, setCount] = useState(0);

  //  State cho Bài 2
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  //  State cho Bài 3 
  const [color, setColor] = useState("white");

  // Data cho Bài 4 
  const students = [
    { name: "Nguyễn Văn A", age: 20, class: "D24CQCN01" },
    { name: "Trần Thị B", age: 19, class: "D24CQCN02" },
    { name: "Lê Văn C", age: 21, class: "D24CQCN03" },
  ];

  // State cho Bài 5 
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  //  Xử lý thêm công việc
  const handleAdd = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Bài 1 */}
      <h1> Ứng dụng Đếm số</h1>
      <Bai1Display value={count} />
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)} style={{ marginLeft: "10px" }}>
        +
      </button>
      <hr />

      {/* Bài 2 */}
      <h1> Danh sách công việc</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        Thêm
      </button>
      <div style={{ marginTop: "20px" }}>
        {tasks.map((t, i) => (
          <CongViec key={i} name={t} />
        ))}
      </div>
      <hr />

      {/* Bài 3 */}
      <h1> Ứng dụng đổi màu nền</h1>
      <div>
        {["red", "green", "blue", "yellow"].map((c) => (
          <button key={c} onClick={() => setColor(c)} style={{ margin: "5px" }}>
            {c}
          </button>
        ))}
      </div>
      <Box color={color} />
      <hr />

      {/* Bài 4 */}
      <h1>Thẻ thông tin sinh viên</h1>
      {students.map((s, i) => (
        <StudentCard key={i} student={s} />
      ))}
      <hr />

      {/* Bài 5 */}
      <h1>Đồng hồ</h1>
      <ClockDisplay time={time} />
    </div>
  );
}

export default App;


