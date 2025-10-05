import React from "react";

const UsernameRulesForm = ({ rules, setRules }) => (
  <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
    <h2 className="text-xl font-semibold text-gray-800 mb-4">Username Rules</h2>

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

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Prefix (optional)
        </label>
        <input
          type="text"
          value={rules.prefix}
          onChange={(e) => setRules({ ...rules, prefix: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          placeholder="e.g., test_"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Suffix (optional)
        </label>
        <input
          type="text"
          value={rules.suffix}
          onChange={(e) => setRules({ ...rules, suffix: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          placeholder="e.g., _2024"
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rules.includeNumbers}
            onChange={(e) =>
              setRules({ ...rules, includeNumbers: e.target.checked })
            }
            className="w-4 h-4 text-indigo-600 rounded"
          />
          <span className="text-sm text-gray-700">Include Numbers</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rules.includeSpecialChars}
            onChange={(e) =>
              setRules({ ...rules, includeSpecialChars: e.target.checked })
            }
            className="w-4 h-4 text-indigo-600 rounded"
          />
          <span className="text-sm text-gray-700">
            Include Special Characters (_-.)
          </span>
        </label>
      </div>
    </div>
  </div>
);

export default UsernameRulesForm;
