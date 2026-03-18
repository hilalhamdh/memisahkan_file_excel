// // "use client";

// // import React, { useState } from 'react';
// // import * as XLSX from 'xlsx';
// // import { saveAs } from 'file-saver';
// // import JSZip from 'jszip';

// // export default function ExcelSplitter() {
// //   const [file, setFile] = useState(null);
// //   const [headers, setHeaders] = useState([]);
// //   const [selectedColumn, setSelectedColumn] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [previewData, setPreviewData] = useState([]);

// //   const handleFileChange = (e) => {
// //     const file = e.target.files[0];
// //     if (!file) return;
// //     setFile(file);

// //     const reader = new FileReader();
// //     reader.onload = (event) => {
// //       const data = new Uint8Array(event.target.result);
// //       const workbook = XLSX.read(data, { type: 'array' });
// //       const sheetName = workbook.SheetNames[0];
// //       const worksheet = workbook.Sheets[sheetName];
// //       const jsonData = XLSX.utils.sheet_to_json(worksheet);

// //       if (jsonData.length > 0) {
// //         setHeaders(Object.keys(jsonData[0]));
// //         setPreviewData(jsonData);
// //       }
// //     };
// //     reader.readAsArrayBuffer(file);
// //   };

// //   const processFiles = async (asZip = false) => {
// //     if (!selectedColumn || previewData.length === 0) return alert("Pilih kolom filter!");
// //     setLoading(true);

// //     const groupedData = previewData.reduce((acc, row) => {
// //       const keyValue = row[selectedColumn] || "Tanpa_Kategori";
// //       if (!acc[keyValue]) acc[keyValue] = [];
// //       acc[keyValue].push(row);
// //       return acc;
// //     }, {});

// //     const zip = new JSZip();
// //     const keys = Object.keys(groupedData);

// //     for (const key of keys) {
// //       const newWorksheet = XLSX.utils.json_to_sheet(groupedData[key]);
// //       const newWorkbook = XLSX.utils.book_new();
// //       XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "Data");
      
// //       const excelBuffer = XLSX.write(newWorkbook, { bookType: 'xlsx', type: 'array' });
// //       const fileName = `${key.toString().replace(/[/\\?%*:|"<>]/g, '-')}.xlsx`;

// //       if (asZip) {
// //         // Tambahkan ke antrean ZIP
// //         zip.file(fileName, excelBuffer);
// //       } else {
// //         // Download langsung satu per satu
// //         const finalData = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats' });
// //         saveAs(finalData, fileName);
// //       }
// //     }

// //     if (asZip) {
// //       const content = await zip.generateAsync({ type: "blob" });
// //       saveAs(content, `Split_${selectedColumn}_${file.name.split('.')[0]}.zip`);
// //     }

// //     setLoading(false);
// //     alert("Proses selesai!");
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
// //       <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 border border-slate-100">
// //         <div className="mb-8">
// //           <h1 className="text-3xl font-black text-slate-800 tracking-tight">Excel Splitter Pro</h1>
// //           <p className="text-slate-500">Pisahkan data berdasarkan kategori kolom secara otomatis.</p>
// //         </div>

// //         <div className="space-y-6">
// //           {/* Step 1: Upload */}
// //           <div className="group">
// //             <label className="block text-sm font-bold text-slate-700 mb-2">1. Pilih File Excel</label>
// //             <input 
// //               type="file" accept=".xlsx, .xls" onChange={handleFileChange}
// //               className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 border-2 border-dashed border-slate-200 rounded-2xl p-4 transition-all hover:border-indigo-300"
// //             />
// //           </div>

// //           {/* Step 2: Filter */}
// //           {headers.length > 0 && (
// //             <div className="animate-in fade-in zoom-in duration-300">
// //               <label className="block text-sm font-bold text-slate-700 mb-2">2. Pilih Kolom Acuan (Filter)</label>
// //               <select 
// //                 value={selectedColumn}
// //                 onChange={(e) => setSelectedColumn(e.target.value)}
// //                 className="w-full bg-slate-50 border-2 border-slate-200 text-slate-700 py-3 px-4 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all appearance-none"
// //               >
// //                 <option value="">-- Klik untuk memilih kolom --</option>
// //                 {headers.map(h => <option key={h} value={h}>{h}</option>)}
// //               </select>
// //             </div>
// //           )}

// //           {/* Step 3: Action */}
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
// //             <button 
// //               onClick={() => processFiles(false)}
// //               disabled={loading || !selectedColumn}
// //               className="bg-white border-2 border-indigo-600 text-indigo-600 font-bold py-3.5 px-6 rounded-2xl hover:bg-indigo-50 transition-all active:scale-95 disabled:opacity-50"
// //             >
// //               Download Satu-satu
// //             </button>
// //             <button 
// //               onClick={() => processFiles(true)}
// //               disabled={loading || !selectedColumn}
// //               className="bg-indigo-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
// //             >
// //               {loading ? "Memproses..." : "Download sebagai .ZIP"}
// //             </button>
// //           </div>
// //         </div>

// //         <div className="mt-8 text-center">
// //           <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase tracking-wider">
// //             Private & Secure: Client-Side Only
// //           </span>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // "use client";

// // import React, { useState, useMemo } from 'react';
// // import * as XLSX from 'xlsx';
// // import { saveAs } from 'file-saver';
// // import JSZip from 'jszip';

// // export default function ExcelSplitter() {
// //   const [file, setFile] = useState(null);
// //   const [headers, setHeaders] = useState([]);
// //   const [selectedColumn, setSelectedColumn] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [previewData, setPreviewData] = useState([]);

// //   const handleFileChange = (e) => {
// //     const file = e.target.files[0];
// //     if (!file) return;
// //     setFile(file);

// //     const reader = new FileReader();
// //     reader.onload = (event) => {
// //       const data = new Uint8Array(event.target.result);
// //       const workbook = XLSX.read(data, { type: 'array' });
// //       const sheetName = workbook.SheetNames[0];
// //       const worksheet = workbook.Sheets[sheetName];
// //       const jsonData = XLSX.utils.sheet_to_json(worksheet);

// //       if (jsonData.length > 0) {
// //         setHeaders(Object.keys(jsonData[0]));
// //         setPreviewData(jsonData);
// //       }
// //     };
// //     reader.readAsArrayBuffer(file);
// //   };

// //   // Logika untuk menghitung statistik grup (Preview Ringkasan)
// //   const groupStats = useMemo(() => {
// //     if (!selectedColumn) return [];
// //     const counts = previewData.reduce((acc, row) => {
// //       const val = row[selectedColumn] || "Tanpa_Kategori";
// //       acc[val] = (acc[val] || 0) + 1;
// //       return acc;
// //     }, {});
// //     return Object.entries(counts).map(([name, count]) => ({ name, count }));
// //   }, [selectedColumn, previewData]);

// //   const processFiles = async (asZip = false) => {
// //     if (!selectedColumn || previewData.length === 0) return alert("Pilih kolom filter!");
// //     setLoading(true);

// //     const groupedData = previewData.reduce((acc, row) => {
// //       const keyValue = row[selectedColumn] || "Tanpa_Kategori";
// //       if (!acc[keyValue]) acc[keyValue] = [];
// //       acc[keyValue].push(row);
// //       return acc;
// //     }, {});

// //     const zip = new JSZip();
// //     const keys = Object.keys(groupedData);

// //     for (const key of keys) {
// //       const newWorksheet = XLSX.utils.json_to_sheet(groupedData[key]);
// //       const newWorkbook = XLSX.utils.book_new();
// //       XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "Data");
      
// //       const excelBuffer = XLSX.write(newWorkbook, { bookType: 'xlsx', type: 'array' });
// //       const fileName = `${key.toString().replace(/[/\\?%*:|"<>]/g, '-')}.xlsx`;

// //       if (asZip) {
// //         zip.file(fileName, excelBuffer);
// //       } else {
// //         const finalData = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats' });
// //         saveAs(finalData, fileName);
// //       }
// //     }

// //     if (asZip) {
// //       const content = await zip.generateAsync({ type: "blob" });
// //       saveAs(content, `Split_${selectedColumn}_${file.name.split('.')[0]}.zip`);
// //     }

// //     setLoading(false);
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-50 p-4 md:p-10 font-sans text-slate-900">
// //       <div className="max-w-6xl mx-auto space-y-8">
        
// //         {/* Header Section */}
// //         <div className="text-center md:text-left">
// //           <h1 className="text-4xl font-black text-indigo-900">Excel Splitter Master</h1>
// //           <p className="text-slate-500 mt-2 text-lg">Unggah, filter, dan pecah file Excel Anda secara instan di browser.</p>
// //         </div>

// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
// //           {/* Form Controls (Kiri) */}
// //           <div className="lg:col-span-1 space-y-6">
// //             <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
// //               <label className="block text-sm font-bold text-slate-700 mb-4">1. Unggah Dokumen</label>
// //               <input 
// //                 type="file" accept=".xlsx, .xls" onChange={handleFileChange}
// //                 className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 border border-slate-200 rounded-2xl p-2 cursor-pointer transition-all"
// //               />

// //               {headers.length > 0 && (
// //                 <div className="mt-6 animate-in fade-in duration-500">
// //                   <label className="block text-sm font-bold text-slate-700 mb-2">2. Pilih Kolom Kategori</label>
// //                   <select 
// //                     value={selectedColumn}
// //                     onChange={(e) => setSelectedColumn(e.target.value)}
// //                     className="w-full bg-slate-50 border border-slate-300 py-3 px-4 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
// //                   >
// //                     <option value="">-- Pilih Kolom --</option>
// //                     {headers.map(h => <option key={h} value={h}>{h}</option>)}
// //                   </select>
// //                 </div>
// //               )}

// //               {selectedColumn && (
// //                 <div className="mt-8 space-y-3">
// //                   <button 
// //                     onClick={() => processFiles(true)}
// //                     disabled={loading}
// //                     className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2"
// //                   >
// //                     {loading ? "Memproses..." : "Download Semua (.ZIP)"}
// //                   </button>
// //                   <button 
// //                     onClick={() => processFiles(false)}
// //                     disabled={loading}
// //                     className="w-full bg-white border-2 border-slate-200 text-slate-600 font-bold py-3 rounded-2xl hover:bg-slate-50 transition-all"
// //                   >
// //                     Download Satu Per Satu
// //                   </button>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {/* Preview Section (Kanan) */}
// //           <div className="lg:col-span-2 space-y-6">
// //             {!file ? (
// //               <div className="h-full min-h-[300px] border-4 border-dashed border-slate-200 rounded-3xl flex items-center justify-center text-slate-400 font-medium italic">
// //                 Belum ada data untuk ditampilkan. Silakan pilih file.
// //               </div>
// //             ) : (
// //               <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden animate-in slide-in-from-right-4 duration-500">
// //                 <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
// //                   <h3 className="font-bold text-slate-800 italic">Preview Data: {file.name}</h3>
// //                   <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
// //                     {previewData.length} Baris ditemukan
// //                   </span>
// //                 </div>

// //                 {/* Tabel Ringkasan Grup jika kolom sudah dipilih */}
// //                 {selectedColumn ? (
// //                   <div className="p-6 overflow-x-auto">
// //                     <p className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Ringkasan File yang akan dibuat:</p>
// //                     <table className="w-full text-left border-collapse">
// //                       <thead>
// //                         <tr className="border-b-2 border-slate-100 text-slate-400 text-sm">
// //                           <th className="py-3 px-2 font-bold">Nilai (Kategori {selectedColumn})</th>
// //                           <th className="py-3 px-2 font-bold text-center">Jumlah Baris</th>
// //                           <th className="py-3 px-2 font-bold text-right">Aksi</th>
// //                         </tr>
// //                       </thead>
// //                       <tbody>
// //                         {groupStats.map((stat, idx) => (
// //                           <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
// //                             <td className="py-4 px-2 font-medium text-slate-700">{stat.name}</td>
// //                             <td className="py-4 px-2 text-center">
// //                               <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">{stat.count}</span>
// //                             </td>
// //                             <td className="py-4 px-2 text-right">
// //                               <span className="text-indigo-400 text-xs italic">Akan menjadi file sendiri</span>
// //                             </td>
// //                           </tr>
// //                         ))}
// //                       </tbody>
// //                     </table>
// //                   </div>
// //                 ) : (
// //                   <div className="p-20 text-center text-slate-400">
// //                     <p>Silakan pilih <strong>Kolom Acuan</strong> untuk melihat ringkasan pembagian file.</p>
// //                   </div>
// //                 )}
// //               </div>
// //             )}
// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// "use client";

// import React, { useState, useMemo } from 'react';
// import * as XLSX from 'xlsx';
// import { saveAs } from 'file-saver';
// import JSZip from 'jszip';

// export default function ExcelSplitter() {
//   const [file, setFile] = useState(null);
//   const [headers, setHeaders] = useState([]);
//   const [filter1, setFilter1] = useState("");
//   const [filter2, setFilter2] = useState(""); // Filter kedua
//   const [fileNamePattern, setFileNamePattern] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [previewData, setPreviewData] = useState([]);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setFile(file);
//     setFileNamePattern(file.name.split('.')[0]);

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       const data = new Uint8Array(event.target.result);
//       const workbook = XLSX.read(data, { type: 'array' });
//       const sheetName = workbook.SheetNames[0];
//       const worksheet = workbook.Sheets[sheetName];
//       const jsonData = XLSX.utils.sheet_to_json(worksheet);

//       if (jsonData.length > 0) {
//         setHeaders(Object.keys(jsonData[0]));
//         setPreviewData(jsonData);
//       }
//     };
//     reader.readAsArrayBuffer(file);
//   };

//   // Menghitung statistik berdasarkan kombinasi dua filter
//   const groupStats = useMemo(() => {
//     if (!filter1) return [];
    
//     const counts = previewData.reduce((acc, row) => {
//       const val1 = row[filter1] || "Tanpa_Kategori";
//       // Jika filter2 diisi, gabungkan nilainya. Jika tidak, gunakan val1 saja.
//       const val2 = filter2 ? (row[filter2] || "Lainnya") : "";
//       const combinedKey = filter2 ? `${val1} - ${val2}` : val1;
      
//       acc[combinedKey] = (acc[combinedKey] || 0) + 1;
//       return acc;
//     }, {});
    
//     return Object.entries(counts).map(([name, count]) => ({ name, count }));
//   }, [filter1, filter2, previewData]);

//   const processFiles = async (asZip = false) => {
//     if (!filter1) return alert("Pilih minimal satu kolom filter!");
//     setLoading(true);

//     const groupedData = previewData.reduce((acc, row) => {
//       const val1 = row[filter1] || "Tanpa_Kategori";
//       const val2 = filter2 ? (row[filter2] || "Lainnya") : "";
//       const combinedKey = filter2 ? `${val1} - ${val2}` : val1;
      
//       if (!acc[combinedKey]) acc[combinedKey] = [];
//       acc[combinedKey].push(row);
//       return acc;
//     }, {});

//     const zip = new JSZip();
//     const keys = Object.keys(groupedData);

//     for (const key of keys) {
//       const newWorksheet = XLSX.utils.json_to_sheet(groupedData[key]);
//       const newWorkbook = XLSX.utils.book_new();
//       XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "Data");
      
//       const excelBuffer = XLSX.write(newWorkbook, { bookType: 'xlsx', type: 'array' });
//       const sanitizedName = key.toString().replace(/[/\\?%*:|"<>]/g, '-');
//       const finalFileName = `${fileNamePattern} - ${sanitizedName}.xlsx`;

//       if (asZip) {
//         zip.file(finalFileName, excelBuffer);
//       } else {
//         const finalData = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats' });
//         saveAs(finalData, finalFileName);
//       }
//     }

//     if (asZip) {
//       const content = await zip.generateAsync({ type: "blob" });
//       saveAs(content, `${fileNamePattern}_Split.zip`);
//     }

//     setLoading(false);
//     alert("Selesai!");
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-900 font-sans">
//       <div className="max-w-6xl mx-auto space-y-8">
        
//         <header className="space-y-2">
//           <h1 className="text-4xl font-black text-indigo-900">Excel Dual Splitter</h1>
//           <p className="text-slate-500">Pisahkan file berdasarkan kombinasi satu atau dua kriteria kolom.</p>
//         </header>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
//           {/* Sisi Kiri: Controls */}
//           <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
//             <div>
//               <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">1. Unggah File</label>
//               <input 
//                 type="file" accept=".xlsx, .xls" onChange={handleFileChange}
//                 className="w-full text-sm border border-slate-200 rounded-xl p-2 file:bg-indigo-50 file:border-0 file:rounded-lg file:text-indigo-700 file:font-bold"
//               />
//             </div>

//             {headers.length > 0 && (
//               <div className="space-y-4 animate-in fade-in">
//                 <div>
//                   <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">2. Filter Utama (Wajib)</label>
//                   <select 
//                     value={filter1} onChange={(e) => setFilter1(e.target.value)}
//                     className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
//                   >
//                     <option value="">-- Pilih Kolom Utama --</option>
//                     {headers.map(h => <option key={h} value={h}>{h}</option>)}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">3. Filter Kedua (Opsional)</label>
//                   <select 
//                     value={filter2} onChange={(e) => setFilter2(e.target.value)}
//                     className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
//                   >
//                     <option value="">-- Tanpa Filter Kedua --</option>
//                     {headers.filter(h => h !== filter1).map(h => (
//                       <option key={h} value={h}>{h}</option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">4. Nama File Preview</label>
//                   <input 
//                     type="text" value={fileNamePattern} onChange={(e) => setFileNamePattern(e.target.value)}
//                     className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
//                   />
//                 </div>
//               </div>
//             )}

//             {filter1 && (
//               <div className="pt-4 space-y-2">
//                 <button 
//                   onClick={() => processFiles(true)} disabled={loading}
//                   className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
//                 >
//                   {loading ? "Memproses..." : "Download ZIP"}
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Sisi Kanan: Preview */}
//           <div className="lg:col-span-2 space-y-4">
//             {!file ? (
//               <div className="h-full min-h-[400px] border-4 border-dashed border-slate-200 rounded-[2.5rem] flex items-center justify-center text-slate-400 italic">
//                 Menunggu file diunggah...
//               </div>
//             ) : (
//               <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
//                 <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
//                   <h3 className="font-bold text-slate-800 tracking-tight">Preview Rencana Pemisahan</h3>
//                   <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-black">{previewData.length} Baris Data</span>
//                 </div>
                
//                 <div className="p-6">
//                   {!filter1 ? (
//                     <div className="py-12 text-center text-slate-400">Pilih kolom filter untuk melihat simulasi pembagian file.</div>
//                   ) : (
//                     <div className="overflow-x-auto rounded-2xl border border-slate-100">
//                       <table className="w-full text-left">
//                         <thead className="bg-slate-50">
//                           <tr>
//                             <th className="p-4 text-[10px] font-black uppercase text-slate-400">Rencana Nama File</th>
//                             <th className="p-4 text-[10px] font-black uppercase text-slate-400 text-center">Jumlah Baris</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {groupStats.map((stat, i) => (
//                             <tr key={i} className="border-t border-slate-50 hover:bg-indigo-50/20 transition-colors">
//                               <td className="p-4 text-sm font-semibold text-slate-700">
//                                 {fileNamePattern} - {stat.name}.xlsx
//                               </td>
//                               <td className="p-4 text-center">
//                                 <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg text-xs font-bold">{stat.count}</span>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


// "use client";

// import React, { useState, useMemo } from 'react';
// import * as XLSX from 'xlsx';
// import { saveAs } from 'file-saver';
// import JSZip from 'jszip';

// export default function ExcelSplitter() {
//   const [file, setFile] = useState(null);
//   const [headers, setHeaders] = useState([]);
//   const [filter1, setFilter1] = useState("");
//   const [filter2, setFilter2] = useState("");
//   const [fileNamePattern, setFileNamePattern] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [previewData, setPreviewData] = useState([]);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setFile(file);
//     setFileNamePattern(file.name.split('.')[0]);

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       const data = new Uint8Array(event.target.result);
//       const workbook = XLSX.read(data, { type: 'array' });
//       const sheetName = workbook.SheetNames[0];
//       const worksheet = workbook.Sheets[sheetName];
//       const jsonData = XLSX.utils.sheet_to_json(worksheet);

//       if (jsonData.length > 0) {
//         setHeaders(Object.keys(jsonData[0]));
//         setPreviewData(jsonData);
//       }
//     };
//     reader.readAsArrayBuffer(file);
//   };

//   const groupedData = useMemo(() => {
//     if (!filter1 || previewData.length === 0) return {};
//     return previewData.reduce((acc, row) => {
//       const val1 = row[filter1] || "Tanpa_Kategori";
//       const val2 = filter2 ? (row[filter2] || "Lainnya") : "";
//       const combinedKey = filter2 ? `${val1} - ${val2}` : val1;
      
//       if (!acc[combinedKey]) acc[combinedKey] = [];
//       acc[combinedKey].push(row);
//       return acc;
//     }, {});
//   }, [filter1, filter2, previewData]);

//   const groupStats = useMemo(() => {
//     return Object.entries(groupedData).map(([name, rows]) => ({
//       name,
//       count: rows.length,
//       data: rows
//     }));
//   }, [groupedData]);

//   const downloadSingleFile = (name, data) => {
//     const newWorksheet = XLSX.utils.json_to_sheet(data);
//     const newWorkbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "Data");
//     const excelBuffer = XLSX.write(newWorkbook, { bookType: 'xlsx', type: 'array' });
//     const sanitizedName = name.toString().replace(/[/\\?%*:|"<>]/g, '-');
//     const finalFileName = `${fileNamePattern} - ${sanitizedName}.xlsx`;
//     const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats' });
//     saveAs(blob, finalFileName);
//   };

//   const processAll = async (asZip = false) => {
//     if (!filter1) return alert("Pilih minimal satu kolom filter!");
//     setLoading(true);

//     const zip = new JSZip();
    
//     for (const group of groupStats) {
//       const newWorksheet = XLSX.utils.json_to_sheet(group.data);
//       const newWorkbook = XLSX.utils.book_new();
//       XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "Data");
//       const excelBuffer = XLSX.write(newWorkbook, { bookType: 'xlsx', type: 'array' });
//       const sanitizedName = group.name.toString().replace(/[/\\?%*:|"<>]/g, '-');
//       const finalFileName = `${fileNamePattern} - ${sanitizedName}.xlsx`;

//       if (asZip) {
//         zip.file(finalFileName, excelBuffer);
//       } else {
//         const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats' });
//         saveAs(blob, finalFileName);
//       }
//     }

//     if (asZip) {
//       const content = await zip.generateAsync({ type: "blob" });
//       saveAs(content, `${fileNamePattern}_Split.zip`);
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-12 text-slate-900 font-sans">
//       <div className="max-w-7xl mx-auto space-y-10">
        
//         {/* Simple & Clean Header */}
//         <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8">
//           <div>
//             <div className="flex items-center gap-3 mb-2">
//               <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
//               </div>
//               <h1 className="text-3xl font-black text-slate-900 tracking-tight">ExcelSplit <span className="text-indigo-600">Pro</span></h1>
//             </div>
//             <p className="text-slate-500 font-medium">Platform cerdas pemisah dokumen Excel secara otomatis.</p>
//           </div>
//           <div className="flex gap-3">
//              <span className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
//                 100% Client-Side
//              </span>
//           </div>
//         </header>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
//           {/* LEFT PANEL: CONFIGURATION */}
//           <div className="lg:col-span-4 space-y-6">
//             <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8">
              
//               <section className="space-y-4">
//                 <h2 className="flex items-center gap-2 text-sm font-black text-slate-800 uppercase tracking-widest">
//                   <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">1</span>
//                   Input Sumber
//                 </h2>
//                 <div className="relative group">
//                   <input 
//                     type="file" accept=".xlsx, .xls" onChange={handleFileChange}
//                     className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
//                   />
//                   <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center group-hover:border-indigo-400 group-hover:bg-indigo-50/30 transition-all">
//                     <p className="text-sm font-bold text-slate-600">{file ? file.name : "Klik atau seret file ke sini"}</p>
//                     <p className="text-xs text-slate-400 mt-1">Hanya mendukung .xlsx atau .xls</p>
//                   </div>
//                 </div>
//               </section>

//               {headers.length > 0 && (
//                 <section className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
//                   <h2 className="flex items-center gap-2 text-sm font-black text-slate-800 uppercase tracking-widest">
//                     <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">2</span>
//                     Aturan Pemisahan
//                   </h2>
                  
//                   <div className="space-y-4">
//                     <div className="space-y-2">
//                       <label className="text-xs font-bold text-slate-500 ml-1">Kolom Utama</label>
//                       <select 
//                         value={filter1} onChange={(e) => setFilter1(e.target.value)}
//                         className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-medium"
//                       >
//                         <option value="">-- Pilih Kolom Utama --</option>
//                         {headers.map(h => <option key={h} value={h}>{h}</option>)}
//                       </select>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-xs font-bold text-slate-500 ml-1">Kolom Tambahan (Opsional)</label>
//                       <select 
//                         value={filter2} onChange={(e) => setFilter2(e.target.value)}
//                         className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-medium"
//                       >
//                         <option value="">-- Tidak Ada --</option>
//                         {headers.filter(h => h !== filter1).map(h => <option key={h} value={h}>{h}</option>)}
//                       </select>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-xs font-bold text-slate-500 ml-1">Nama File Hasil</label>
//                       <input 
//                         type="text" value={fileNamePattern} onChange={(e) => setFileNamePattern(e.target.value)}
//                         className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-medium"
//                       />
//                     </div>
//                   </div>

//                   <div className="pt-4">
//                     <button 
//                       onClick={() => processAll(true)} disabled={loading || !filter1}
//                       className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all active:scale-95 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-3"
//                     >
//                       {loading ? (
//                         <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Memproses...</span>
//                       ) : (
//                         <>Unduh Semua (ZIP)</>
//                       )}
//                     </button>
//                     <p className="text-[10px] text-center text-slate-400 mt-4 italic font-medium">Semua proses terjadi di browser Anda. Data tidak dikirim ke server.</p>
//                   </div>
//                 </section>
//               )}
//             </div>
//           </div>

//           {/* RIGHT PANEL: PREVIEW & LIST */}
//           <div className="lg:col-span-8 space-y-6">
//             {!file ? (
//               <div className="h-full min-h-[500px] border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-400 bg-white/50">
//                 <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
//                   <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
//                 </div>
//                 <p className="font-bold text-lg">Menunggu Dokumen</p>
//                 <p className="text-sm">Unggah file Excel untuk mulai memproses data.</p>
//               </div>
//             ) : (
//               <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/40 animate-in fade-in duration-700">
//                 <div className="p-8 bg-slate-50/50 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
//                   <div>
//                     <h3 className="text-xl font-black text-slate-800 tracking-tight">Rencana Output File</h3>
//                     <p className="text-sm text-slate-500 font-medium">Berdasarkan filter yang Anda pilih</p>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="text-right mr-3">
//                       <p className="text-[10px] font-black text-slate-400 uppercase">Total Baris</p>
//                       <p className="text-lg font-black text-indigo-600 leading-none">{previewData.length}</p>
//                     </div>
//                     <div className="w-px h-8 bg-slate-200"></div>
//                     <div className="text-right ml-3">
//                       <p className="text-[10px] font-black text-slate-400 uppercase">Hasil File</p>
//                       <p className="text-lg font-black text-slate-800 leading-none">{groupStats.length}</p>
//                     </div>
//                   </div>
//                 </div>
                
//                 <div className="p-2">
//                   {!filter1 ? (
//                     <div className="py-32 text-center">
//                       <div className="inline-block p-4 rounded-2xl bg-amber-50 text-amber-600 text-sm font-bold border border-amber-100">
//                         ⚠ Silakan tentukan Kolom Utama di panel kiri.
//                       </div>
//                     </div>
//                   ) : (
//                     <div className="overflow-x-auto">
//                       <table className="w-full text-left">
//                         <thead>
//                           <tr className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
//                             <th className="px-8 py-5">Nama File Potensial</th>
//                             <th className="px-8 py-5 text-center">Volume Data</th>
//                             <th className="px-8 py-5 text-right">Aksi</th>
//                           </tr>
//                         </thead>
//                         <tbody className="divide-y divide-slate-50">
//                           {groupStats.map((stat, i) => (
//                             <tr key={i} className="group hover:bg-indigo-50/40 transition-all">
//                               <td className="px-8 py-5">
//                                 <div className="flex items-center gap-3">
//                                   <div className="w-9 h-9 rounded-lg bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-100 transition-colors">
//                                     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A1 1 0 0111.293 2.707l5 5a1 1 0 01.293.707V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
//                                   </div>
//                                   <div>
//                                     <p className="text-sm font-bold text-slate-700 break-all">
//                                       {fileNamePattern} - {stat.name}.xlsx
//                                     </p>
//                                   </div>
//                                 </div>
//                               </td>
//                               <td className="px-8 py-5 text-center">
//                                 <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-black bg-indigo-50 text-indigo-600 border border-indigo-100">
//                                   {stat.count} Baris
//                                 </span>
//                               </td>
//                               <td className="px-8 py-5 text-right">
//                                 <button 
//                                   onClick={() => downloadSingleFile(stat.name, stat.data)}
//                                   className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-white border border-slate-200 hover:border-indigo-500 hover:text-indigo-600 shadow-sm transition-all active:scale-95"
//                                 >
//                                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
//                                   Unduh
//                                 </button>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import React, { useState, useMemo } from 'react';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';

export default function ExcelSplitter() {
  const [file, setFile] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [filter1, setFilter1] = useState("");
  const [filter2, setFilter2] = useState("");
  const [fileNamePattern, setFileNamePattern] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewData, setPreviewData] = useState([]);

  // Mengatur file dan membaca header serta data mentah
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFile(file);
    setFileNamePattern(file.name.split('.')[0]);

    const reader = new FileReader();
    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      
      // defval: "" memastikan kolom kosong tetap terbaca 
      // dan baris duplikat tidak diabaikan
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

      if (jsonData.length > 0) {
        setHeaders(Object.keys(jsonData[0]));
        setPreviewData(jsonData); 
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Mengelompokkan data berdasarkan kolom yang dipilih
  const groupedData = useMemo(() => {
    if (!filter1 || previewData.length === 0) return {};
    
    // Logic: Baris duplikat tetap masuk ke dalam array group
    return previewData.reduce((acc, row) => {
      const val1 = row[filter1] !== undefined && row[filter1] !== "" ? row[filter1] : "Tanpa_Kategori";
      const val2 = filter2 ? (row[filter2] !== undefined && row[filter2] !== "" ? row[filter2] : "Lainnya") : "";
      const combinedKey = filter2 ? `${val1} - ${val2}` : val1;
      
      if (!acc[combinedKey]) acc[combinedKey] = [];
      acc[combinedKey].push(row); 
      return acc;
    }, {});
  }, [filter1, filter2, previewData]);

  // Statistik untuk tampilan list di sebelah kanan
  const groupStats = useMemo(() => {
    return Object.entries(groupedData).map(([name, rows]) => ({
      name,
      count: rows.length,
      data: rows
    }));
  }, [groupedData]);

  const downloadSingleFile = (name, data) => {
    const newWorksheet = XLSX.utils.json_to_sheet(data);
    const newWorkbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "Data");
    const excelBuffer = XLSX.write(newWorkbook, { bookType: 'xlsx', type: 'array' });
    const sanitizedName = name.toString().replace(/[/\\?%*:|"<>]/g, '-');
    const finalFileName = `${fileNamePattern} - ${sanitizedName}.xlsx`;
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats' });
    saveAs(blob, finalFileName);
  };

  const processAll = async (asZip = false) => {
    if (!filter1) return alert("Pilih minimal satu kolom filter!");
    setLoading(true);

    const zip = new JSZip();
    
    for (const group of groupStats) {
      const newWorksheet = XLSX.utils.json_to_sheet(group.data);
      const newWorkbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "Data");
      const excelBuffer = XLSX.write(newWorkbook, { bookType: 'xlsx', type: 'array' });
      const sanitizedName = group.name.toString().replace(/[/\\?%*:|"<>]/g, '-');
      const finalFileName = `${fileNamePattern} - ${sanitizedName}.xlsx`;

      if (asZip) {
        zip.file(finalFileName, excelBuffer);
      } else {
        const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats' });
        saveAs(blob, finalFileName);
      }
    }

    if (asZip) {
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `${fileNamePattern}_Split.zip`);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-12 text-slate-900 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">ExcelSplit <span className="text-indigo-600">Pro</span></h1>
            </div>
            <p className="text-slate-500 font-medium">Data duplikat tetap dipertahankan sesuai dokumen asli.</p>
          </div>
          <div className="flex gap-3">
             <span className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
                Safety Mode: ON
             </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT PANEL: CONFIGURATION */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8">
              
              <section className="space-y-4">
                <h2 className="flex items-center gap-2 text-sm font-black text-slate-800 uppercase tracking-widest">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">1</span>
                  Input Sumber
                </h2>
                <div className="relative group">
                  <input 
                    type="file" accept=".xlsx, .xls" onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center group-hover:border-indigo-400 group-hover:bg-indigo-50/30 transition-all">
                    <p className="text-sm font-bold text-slate-600">{file ? file.name : "Klik atau seret file ke sini"}</p>
                    <p className="text-xs text-slate-400 mt-1">Hanya mendukung .xlsx atau .xls</p>
                  </div>
                </div>
              </section>

              {headers.length > 0 && (
                <section className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                  <h2 className="flex items-center gap-2 text-sm font-black text-slate-800 uppercase tracking-widest">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">2</span>
                    Aturan Pemisahan
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 ml-1">Kolom Utama (Grup)</label>
                      <select 
                        value={filter1} onChange={(e) => setFilter1(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-medium"
                      >
                        <option value="">-- Pilih Kolom Utama --</option>
                        {headers.map(h => <option key={h} value={h}>{h}</option>)}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 ml-1">Kolom Tambahan (Sub-Grup)</label>
                      <select 
                        value={filter2} onChange={(e) => setFilter2(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all font-medium"
                      >
                        <option value="">-- Tidak Ada --</option>
                        {headers.filter(h => h !== filter1).map(h => <option key={h} value={h}>{h}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={() => processAll(true)} disabled={loading || !filter1}
                      className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all active:scale-95 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-3"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Memproses...</span>
                      ) : (
                        <>Unduh Semua (ZIP)</>
                      )}
                    </button>
                    <p className="text-[10px] text-center text-slate-400 mt-4 italic font-medium">File diproses lokal di browser. Aman dari kebocoran data.</p>
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* RIGHT PANEL: PREVIEW & LIST */}
          <div className="lg:col-span-8 space-y-6">
            {!file ? (
              <div className="h-full min-h-[500px] border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-400 bg-white/50">
                <p className="font-bold text-lg">Belum Ada Dokumen</p>
                <p className="text-sm">Data akan tampil di sini setelah file diunggah.</p>
              </div>
            ) : (
              <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/40 animate-in fade-in duration-700">
                <div className="p-8 bg-slate-50/50 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black text-slate-800 tracking-tight">Daftar Hasil Split</h3>
                    <p className="text-sm text-slate-500 font-medium">Klik unduh pada tiap file jika diperlukan.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right mr-3">
                      <p className="text-[10px] font-black text-slate-400 uppercase">Total Baris</p>
                      <p className="text-lg font-black text-indigo-600 leading-none">{previewData.length}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-2">
                  {!filter1 ? (
                    <div className="py-32 text-center text-slate-400 text-sm font-bold italic">
                      ⚠ Pilih kolom pemisah untuk melihat ringkasan file.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                            <th className="px-8 py-5">Nama File</th>
                            <th className="px-8 py-5 text-center">Volume (Baris)</th>
                            <th className="px-8 py-5 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {groupStats.map((stat, i) => (
                            <tr key={i} className="group hover:bg-indigo-50/40 transition-all">
                              <td className="px-8 py-5">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 012-2h4.586A1 1 0 0111.293 2.707l5 5a1 1 0 01.293.707V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" /></svg>
                                  </div>
                                  <p className="text-sm font-bold text-slate-700">{fileNamePattern} - {stat.name}.xlsx</p>
                                </div>
                              </td>
                              <td className="px-8 py-5 text-center">
                                <span className="inline-flex px-3 py-1 rounded-full text-[11px] font-black bg-indigo-50 text-indigo-600">
                                  {stat.count} 
                                </span>
                              </td>
                              <td className="px-8 py-5 text-right">
                                <button 
                                  onClick={() => downloadSingleFile(stat.name, stat.data)}
                                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-white border border-slate-200 hover:border-indigo-500 transition-all"
                                >
                                  Unduh
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}