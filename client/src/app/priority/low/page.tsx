import ReusablePriorityPage from '../reusablePriorityPages'
import { Priority } from '@/state/api'

const Low = () => {
  return (
    <ReusablePriorityPage priority={Priority.Low} />
  )
}

export default Low