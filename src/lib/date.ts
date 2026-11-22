const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** "19 July 2026", shown uppercase by CSS. */
export const formatDate = (date: Date) => fmt.format(date);
