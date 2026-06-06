import ReusablePriorityPage from '../reusablePriorityPages'
import { Priority } from '@/state/api'

const Medium = () => {
  return (
    <ReusablePriorityPage priority={Priority.Medium} />
  )
}

export default Medium