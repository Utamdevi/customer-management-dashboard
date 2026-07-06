const LOCS = ['New York, US', 'London, UK', 'Berlin, DE', 'Toronto, CA', 'Sydney, AU', 'Paris, FR', 'Tokyo, JP', 'Dubai, UAE', 'Singapore, SG', 'Mumbai, IN'];
const NAMES = [
  'Alice Johnson', 'Bob Martinez', 'Carol White', 'David Kim', 'Elena Rossi', 'Frank Chen', 'Grace Liu', 'Henry Park', 'Iris Weber', 'James Brown',
  'Karen Davis', 'Leo Wilson', 'Mia Anderson', 'Noah Thomas', 'Olivia Scott', 'Paul Harris', 'Quinn Adams', 'Rachel Moore', 'Sam Taylor', 'Tina Jackson',
  'Uma Patel', 'Victor Lee', 'Wendy Clark', 'Xander Hill', 'Yara Green', 'Zoe Evans', 'Aaron Brooks', 'Bella Turner', 'Carlos Rivera', 'Diana Foster',
  'Ethan Hughes', 'Fiona Ward', 'Gary Morgan', 'Hannah Bell', 'Ian Murphy', 'Julia Ross', 'Kevin Price', 'Laura Reed', 'Mark Bailey', 'Nina Cooper'
];
const STATUSES = ['active', 'active', 'active', 'inactive', 'pending'];
const AV_COLORS = [
  { bg: '#2d1f5e', text: '#a78bfa' },
  { bg: '#0f3d2e', text: '#4ade80' },
  { bg: '#3d1a0a', text: '#fb923c' },
  { bg: '#1a1f4d', text: '#818cf8' },
  { bg: '#3d1a2e', text: '#f472b6' },
  { bg: '#1a3d3d', text: '#2dd4bf' }
];

const generateRandomDate = (start, end) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
};

export const customersData = NAMES.map((name, i) => ({
  id: `#C${String(1001 + i).padStart(4, '0')}`,
  name,
  email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
  reg: generateRandomDate(new Date(2020, 0, 1), new Date(2024, 0, 1)),
  status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
  lastLogin: generateRandomDate(new Date(2024, 0, 1), new Date(2026, 5, 1)),
  orders: Math.floor(Math.random() * 120) + 1,
  spent: `$${(Math.random() * 4800 + 200).toFixed(2)}`,
  location: LOCS[i % LOCS.length],
  avatarColors: AV_COLORS[i % AV_COLORS.length]
}));