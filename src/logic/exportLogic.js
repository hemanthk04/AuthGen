import * as XLSX from "xlsx";

export const exportToCSV = (data) => {
  const csv = ["Username,Password"]
    .concat(data.map((item) => `${item.username},${item.password}`))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `credentials_${Date.now()}.csv`;
  a.click();
};

export const exportToXLSX = (data) => {
  const ws = XLSX.utils.json_to_sheet(
    data.map((item) => ({ Username: item.username, Password: item.password }))
  );
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Credentials");
  XLSX.writeFile(wb, `credentials_${Date.now()}.xlsx`);
};
