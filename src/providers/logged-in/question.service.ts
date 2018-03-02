import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
//services
import { AuthHttpService } from './authhttp.service';
//Models
import { Question } from '../../models/question';

/**
 * Manages Question Functionality on the server
 */
@Injectable()
export class QuestionService {
    private _questionEndpoint: string = "/questions";

    constructor(
        private _authhttp: AuthHttpService,
    ) { }

    /**
     * List questions
     * @returns {Observable<any>}
     */
   list(page: number, urlParams: string): Observable<any> {
       let url = this._questionEndpoint + '?expand=questionChoices,majorQuestions,tagQuestions,questionAnswers,rules&page=' + page + urlParams;
       return this._authhttp.getResponse(url);
   }
   
    /**
    * Create question 
    * @returns {Observable<any>}
    */
    create(question: Question): Observable<any> {
        const url = this._questionEndpoint;
        let params = {
            'required': question.question_required,
            'common_to_all': question.question_common_to_all,
            'type': question.question_type, 
            'text': question.question_text,
            'sort_order': question.question_sort_order,
            'questionChoices': question.questionChoices,
            'tagQuestions': question.tagQuestions,
            'majorQuestions': question.majorQuestions,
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
            'required': question.question_required,
            'common_to_all': question.question_common_to_all,
            'type': question.question_type, 
            'text': question.question_text,
            'sort_order': question.question_sort_order,
            'questionChoices': question.questionChoices,
            'tagQuestions': question.tagQuestions,
            'majorQuestions': question.majorQuestions,
            'rules': question.rules
        };
        return this._authhttp.patch(url, params);
    }

    /**
    * Delete question 
    * @returns {Observable<any>}
    */
    delete(question_uuid: number): Observable<any> {
        const url = this._questionEndpoint + '/' + question_uuid;
        return this._authhttp.delete(url);
    }
}