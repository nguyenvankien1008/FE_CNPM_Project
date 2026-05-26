import { FlightPrice } from "./FlightPrice";
export interface Flight {
  flightId: number;
  flightCode: string;
  fromAirport: string;
  toAirport: string;
  departureTime: string;
  arrivalTime: string;

 prices: {
  ECONOMY?: number;
  BUSINESS?: number;
  FIRST?: number;
};

}
