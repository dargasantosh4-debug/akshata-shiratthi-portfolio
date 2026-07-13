export interface NavLink {
  id: string;
  label: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  longDescription: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarUrl: string;
}
