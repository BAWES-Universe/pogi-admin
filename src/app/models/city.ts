import { Country } from "./country";

export class City {
    city_uuid: string;
    country_uuid: number;
    city_name_en: string;
    city_name_ar: string;    
    city_latitude: number;
    city_longitude: number;
    popularity: number;
    country: Country;
}