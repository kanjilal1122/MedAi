import Card from '@/components/ui/Card'
import { FaFolderOpen } from 'react-icons/fa'

const records = [
  { date: '12 Mar 2025', description: 'CBC, Lipid', type: 'PDF' },
  { date: '28 Feb 2025', description: 'Chest X‑ray', type: 'DICOM' },
  { date: '10 Feb 2025', description: 'Discharge', type: 'PDF' },
  { date: '15 Jan 2025', description: 'Cardiology', type: 'note' },
]

export default function MedicalRecordsCard() {
  return (
    <Card title="Medical Records" icon={FaFolderOpen} variant="newspaper">
      <ul className="text-sm space-y-1.5 text-gray-800">
        {records.map((record, index) => (
          <li key={index} className="flex justify-between">
            <span><i className="fa-regular fa-folder-open"></i> {record.date} – {record.description}</span>
            <span className="text-gray-400">{record.type}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}