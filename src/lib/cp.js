// Competitive programming numbers collected at build time by scripts/fetch-cp.mjs.
// "virtual:cp-data" is provided by scripts/build-data-plugin.mjs.
import data from 'virtual:cp-data'

// [{ platform, handle, url, rating, maxRating, rank, solved, fetchedAt }]
export function getCpProfiles() {
  return data.profiles
}
