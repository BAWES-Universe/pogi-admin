import { Tag } from './tag';

export class Rule {
    rule_uuid: string;
    tag_uuid: string;
    question_uuid: string;
    rule_comparison_operator: string;
    rule_comparison_value: string;
    rule_created_at: string;
    rule_updated_at: string;
    tag: Tag;
}