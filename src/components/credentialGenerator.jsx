import React, { useState } from "react";
import { Plus } from "lucide-react";
import { validateRules, generateCredentials } from "../logic/rulesLogic";
import { exportToCSV, exportToXLSX } from "../logic/exportLogic";

import ErrorAlert from "./errorAlert";
import CountInput from "./countInput";
import UsernameRulesForm from "./usernameRuleForm";
import PasswordRulesForm from "./passwordRuleForm";
import CredentialsTable from "./credentialsTable";

export default function UserPassGenerator() {
  const [count, setCount] = useState(10);
  const [usernameRules, setUsernameRules] = useState({
    minLength: 6,
    maxLength: 12,
    includeNumbers: true,
    includeSpecialChars: false,
    prefix: "",
    suffix: "",
  });
  const [passwordRules, setPasswordRules] = useState({
    minLength: 8,
    maxLength: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSpecialChars: true,
    excludeAmbiguous: false,
  });
  const [generatedData, setGeneratedData] = useState([]);
  const [error, setError] = useState("");

  const handleGenerate = () => {
    const validationError = validateRules(count, usernameRules, passwordRules);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    const data = generateCredentials(count, usernameRules, passwordRules);
    setGeneratedData(data);
  };

  return (
    <div className="min-h-screen  p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <p className="text-gray-800  font-bold text-center mt-4 mb-8">
            Let's Start Generating random usernames and passwords
          </p>

          {error && <ErrorAlert message={error} />}

          <CountInput count={count} setCount={setCount} />

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <UsernameRulesForm
              rules={usernameRules}
              setRules={setUsernameRules}
            />
            <PasswordRulesForm
              rules={passwordRules}
              setRules={setPasswordRules}
            />
          </div>

          <button
            onClick={handleGenerate}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-sm text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Generate Credentials
          </button>
        </div>

        {generatedData.length > 0 && (
          <CredentialsTable
            data={generatedData}
            onDownloadCSV={() => exportToCSV(generatedData)}
            onDownloadXLSX={() => exportToXLSX(generatedData)}
          />
        )}
      </div>
    </div>
  );
}
