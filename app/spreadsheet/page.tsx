import VariableSpreadsheet from '@/components/VariableSpreadsheet';

export const metadata = {
  title: 'Variable Spreadsheet - Cardinal Element',
  description: 'Edit and manage variables in a spreadsheet interface',
};

export default function SpreadsheetPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto py-8">
        <VariableSpreadsheet />
      </div>
    </div>
  );
}
