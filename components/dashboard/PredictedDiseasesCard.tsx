import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { FaHospital } from 'react-icons/fa'

const diseases = [
  { name: 'Acute bronchitis', probability: 78 },
  { name: 'GERD exacerbation', probability: 45 },
  { name: 'COVID‑19 / viral', probability: 32 },
  { name: 'Early pneumonia', probability: 18 },
]

export default function PredictedDiseasesCard() {
  return (
    <Card 
      title="Predicted Diseases" 
      icon={FaHospital}
      variant="newspaper"
      action={
        <Badge variant="default" className="ml-auto">
          AI likelihood
        </Badge>
      }
    >
      <div className="space-y-2 text-sm">
        {diseases.map((disease, index) => (
          <div key={index} className="flex justify-between">
            <span>{disease.name}</span>
            <span className="font-medium text-gray-900">{disease.probability}%</span>
          </div>
        ))}
      </div>
    </Card>
  )
}