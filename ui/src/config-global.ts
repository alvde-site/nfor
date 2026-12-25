import packageJson from '../package.json';

// ----------------------------------------------------------------------

export type ConfigValue = {
  appName: string;
  appVersion: string;
};

// ----------------------------------------------------------------------

export const CONFIG: ConfigValue = {
  appName: 'НФОР',
  appVersion: packageJson.version,
};

// -----------------------------------------------------------------------

export const startSeasonDate = '2026-09-01'; // It's also the currentDate
export const endSeasonDate = '2027-07-31';
export type firstConcertDateT = { date: string; months: number; year: string };
export const firstConcertDate: firstConcertDateT = { date: '1', months: 8, year: '2026' };
export const analyticsTitle = 'Сезон 2026-2027';
export const maxSeasonDays = 365 - 28;
