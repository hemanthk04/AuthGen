import React from "react";
import { AlertCircle } from "lucide-react";

const ErrorAlert = ({ message }) => (
  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
    <AlertCircle className="text-red-500 mt-0.5" size={20} />
    <p className="text-red-700">{message}</p>
  </div>
);

export default ErrorAlert;
