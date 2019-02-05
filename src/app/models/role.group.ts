import { Role } from "./role";

export class RoleGroup {
    role_group_uuid: number;
    role_group_name_en: string;
    role_group_name_ar: string;
    role_group_desc_en: string;
    role_group_desc_ar: string;
    role_group_created_at: string;
    role_group_updated_at: string;
    roles: Role[];
}