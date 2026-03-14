'use client'

import PatientProfileCard from '@/components/dashboard/PatientProfileCard'
import MedicalRecordsCard from '@/components/dashboard/MedicalRecordsCard'
import TranscriptCard from '@/components/dashboard/TranscriptCard'
import TranscriptSummaryCard from '@/components/dashboard/TranscriptSummaryCard'
import SymptomsCard from '@/components/dashboard/SymptomsCard'
import PredictedDiseasesCard from '@/components/dashboard/PredictedDiseasesCard'
// import AIChatInput from '@/components/dashboard/AIChatInput'
import { motion } from 'framer-motion'

export default function OverviewPage() {
  return (
    <div className="flex-1 overflow-y-auto px-6 pt-6 pb-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6 auto-rows-min max-w-5xl mx-auto">
        {/* <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        > */}
          <PatientProfileCard />
          <MedicalRecordsCard />
          <TranscriptCard />
          <TranscriptSummaryCard />
          <SymptomsCard />
          <PredictedDiseasesCard />
        {/* </motion.div> */}
      </div>

      {/* AI Chat Input */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <AIChatInput />
      </motion.div> */}
    </div>
  )
}