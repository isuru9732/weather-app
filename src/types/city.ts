export interface FavoriteCity {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  addedAt: string;
}
export interface City {
  CityCode: string;
  CityName: string;
  Temp: string;
  Status: string;
}

export interface CitiesData {
  List: City[];
}