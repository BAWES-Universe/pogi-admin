import { Degree } from "./degree";

export class DegreeGroup {
    degree_group_uuid: number;
    degree_group_name_en: string;
    degree_group_name_ar: string;
    degree_group_sort_order: number;
    degree_group_created_at: string;
    degree_group_updated_at: string;
    degrees: Degree[];
}