import { Tag } from './tag';

export class Rule {
    rule_uuid: number;
    tag_uuid: number;
    question_uuid: number;
    rule_comparison_operator: string;
    rule_comparison_value: string;
    rule_created_at: string;
    rule_updated_at: string;
    tag: Tag;
}