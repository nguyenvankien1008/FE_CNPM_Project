export enum TripType {
  ONE_WAY = 'ONE_WAY',
  ROUND_TRIP = 'ROUND_TRIP'
}
export interface FlightSearchRequest {
  from: string;
  to: string;
  date: string;
  returnDate?: string;
  tripType: TripType;
  seatClass: 'ECONOMY' | 'BUSINESS' | 'FIRST';
  adultCount: number;
  childCount: number;
}
