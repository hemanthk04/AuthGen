import React from "react";

const CountInput = ({ count, setCount }) => (
  <div className="mb-6">
    <label className="block text-sm font-medium text-gray-700 mb-2">
      Number of Credentials
    </label>
    <input
      type="number"
      value={count}
      onChange={(e) => setCount(parseInt(e.target.value) || 0)}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
      min="1"
      max="10000"
    />
  </div>
);

export default CountInput;
