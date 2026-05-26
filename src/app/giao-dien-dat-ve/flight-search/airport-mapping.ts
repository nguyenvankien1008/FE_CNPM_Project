// airport-mapping.ts
export const cityToAirportCode: Record<string, string> = {
  "Hà Nội": "HAN",
  "Thành phố Hồ Chí Minh": "SGN",
  "Đà Nẵng": "DAD"
  // thêm city khác nếu có trong DB
};

export const airportCodeToCity: Record<string, string> = {
  "HAN": "Hà Nội",
  "SGN": "Thành phố Hồ Chí Minh",
  "DAD": "Đà Nẵng"
};
