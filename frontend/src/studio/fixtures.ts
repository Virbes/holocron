const stamp = {
  created_at: "2026-01-10T08:00:00",
  updated_at: "2026-02-01T08:00:00",
  deleted_at: null,
};

const carrera = { id: 1, name: "Carrera", description: "Competencia a pie", ...stamp };
const ciclismo = { id: 2, name: "Ciclismo", description: "Competencia en ruta", ...stamp };

export const mockUser = {
  id: 1,
  username: "alex",
  firstname: "Alex",
  lastname: "Rivera",
  fullname: "Alex Rivera",
  name: "Alex Rivera",
  email: "alex@example.com",
  photo: null as string | null,
  photo_url: null as string | null,
  avatar: null,
  email_verified_at: "2026-01-20T08:00:00",
  created_at: "2026-01-15T12:00:00",
  updated_at: "2026-02-01T12:00:00",
  gender: "male",
  phone: "5512345678",
  address: "Av. Reforma 100",
  city: "Ciudad de México",
  state: "CDMX",
  zip: "06600",
  country: "México",
  registered_events: [],
  roles: [{ name: "superadmin" }, { name: "participant" }],
};

function distance(id: number, name: string, km: number) {
  return {
    id,
    name,
    category: "libre",
    branch: "mixto",
    description: null,
    distance: km,
    extra_data: {},
    ...stamp,
  };
}

export const trail = {
  id: 1,
  event_type: carrera,
  event_type_id: 1,
  image: "/images/events/gymperweb.jpg",
  image_url: "/images/events/gymperweb_large.jpg",
  name: "Trail de la Sierra",
  slug: "trail-de-la-sierra",
  event_id: "EVT-001",
  description: "Carrera de montaña por senderos y miradores.",
  detailed_description: "<p>Salida al amanecer, con dos avituallamientos en el recorrido.</p>",
  prize_description: "<p>Medalla para quienes cruzan la meta y premio para los tres primeros de cada rama.</p>",
  location: "Valle de Bravo",
  place: "Valle de Bravo",
  country: "México",
  state: "Estado de México",
  modality: "fisica",
  start_date: "2026-12-12T07:00:00",
  end_date: "2026-12-12T14:00:00",
  start_time: "07:00",
  price: 450,
  race_type: "Trail",
  max_participants: 500,
  completion_status: "published",
  completion_checks: {
    general_info: true,
    files: true,
    description: true,
    prize_description: false,
    sponsors: false,
    categories: true,
    routes: false,
  },
  completion_percentage: 57,
  extra_data: {},
  event_distances: [distance(1, "10K", 10), distance(2, "21K", 21)],
  event_categories: [
    { name: "10K", distance: 10 },
    { name: "21K", distance: 21 },
  ],
  sponsors: [],
  routes: [],
  files: [],
  prizes: [],
  participants: [],
};

export const nightRun = {
  ...trail,
  id: 2,
  event_type: ciclismo,
  event_type_id: 2,
  name: "Nocturna del Centro",
  slug: "nocturna-del-centro",
  event_id: "EVT-002",
  image_url: "/images/events/route.png",
  image: "/images/events/route.png",
  description: "Recorrido urbano con salida nocturna.",
  detailed_description: "<p>Recorrido por el centro con salida nocturna.</p>",
  location: "Ciudad de México",
  place: "Centro Histórico",
  modality: "fisica",
  start_date: "2026-11-20T20:00:00",
  end_date: "2026-11-20T23:00:00",
  price: 280,
  race_type: "Ruta",
  event_distances: [distance(3, "5K", 5)],
  event_categories: [{ name: "5K", distance: 5 }],
};

export const eventList = {
  data: [trail, nightRun],
  links: [],
  current_page: 1,
  last_page: 1,
  per_page: 12,
  total: 2,
};

export const resultRows = [
  {
    id: 1,
    position: 1,
    overall_position: 1,
    net_time: "00:42:18",
    pace_per_km: 4.2,
    participant: { user: { firstname: "María", lastname: "García", fullname: "María García", email: "maria@example.com" } },
    category: { name: "10K" },
    status: "official",
  },
  {
    id: 2,
    position: 2,
    overall_position: 2,
    net_time: "00:44:02",
    pace_per_km: 4.4,
    participant: { user: { firstname: "Carlos", lastname: "Ruiz", fullname: "Carlos Ruiz", email: "carlos@example.com" } },
    category: { name: "10K" },
    status: "official",
  },
];

export const adminStats = {
  total_users: 128,
  total_events: 2,
  total_roles: 3,
  recent_users: [
    { id: 1, firstname: "Alex", lastname: "Rivera", email: "alex@example.com", created_at: "2026-01-15T12:00:00" },
    { id: 2, firstname: "María", lastname: "García", email: "maria@example.com", created_at: "2026-02-02T12:00:00" },
  ],
  recent_events: [
    { id: 1, name: trail.name, start_date: trail.start_date, event_type: { name: "Carrera" } },
    { id: 2, name: nightRun.name, start_date: nightRun.start_date, event_type: { name: "Ciclismo" } },
  ],
};

const directoryUser = {
  id: 2,
  firstname: "María",
  lastname: "García",
  email: "maria@example.com",
  email_verified_at: "2026-02-03T12:00:00",
  created_at: "2026-02-02T12:00:00",
  roles: [{ name: "participant" }],
  last_activity: {
    created_at: "2026-03-01T18:00:00",
    activity_type: "event_registration",
    description: "Se inscribió a Trail de la Sierra",
  },
  last_login: { created_at: "2026-03-04T09:00:00", activity_type: "login" },
  event_participations: [
    {
      id: 10,
      event: { id: 1, name: trail.name, event_date: trail.start_date },
      category: { name: "10K" },
      completion_status: "confirmed",
    },
  ],
};

export const usersPage = {
  users: {
    data: [
      {
        ...directoryUser,
        id: mockUser.id,
        firstname: mockUser.firstname,
        lastname: mockUser.lastname,
        email: mockUser.email,
        roles: mockUser.roles,
      },
      directoryUser,
    ],
    current_page: 1,
    last_page: 1,
    per_page: 15,
    total: 2,
  },
  stats: {
    total_users: 128,
    active_users: 86,
    users_with_events: 54,
    new_users_this_month: 12,
  },
  roles: { superadmin: "Superadmin", organizer: "Organizador", participant: "Participante" },
  filters: {},
};

export const userDetail = {
  user: {
    ...directoryUser,
    username: "maria",
    fullname: "María García",
    photo_url: null,
    city: "Guadalajara",
    country: "México",
  },
  userStats: {
    total_events: 3,
    completed_events: 2,
    total_activities: 14,
    last_activity: directoryUser.last_activity,
    last_login: directoryUser.last_login,
  },
  upcomingEvents: [
    {
      id: 10,
      event: { name: trail.name, event_type: { name: "Carrera" }, event_date: trail.start_date },
      distance: { name: "10K", distance: 10 },
    },
  ],
  completedEvents: [],
  recentActivity: [
    {
      id: 1,
      activity_type: "login",
      description: "Inició sesión",
      created_at: "2026-03-04T09:00:00",
      ip_address: "127.0.0.1",
    },
    {
      id: 2,
      activity_type: "event_registration",
      description: "Se inscribió a Trail de la Sierra",
      created_at: "2026-03-01T18:00:00",
      ip_address: "127.0.0.1",
    },
  ],
  activityChart: {
    labels: ["Oct", "Nov", "Dic", "Ene", "Feb", "Mar"],
    data: [2, 4, 3, 6, 5, 4],
  },
};

export const eventOptions = {
  eventTypes: [carrera, ciclismo],
  categories: [
    { value: "libre", label: "Libre" },
    { value: "juvenil", label: "Juvenil" },
    { value: "master", label: "Master" },
  ],
  branches: [
    { value: "varonil", label: "Varonil" },
    { value: "femenil", label: "Femenil" },
    { value: "mixto", label: "Mixto" },
  ],
  modalities: [
    { value: "fisica", label: "Física" },
    { value: "virtual", label: "Virtual" },
  ],
};
