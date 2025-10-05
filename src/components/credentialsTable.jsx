import React from "react";
import { Download } from "lucide-react";

const CredentialsTable = ({ data, onDownloadCSV, onDownloadXLSX }) => (
  <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8">
    {/* Header Section */}
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 gap-3">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center sm:text-left">
        Generated Credentials ({data.length})
      </h2>

      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <button
          onClick={onDownloadCSV}
          className="bg-green-600 hover:bg-green-700 text-xs sm:text-sm text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <Download size={16} className="sm:hidden" />
          <Download size={18} className="hidden sm:inline" />
          <span>CSV</span>
        </button>

        <button
          onClick={onDownloadXLSX}
          className="bg-blue-600 hover:bg-blue-700 text-xs sm:text-sm text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <Download size={16} className="sm:hidden" />
          <Download size={18} className="hidden sm:inline" />
          <span>XLSX</span>
        </button>
      </div>
    </div>

    {/* Table Section */}
    <div className="overflow-x-auto border border-gray-200 rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 sticky top-0">
          <tr>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              #
            </th>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Username
            </th>
            <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Password
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="px-4 sm:px-6 py-3 text-gray-500">{item.id}</td>
              <td className="px-4 sm:px-6 py-3 font-medium text-gray-900 break-all">
                {item.username}
              </td>
              <td className="px-4 sm:px-6 py-3 font-mono text-gray-900 break-all">
                {item.password}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default CredentialsTable;
