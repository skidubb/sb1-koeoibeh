'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, Download, Upload, Save } from 'lucide-react';

interface Cell {
  value: string;
}

interface Row {
  id: string;
  cells: Cell[];
}

export default function VariableSpreadsheet() {
  const [rows, setRows] = useState<Row[]>([]);
  const [columnCount, setColumnCount] = useState(5);
  const [headers, setHeaders] = useState<string[]>([]);

  // Initialize spreadsheet
  useEffect(() => {
    const savedData = localStorage.getItem('variableSpreadsheet');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setRows(parsed.rows);
      setHeaders(parsed.headers);
      setColumnCount(parsed.headers.length);
    } else {
      // Default initialization
      const defaultHeaders = Array.from({ length: columnCount }, (_, i) => `Column ${i + 1}`);
      setHeaders(defaultHeaders);
      setRows([createNewRow(columnCount)]);
    }
  }, []);

  const createNewRow = (cols: number): Row => ({
    id: Math.random().toString(36).substr(2, 9),
    cells: Array.from({ length: cols }, () => ({ value: '' })),
  });

  const handleCellChange = (rowId: string, cellIndex: number, value: string) => {
    setRows(rows.map(row =>
      row.id === rowId
        ? { ...row, cells: row.cells.map((cell, i) => i === cellIndex ? { value } : cell) }
        : row
    ));
  };

  const handleHeaderChange = (index: number, value: string) => {
    setHeaders(headers.map((h, i) => i === index ? value : h));
  };

  const addRow = () => {
    setRows([...rows, createNewRow(columnCount)]);
  };

  const deleteRow = (rowId: string) => {
    if (rows.length > 1) {
      setRows(rows.filter(row => row.id !== rowId));
    }
  };

  const addColumn = () => {
    const newColumnCount = columnCount + 1;
    setColumnCount(newColumnCount);
    setHeaders([...headers, `Column ${newColumnCount}`]);
    setRows(rows.map(row => ({
      ...row,
      cells: [...row.cells, { value: '' }],
    })));
  };

  const deleteColumn = (index: number) => {
    if (columnCount > 1) {
      setColumnCount(columnCount - 1);
      setHeaders(headers.filter((_, i) => i !== index));
      setRows(rows.map(row => ({
        ...row,
        cells: row.cells.filter((_, i) => i !== index),
      })));
    }
  };

  const saveToLocalStorage = () => {
    const data = { rows, headers };
    localStorage.setItem('variableSpreadsheet', JSON.stringify(data));
    alert('Spreadsheet saved successfully!');
  };

  const exportToCSV = () => {
    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
      csv += row.cells.map(cell => `"${cell.value}"`).join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'variables.csv';
    a.click();
  };

  const importFromCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim());

      if (lines.length === 0) return;

      // Parse headers
      const newHeaders = lines[0].split(',').map(h => h.replace(/"/g, '').trim());
      setHeaders(newHeaders);
      setColumnCount(newHeaders.length);

      // Parse rows
      const newRows = lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.replace(/"/g, '').trim());
        return {
          id: Math.random().toString(36).substr(2, 9),
          cells: values.map(value => ({ value })),
        };
      });

      setRows(newRows);
    };
    reader.readAsText(file);
  };

  return (
    <div className="w-full p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Variable Spreadsheet</h1>
        <div className="flex gap-2">
          <Button onClick={saveToLocalStorage} variant="default" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button onClick={exportToCSV} variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <label>
            <Button variant="outline" size="sm" asChild>
              <span>
                <Upload className="w-4 h-4 mr-2" />
                Import CSV
              </span>
            </Button>
            <input
              type="file"
              accept=".csv"
              onChange={importFromCSV}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="border p-2 w-12">#</th>
              {headers.map((header, index) => (
                <th key={index} className="border p-2 min-w-[150px]">
                  <div className="flex items-center gap-2">
                    <Input
                      value={header}
                      onChange={(e) => handleHeaderChange(index, e.target.value)}
                      className="font-semibold text-center"
                    />
                    <Button
                      onClick={() => deleteColumn(index)}
                      variant="ghost"
                      size="sm"
                      className="p-1 h-auto"
                      disabled={columnCount <= 1}
                    >
                      <Trash2 className="w-3 h-3 text-red-500" />
                    </Button>
                  </div>
                </th>
              ))}
              <th className="border p-2 w-12">
                <Button onClick={addColumn} variant="ghost" size="sm" className="p-1">
                  <Plus className="w-4 h-4" />
                </Button>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="border p-2 text-center text-sm text-gray-500">
                  {rowIndex + 1}
                </td>
                {row.cells.map((cell, cellIndex) => (
                  <td key={cellIndex} className="border p-2">
                    <Input
                      value={cell.value}
                      onChange={(e) => handleCellChange(row.id, cellIndex, e.target.value)}
                      className="w-full"
                    />
                  </td>
                ))}
                <td className="border p-2 text-center">
                  <Button
                    onClick={() => deleteRow(row.id)}
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    disabled={rows.length <= 1}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Button onClick={addRow} variant="outline" size="sm">
        <Plus className="w-4 h-4 mr-2" />
        Add Row
      </Button>
    </div>
  );
}
