import React from "react";

const PasswordRulesForm = ({ rules, setRules }) => (
  <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Password Rules</h2>

    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Min Length
          </label>
          <input
            type="number"
            value={rules.minLength}
            onChange={(e) =>
              setRules({ ...rules, minLength: parseInt(e.target.value) || 1 })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            min="1"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Max Length
          </label>
          <input
            type="number"
            value={rules.maxLength}
            onChange={(e) =>
              setRules({ ...rules, maxLength: parseInt(e.target.value) || 1 })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            min="1"
          />
        </div>
      </div>

      <div className="space-y-2">
        {[
          { key: "includeUppercase", label: "Include Uppercase (A-Z)" },
          { key: "includeLowercase", label: "Include Lowercase (a-z)" },
          { key: "includeNumbers", label: "Include Numbers (0-9)" },
          { key: "includeSpecialChars", label: "Include Special Characters" },
          {
            key: "excludeAmbiguous",
            label: "Exclude Ambiguous (0, O, l, 1, I)",
          },
        ].map(({ key, label }) => (
          <label key={key} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rules[key]}
              onChange={(e) => setRules({ ...rules, [key]: e.target.checked })}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span className="text-sm text-gray-700">{label}</span>
          </label>
        ))}
      </div>
    </div>
  </div>
);

export default PasswordRulesForm;
