import type { Project } from '../content/projects'

export function ProjectStatus({ status }: Pick<Project, 'status'>) {
  return <span className={status === 'Active' ? 'status status-active' : 'status status-complete'}>{status}</span>
}
