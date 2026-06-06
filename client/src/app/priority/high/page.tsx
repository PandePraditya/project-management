import ReusablePriorityPage from '../reusablePriorityPages'
import { Priority } from '@/state/api'

const High = () => {
  return (
    <ReusablePriorityPage priority={Priority.High} />
  )
}

export default High