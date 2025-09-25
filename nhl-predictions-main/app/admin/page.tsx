import CheckForDuplicateStatsButton from '@/components/admin/CheckForDuplicateStatsButton'
import Seasons from '@/components/seasons/Seasons'
import '@aws-amplify/ui-react/styles.css'

const App = () => (
    <div className='p-5 my-4 space-y-4'>
        <div>
            <CheckForDuplicateStatsButton />
        </div>
        <Seasons />
    </div>
)

export default App