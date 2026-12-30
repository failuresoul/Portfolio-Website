// Missing facts are stored as "TODO: ..." in the JSON files and must not be shown on the site.
export default function isFilled(value) {
  return Boolean(value) && !String(value).startsWith('TODO')
}
