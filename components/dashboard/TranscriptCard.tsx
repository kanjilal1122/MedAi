import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { FaMessage } from 'react-icons/fa6'
import { FaCircle } from 'react-icons/fa6'

export default function TranscriptCard({ transcript = defaultTranscript, isListening = true }) {
    return (
        <Card
            title="Transcript (live)"
            icon={FaMessage}
            variant="newspaper"
            action={
                <Badge variant="default" className="ml-auto">
                    <FaCircle className="text-[6px] mr-1 text-gray-600 animate-pulse" />
                    listening
                </Badge>
            }
        >
            <div className="text-sm text-gray-700 italic max-h-24 overflow-y-auto">
                “{transcript}”
            </div>
        </Card>
    )
}

const defaultTranscript = "... started about three days ago, mostly dry cough. Today I feel slight fever, 100.2. Also some tightness in chest when breathing deeply."