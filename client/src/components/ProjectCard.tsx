import { Project, useGetTasksQuery } from '@/state/api'
import { count } from 'console';
import Link from 'next/link';
import { useRouter } from 'next/router';

type Props = {
    project: Project,
}

const ProjectCard = ({ project }: Props) => {
  // count the amount of tasks
  const { data: tasks } = useGetTasksQuery({ projectId: project.id });
  const countTask = tasks?.length || 0;

  return (
    <div className="w-full max-w-3xl rounded border p-4 shadow gap-2 dark:text-white">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold border-b border-neutral-300 pb-2">{project.name}</h3>
        <p className="text-lg">{project.description}</p>
        <p>Start Date: {project.startDate}</p>
        <p>End Date: {project.endDate}</p>
        <div className="flex items-center justify-between">
          <p>Total Tasks: {countTask}</p>
          <Link
            href={`/projects/${project.id}`}
            className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            View Project
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard