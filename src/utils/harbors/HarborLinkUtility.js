import HARBORS from '../../constants/harbors/HarborConstants.json';

const PARAM = 'harbor';

const slugOf = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-');

// The home page with this harbor chosen on its chart.
export const harborPath = (name) => `/?${PARAM}=${slugOf(name)}`;

// The name of the harbor a home page address asks for, or null.
export function harborNameFrom(search) {
  const slug = new URLSearchParams(search).get(PARAM);
  return HARBORS.find((harbor) => slugOf(harbor.name) === slug)?.name ?? null;
}
