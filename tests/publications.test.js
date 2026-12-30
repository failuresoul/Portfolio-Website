import { describe, expect, it } from 'vitest'
import { getPublicationGroups, getPublicationMeta } from '../src/lib/publications'

const paper = (id, status) => ({ id, status })

describe('getPublicationGroups', () => {
  it('groups by status in a fixed order and skips empty groups', () => {
    const groups = getPublicationGroups([
      paper('a', 'Shared task'),
      paper('b', 'In preparation'),
      paper('c', 'Published'),
      paper('d', 'In preparation'),
    ])
    expect(groups.map((group) => group.status)).toEqual(['Published', 'In preparation', 'Shared task'])
    expect(groups[1].items.map((item) => item.id)).toEqual(['b', 'd'])
  })

  it('leaves out papers whose status is a TODO or unknown', () => {
    expect(getPublicationGroups([paper('a', 'TODO: status'), paper('b', 'Almost done')])).toEqual([])
  })
})

describe('getPublicationMeta', () => {
  it('leaves out missing parts', () => {
    expect(getPublicationMeta({ status: 'In preparation', venue: 'TODO: venue', year: 'TODO: year' })).toBe('In preparation')
  })

  it('does not repeat a year that is part of the venue', () => {
    expect(getPublicationMeta({ status: 'Shared task', venue: 'BLP-2027', year: 2027 })).toBe('Shared task · BLP-2027')
    expect(getPublicationMeta({ status: 'Accepted', venue: 'ECCE', year: 2027 })).toBe('Accepted · ECCE · 2027')
  })
})
