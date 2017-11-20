import { Tag } from './tag';

export class Rule {
    rule_id: number;
    tag_id: number;
    question_id: number;
    rule_comparison_operator: string;
    rule_comparison_value: string;
    rule_created_at: string;
    rule_updated_at: string;
    tag: Tag;
}