import { City } from './city';
import { Major } from './major';
import { Country } from './country';
import { Tag } from './tag';

export class JobFilter {
    'title': string;//filter title 
    'location': number;
    'latitude': number;
    'longitude': number;
    'city' : City;
    'query': string;
    'english_level': number;
    'gender': number;
    'distanceFrom': number;
    'distanceTo': number;
    'autoDetectLocation': boolean;
    'majorSelected': Major[];
    'countrySelected': Country[];
    'tagSelected': Tag[];
}
    