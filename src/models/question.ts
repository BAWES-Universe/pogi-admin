
import { TagQuestion } from './tag.question';
import { MajorQuestion } from './major.question';
import { Rule } from './rule';
import { QuestionChoice } from './question.choice';

export class Question {
    question_uuid: number;
    question_required: number;
    question_common_to_all: number;
    question_type: string;
    question_text: string;    
    question_sort_order: number;
    question_created_at: string;
    question_updated_at: string;
    tagQuestions: TagQuestion[];
    majorQuestions: MajorQuestion[];
    rules: Rule[];
    questionChoices: QuestionChoice[];
}