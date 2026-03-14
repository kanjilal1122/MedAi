import Card from '@/components/ui/Card'
import { FaFaceFrown } from 'react-icons/fa6'
import Badge from '@/components/ui/Badge'

const symptoms = [
  'Dry cough',
  'Fever 100.2°F',
  'Chest tightness',
  'Fatigue',
  'Heartburn',
]

export default function SymptomsCard() {
  return (
    <Card title="Symptoms" icon={FaFaceFrown} variant="newspaper">
      <div className="flex flex-wrap gap-2">
        {symptoms.map((symptom, index) => (
          <Badge 
            key={index}
            className="bg-gray-100 text-gray-800 text-xs px-2 py-1.5 rounded-full"
          >
            {symptom}
          </Badge>
        ))}
      </div>
    </Card>
  )
}