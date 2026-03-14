import Card from '@/components/ui/Card'
import { FaIdCard } from 'react-icons/fa'

export default function PatientProfileCard({ patient = defaultPatient }) {
  return (
    <Card title="Patient Profile" icon={FaIdCard} variant="newspaper">
      <div className="space-y-1.5 text-sm text-gray-800">
        <p><span className="text-gray-500">Name:</span> {patient.name}</p>
        <p><span className="text-gray-500">Age / Sex:</span> {patient.age} · {patient.sex}</p>
        <p><span className="text-gray-500">MRN:</span> {patient.mrn}</p>
        <p><span className="text-gray-500">Last visit:</span> {patient.lastVisit}</p>
        <p><span className="text-gray-500">Allergies:</span> {patient.allergies}</p>
      </div>
    </Card>
  )
}

const defaultPatient = {
  name: 'Ravi Sharma',
  age: '42y',
  sex: 'Male',
  mrn: 'OPD-2403-187',
  lastVisit: '2 days ago',
  allergies: 'Penicillin, sulfa'
}