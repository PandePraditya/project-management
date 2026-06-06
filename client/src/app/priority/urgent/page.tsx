import ReusablePriorityPage from '../reusablePriorityPages'
import { Priority } from '@/state/api'

const Urgent = () => {
  return (
    <ReusablePriorityPage priority={Priority.Urgent} />
  )
}

export default Urgent