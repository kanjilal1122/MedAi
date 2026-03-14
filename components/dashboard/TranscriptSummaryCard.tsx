import Card from '@/components/ui/Card'
import { FaNoteSticky } from 'react-icons/fa6'

const summaryItems = [
  'Onset: 3 days ago, dry cough',
  'Low‑grade fever (100.2°F) today',
  'Mild chest tightness',
  'No sputum production',
  'Occasional heartburn',
]

export default function TranscriptSummaryCard() {
  return (
    <Card title="Transcript Summary" icon={FaNoteSticky} variant="newspaper">
      <ul className="text-sm list-disc list-inside text-gray-700 space-y-1">
        {summaryItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </Card>
  )
}