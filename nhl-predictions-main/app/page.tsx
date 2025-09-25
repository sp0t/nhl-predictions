import Games from '@/components/games/Games'
import '@aws-amplify/ui-react/styles.css'

function App() {
  return (
    <div className='p-5'>
      <div className='my-4'>
        <Games />
      </div>
    </div>
  )
}

export default App