import publications from '../data/publications.json'

// Also the order of the groups on the research page. A new status must be added here to be shown.
const STATUSES = ['Published', 'Accepted', 'Under review', 'In preparation', 'Shared task']

// [{ status, items }], without empty groups. Entries whose status is still a TODO are left out.
export function getPublicationGroups() {
  return STATUSES.map((status) => ({
    status,
    items: publications.filter((item) => item.status === status),
  })).filter((group) => group.items.length > 0)
}

export function getTopPublications(count) {
  return getPublicationGroups()
    .flatMap((group) => group.items)
    .slice(0, count)
}
