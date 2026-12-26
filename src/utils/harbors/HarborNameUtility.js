import { SERVICE_AREAS } from '../../constants/companies/CompanyConstants';

/* "<Town> Harbor" is listed as just the town. Any other name keeps "Harbor", because the
   town alone would not say which one it is. */
export function shortHarborName(harbor) {
  const place = harbor.name.replace(/ Harbor$/, '');
  return place === harbor.city ? place : harbor.name;
}

export const stateName = (code) => SERVICE_AREAS.find((state) => state.code === code)?.name ?? code;
