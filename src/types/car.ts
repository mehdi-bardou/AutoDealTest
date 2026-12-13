export const choices = {
  fuel: ['petrol', 'diesel', 'electric', 'hybrid'],
  transmission: ['automatic', 'manual'],
  bodyType: ['sedan', 'suv', 'hatchback'],
  status: ['active', 'sold', 'draft'],
} as const;
export type Fuel = (typeof choices.fuel)[number];
export type Transmission = (typeof choices.transmission)[number];
export type BodyType = (typeof choices.bodyType)[number];
export type CarStatus = (typeof choices.status)[number];

export type Car = {
  id: string;
  dealerId: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  price: number;
  fuel: Fuel;
  transmission: Transmission;
  bodyType: BodyType;
  description: string;
  images: string[];
  status: CarStatus;
};
