/**
 * Long Island communities served by the Commack office.
 * Distances are straight-line ("as the crow flies") from 283 Commack Road,
 * rounded; driving distance is longer. Keep notes factual and verifiable.
 */
export type Area = {
  slug: string;
  name: string;
  miles: number;
  /** One or two sentences unique to this community. */
  note: string;
};

export const areas: Area[] = [
  {
    slug: 'smithtown', name: 'Smithtown', miles: 5,
    note: 'Smithtown patients usually head west along Jericho Turnpike (Route 25) toward Commack Road.',
  },
  {
    slug: 'huntington', name: 'Huntington', miles: 7,
    note: 'From Huntington, Jericho Turnpike (Route 25) runs east to Commack, and the Northern State Parkway is another option.',
  },
  {
    slug: 'dix-hills', name: 'Dix Hills', miles: 3,
    note: 'Dix Hills borders Commack, so our office on Commack Road is a short local drive for most neighborhoods.',
  },
  {
    slug: 'hauppauge', name: 'Hauppauge', miles: 5,
    note: 'From Hauppauge, the Long Island Expressway and Vanderbilt Motor Parkway both lead west toward Commack Road.',
  },
  {
    slug: 'kings-park', name: 'Kings Park', miles: 4,
    note: 'Kings Park patients can travel south to Jericho Turnpike (Route 25) and continue west to Commack Road.',
  },
  {
    slug: 'northport', name: 'Northport', miles: 5,
    note: 'From Northport and East Northport, our office is a short drive south toward Jericho Turnpike (Route 25) and Commack Road.',
  },
  {
    slug: 'melville', name: 'Melville', miles: 7,
    note: 'Patients who knew Dr. Kampf from Melville can continue their care at our Commack office, a short drive east.',
  },
];

export const areaPath = (slug: string) => `/areas/${slug}/`;
