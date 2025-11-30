export type Rabbit = {
  id: string;
  name: string;
  breed: string;
  age: string;
  status: string;
  statusColor: string;
  image: string;
  sex?: 'Buck' | 'Doe';
  dob?: string;
  color?: string;
  parents?: { sire?: string; dam?: string };
};

export const RABBITS: Rabbit[] = [
  {
    id: '1',
    name: 'Thumper',
    breed: 'Holland Lop',
    age: '8 months',
    status: 'Healthy',
    statusColor: '#4cae4f',
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400',
    sex: 'Doe',
    dob: 'January 15, 2024',
    color: 'Broken Chestnut',
    parents: { sire: 'Hopper Jr.', dam: 'Daisy' },
  },
  {
    id: '2',
    name: 'Clover',
    breed: 'Netherland Dwarf',
    age: '1 year',
    status: 'Needs Attention',
    statusColor: '#FB8C00',
    image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=400',
    sex: 'Doe',
    dob: 'March 3, 2024',
    color: 'Agouti',
    parents: { sire: 'Bucky', dam: 'Lola' },
  },
  {
    id: '3',
    name: 'Oreo',
    breed: 'Mini Rex',
    age: '6 months',
    status: 'Healthy',
    statusColor: '#4cae4f',
    image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=400',
    sex: 'Buck',
    dob: 'May 10, 2024',
    color: 'Black/White',
    parents: { sire: 'Max', dam: 'Bella' },
  },
  {
    id: '4',
    name: 'Bambi',
    breed: 'Flemish Giant',
    age: '2 years',
    status: 'Healthy',
    statusColor: '#4cae4f',
    image: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=400',
    sex: 'Buck',
    dob: 'April 2, 2023',
    color: 'Sandy',
    parents: { sire: 'Rex', dam: 'Hazel' },
  },
];

export function getRabbitById(id: string) {
  return RABBITS.find(r => r.id === id);
}