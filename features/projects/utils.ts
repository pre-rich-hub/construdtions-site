import { projectsData } from './data'
import { ProjectDetail } from './types'

/**
 * Retrieves project details by its ID. Falls back to project '1' if not found.
 */
export function getProjectById(id: string): ProjectDetail {
  return projectsData[id] || projectsData['1']
}
