import {RoleGroup} from "./role.group";

export class Role {
    role_uuid: string;
    role_group_uuid: string;
    role_name_en: string;
    role_name_ar: string;
    role_desc_en: string;
    role_desc_ar: string;
    role_created_at: string;
    role_updated_at: string;
    roleGroup: RoleGroup;
}