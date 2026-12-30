import resume from '../data/resume.json'
import { getListedProjects } from './projects'

// "Java 21" and "Laravel 12" count as Java and Laravel
const normalize = (name) => name.toLowerCase().replace(/ \d+(\.\d+)*$/, '')

export function getProjectsBySkill(skill) {
  return getListedProjects().filter((project) =>
    project.stack.some((item) => normalize(item) === normalize(skill))
  )
}

// Skill groups from resume.json. A skill is shown only if a listed project has it in its stack.
export function getSkillGroups() {
  return resume.home.skills
    .map((group) => ({
      label: group.label,
      items: group.items
        .map((name) => ({ name, count: getProjectsBySkill(name).length }))
        .filter((skill) => skill.count > 0),
    }))
    .filter((group) => group.items.length > 0)
}

// The listed skill that matches a URL parameter, ignoring case
export function findSkill(param) {
  return getSkillGroups()
    .flatMap((group) => group.items)
    .find((skill) => skill.name.toLowerCase() === param?.toLowerCase())?.name
}
