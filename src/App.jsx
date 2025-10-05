import UserPassGenerator from "./components/credentialGenerator";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <h1 className="text-3xl sm:text-4xl font-bold font-phudu text-center mb-8 sm:mb-6 text-gray-800">
          Dummy Credential Generator
        </h1>
        <UserPassGenerator />
        <footer className="text-center mt-8 ">
          <p className="text-sm">
            Hey there! This is developed by{" "}
            <a
              href="https://github.com/hemanthk04"
              target="_blank"
              rel="noreferrer"
              className="hover:underline font-medium"
            >
              Hemanth Kapalavai
            </a>
          </p>{" "}
        </footer>
      </div>
    </div>
  );
}

export default App;
