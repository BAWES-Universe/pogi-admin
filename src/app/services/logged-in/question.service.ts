import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Question } from '../../models/question';
import { Rule } from '../../models/rule';


/**
 * Manages Question Functionality on the server
 */
@Injectable({ providedIn: 'root' })
export class QuestionService {
    public _questionEndpoint: string = "/questions";

    constructor(
        public _authhttp: AuthHttpService,
    ) { }

    /**
     * List questions
     * @returns {Observable<any>}
     */
    list(page: number, urlParams: string): Observable<any> {
        let url = this._questionEndpoint + '?expand=questionGender,questionConclusion,questionNationality,questionChoices,majorQuestions,tagQuestions,rules&page=' + page + urlParams;
        return this._authhttp.getResponse(url);
    }
    
    /**
     * return question detail 
     * @returns {Observable<any>}
     */
    view(question_uuid: string): Observable<any> {
        let url = this._questionEndpoint + '/' + question_uuid + '?expand=questionGender,questionConclusion,questionNationality,questionChoices,majorQuestions,tagQuestions,rules';
        return this._authhttp.get(url);
    }

    /**
     * List question answers 
     * @returns {Observable<any>}
     */
    listAnswers(question_uuid: string, page: number): Observable<any> {
        let url = this._questionEndpoint + '/answers/' + question_uuid + '?expand=candidate&page=' + page;
        return this._authhttp.get(url);
    }

    /**
     * Add rule to question 
     * @param rule 
     */
    addRule(rule: Rule): Observable<any> {
        const url = this._questionEndpoint + '/add-rule/' + rule.question_uuid;
        let params = {
            'tag_uuid': rule.tag_uuid,
            'rule_comparison_operator': rule.rule_comparison_operator,
            'rule_comparison_value': rule.rule_comparison_value
        };
        return this._authhttp.post(url, params);
    }

    /**
     * remove rule from question 
     * @param rule 
     */
    deleteRule(rule: Rule): Observable<any> {
        const url = this._questionEndpoint + '/delete-rule/' + rule.rule_uuid;
        return this._authhttp.delete(url);
    }

    /**
    * Create question 
    * @returns {Observable<any>}
    */
    create(question: Question): Observable<any> {
        const url = this._questionEndpoint;
        let params = {
            'common_to_all': question.question_common_to_all,
            'hide_from_employer': question.question_hide_from_employer,
            'type': question.question_type,
            'text': question.question_text,
            'text_ar': question.question_text_ar,
            'file_maxsize': question.question_file_maxsize,
            'file_extensions': question.question_file_extensions,
            'sort_order': question.question_sort_order,
            'questionChoices': question.questionChoices,
            'tagQuestions': question.tagQuestions,
            'majorQuestions': question.majorQuestions,
            'genders': question.questionGender,
            'conclusions': question.questionConclusion,
            'nationalities': question.questionNationality,
            'rules': question.rules
        };
        return this._authhttp.post(url, params);
    }

    /**
    * Update question 
    * @returns {Observable<any>}
    */
    update(question: Question): Observable<any> {
        const url = this._questionEndpoint + '/' + question.question_uuid;
        let params = {
            'common_to_all': question.question_common_to_all,
            'hide_from_employer': question.question_hide_from_employer,
            'type': question.question_type,
            'text': question.question_text,
            'text_ar': question.question_text_ar,
            'file_maxsize': question.question_file_maxsize,
            'file_extensions': question.question_file_extensions,
            'sort_order': question.question_sort_order,
            'questionChoices': question.questionChoices,
            'tagQuestions': question.tagQuestions,
            'majorQuestions': question.majorQuestions,
            'rules': question.rules,
            'genders': question.questionGender,
            'conclusions': question.questionConclusion,
            'nationalities': question.questionNationality,
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete question 
    * @returns {Observable<any>}
    */
    delete(question_uuid: string): Observable<any> {
        const url = this._questionEndpoint + '/' + question_uuid;
        return this._authhttp.delete(url);
    }
}