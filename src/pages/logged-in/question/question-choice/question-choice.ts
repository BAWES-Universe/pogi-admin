import { Component } from '@angular/core';
import {IonicPage, ViewController} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
//models
import { QuestionChoice } from "../../../../models/question.choice";

@IonicPage({
    name: 'question-choice',
    segment: 'question-choice',
    defaultHistory: [],
    priority: 'low'
})

@Component({
    selector: 'page-question-choice',
    templateUrl: 'question-choice.html'
})
export class QuestionChoicePage {

    public model: QuestionChoice;

    public form: FormGroup;

    constructor(
        private _fb: FormBuilder,
        private _viewCtrl: ViewController,
    ) {
        this.model = new QuestionChoice;

        this.form = this._fb.group({
            value: ['', Validators.required],
            sort_order: ['']
        });
    }

    /**
     * Update Model Data based on Form Input
     */
    updateModelDataFromForm() {
        this.model.question_choice_value = this.form.value.value;
        this.model.question_choice_sort_order = this.form.value.sort_order;
    }

    /**
     * Save form
     * @param major 
     */
    save() {
        this.updateModelDataFromForm();

        let data = { 'questionChoice': this.model };
        this._viewCtrl.dismiss(data);
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}