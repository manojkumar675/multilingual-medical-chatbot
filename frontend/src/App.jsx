import ChatBox from "./components/ChatBox";
import HospitalFinder from "./components/HospitalFinder";

function App() {
  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        🏥 Multilingual Medical Assistant
      </h1>

      {/* -------- MEDICAL CHAT -------- */}
      <section
        style={{
          marginBottom: "40px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px"
        }}
      >
        <ChatBox />
      </section>

      {/* -------- HOSPITAL FINDER -------- */}
      <section
        style={{
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px"
        }}
      >
        <HospitalFinder />
      </section>
    </div>
  );
}

export default App;
