import "../App.css";

function ThemeChange({ darkMode, setDarkMode }) {
  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="border rounded-full overflow-hidden inline-flex shadow-lg">
        <button
          onClick={() => setDarkMode(false)}
          className={`px-4 py-2 font-bold cursor-pointer transition duration-300   ${
            !darkMode ? "bg-yellow-400" : "bg-black text-white"
          }`}
        >
          <i className="bi bi-sun-fill text-lg "></i>
        </button>

        <button
          onClick={() => setDarkMode(true)}
          className={`px-4 py-2 font-bold cursor-pointer transition duration-300 ${
            darkMode ? "bg-gray-700 text-white" : "bg-white text-black"
          }`}
        >
          <i className="bi bi-moon-fill text-lg"></i>
        </button>
      </div>
    </div>
  );
}

export default ThemeChange;
