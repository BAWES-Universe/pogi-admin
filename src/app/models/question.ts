
import { TagQuestion } from './tag.question';
import { MajorQuestion } from './major.question';
import { Rule } from './rule';
import { QuestionChoice } from './question.choice';
import { QuestionAnswer } from './question.answer';
import {QuestionGender} from "./question.gender";
import {QuestionNationality} from "./question.nationality";
import {QuestionConclusion} from "./question.conclusion";

export class Question {
    question_uuid: string;
    question_common_to_all: number;
    question_hide_from_employer: number;
    question_type: string;
    question_text: string;    
    question_text_ar: string;    
    question_file_maxsize: number;
    question_file_extensions: string;
    question_sort_order: number;
    question_created_at: string;
    question_updated_at: string;
    questionAnswers: QuestionAnswer[];
    tagQuestions: TagQuestion[];
    majorQuestions: MajorQuestion[];
    rules: Rule[];
    questionChoices: QuestionChoice[];
    questionGender: QuestionGender[];
    questionNationality: QuestionNationality[];
    questionConclusion: QuestionConclusion[];
}