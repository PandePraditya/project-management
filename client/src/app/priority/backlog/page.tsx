import ReusablePriorityPage from '../reusablePriorityPages'
import { Priority } from '@/state/api'

const Backlog = () => {
  return (
    <ReusablePriorityPage priority={Priority.Backlog} />
  )
}

export default Backlog