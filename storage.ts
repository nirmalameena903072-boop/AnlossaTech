// Initial default site content
export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  companyName: string;
  goalsTitle: string;
  goalsDescription: string;
  goalsList: {
    id: string;
    title: string;
    description: string;
    icon: string;
    timeline: string;
  }[];
  marsCoreTitle: string;
  marsCoreDescription: string;
  propulsionTitle: string;
  propulsionDescription: string;
}

export interface Appointment {
  id: string;
  fullName: string;
  email: string;
  missionType: string;
  date: string;
  timeSlot: string;
  notes: string;
  status: 'pending' | 'responded' | 'archived';
  adminReply?: string;
  createdAt: string;
}

const DEFAULT_CONTENT: SiteContent = {
  companyName: 'ANLOSSA TECH',
  heroTitle: 'EXPLORING THE CORE OF THE COGNITIVE UNIVERSE',
  heroSubtitle: 'Re-engineering Mars’ magnetic heart and bridging the gap between stars. ANLOSSA TECH is pioneering deep-space propulsion and core stabilization systems.',
  goalsTitle: 'ANLOSSA TECH ROADMAP',
  goalsDescription: 'Our core initiative is to ignite Mars’ inner magnetic dynamo and build high-efficiency spacecraft to establish the first fully sustainable interplanetary civilization.',
  goalsList: [
    {
      id: 'g1',
      title: 'Artificial Core Ignition (Project Hearth)',
      description: 'Injecting thermal-magnetic catalyst nodes into Mars\' outer iron-sulfur core to jump-start the planetary dynamo and generate a protective magnetosphere.',
      icon: 'Zap',
      timeline: '2028 - 2035'
    },
    {
      id: 'g2',
      title: 'Deep Space Ion-Shuttles',
      description: 'Developing high-impulse Fusion-Ion thrusters designed to cut transit times to Mars from 7 months down to just 35 days under constant 0.1g acceleration.',
      icon: 'Rocket',
      timeline: '2030 - 2038'
    },
    {
      id: 'g3',
      title: 'Atmospheric Nitrogen-Oxygen Seeding',
      description: 'Releasing greenhouse compounds stored deep inside Mars’ subterranean volcanic channels to trigger natural atmospheric thickening.',
      icon: 'Globe',
      timeline: '2035 - 2050'
    }
  ],
  marsCoreTitle: 'THE HEART OF A DEAD WORLD: MARS’ INNER CORE',
  marsCoreDescription: 'Unlike Earth, Mars lacks a strong global magnetic field. This is because its core has cooled and solidified, stopping the liquid metal convection required for a planetary dynamo. ANLOSSA TECH aims to change that. Hover or tap the layers below to inspect the structure and simulate thermomagnetic activation.',
  propulsionTitle: 'HOW CAN WE MOVE? EXOTIC PROPULSION',
  propulsionDescription: 'Bridging the cosmic void requires overcoming the limits of classical rocketry. ANLOSSA TECH is engineering propulsion engines to carry humanity safely through the vacuum. Experiment with our engines to see launch velocities, fuel consumption rates, and transit times.'
};

const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-1',
    fullName: 'Dr. Sarah Valerius',
    email: 's.valerius@aerospace.edu',
    missionType: 'Core Inspection Tour',
    date: '2026-10-15',
    timeSlot: '10:00 AM - 12:00 PM',
    notes: 'Would love to discuss thermal-magnetic coupling ratios for the project Hearth probe simulation.',
    status: 'responded',
    adminReply: 'Hello Dr. Valerius, we have approved your request. Our research team will send you the access keys to our core models 24 hours prior to the briefing. See you then!',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'apt-2',
    fullName: 'Cmdr. James Holden',
    email: 'j.holden@roci.org',
    missionType: 'Propulsion Engineering Integration',
    date: '2026-11-02',
    timeSlot: '02:00 PM - 04:00 PM',
    notes: 'Inquiring about ion thruster exhaust thermal dissipation. Our ship needs retrofitting.',
    status: 'pending',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

export const getSiteContent = (): SiteContent => {
  const content = localStorage.getItem('anlossa_content');
  if (!content) {
    localStorage.setItem('anlossa_content', JSON.stringify(DEFAULT_CONTENT));
    return DEFAULT_CONTENT;
  }
  return JSON.parse(content);
};

export const saveSiteContent = (content: SiteContent) => {
  localStorage.setItem('anlossa_content', JSON.stringify(content));
};

export const resetSiteContent = (): SiteContent => {
  localStorage.setItem('anlossa_content', JSON.stringify(DEFAULT_CONTENT));
  return DEFAULT_CONTENT;
};

export const getAppointments = (): Appointment[] => {
  const appointments = localStorage.getItem('anlossa_appointments');
  if (!appointments) {
    localStorage.setItem('anlossa_appointments', JSON.stringify(DEFAULT_APPOINTMENTS));
    return DEFAULT_APPOINTMENTS;
  }
  return JSON.parse(appointments);
};

export const saveAppointments = (appointments: Appointment[]) => {
  localStorage.setItem('anlossa_appointments', JSON.stringify(appointments));
};
