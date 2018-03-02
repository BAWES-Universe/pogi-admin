import { Component } from '@angular/core';
import { ViewController, ModalController, NavParams } from 'ionic-angular';
//Pages 
import { QuestionTagPage } from '../question-tag/question-tag';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
//models
import { Rule } from "../../../../models/rule";


@Component({
    selector: 'page-question-rule',
    templateUrl: 'question-rule.html'
})
export class QuestionRulePage {

    public model: Rule;

    public form: FormGroup;

    constructor(
        private _fb: FormBuilder,
        private _viewCtrl: ViewController,
        public navParams: NavParams,
        public _modalCtrl: ModalController
    ) {
        this.model = navParams.get('rule');

        this.form = this._fb.group({
            tag_uuid: ['', Validators.required],
            tag: ['', Validators.required],//to display tag in form 
            comparison_operator: ['', Validators.required],
            comparison_value: ['', Validators.required]
        });
    }

    /**
     * Update Model Data based on Form Input
     */
    updateModelDataFromForm() {
        this.model.tag_uuid = this.form.value.tag_uuid;
        this.model.rule_comparison_operator = this.form.value.comparison_operator;
        this.model.rule_comparison_value = this.form.value.comparison_value;
    }

    /**
     * Save form
     * @param major 
     */
    save() {
        this.updateModelDataFromForm();

        let data = { 'rule': this.model };
        this._viewCtrl.dismiss(data);
    }

    /**
     * Select tag 
     */
    selectTag() {
        let mdl = this._modalCtrl.create(QuestionTagPage);
		mdl.present();
		mdl.onDidDismiss(data => {
			if(data && data.tag) {
                this.form.controls.tag_uuid.setValue(data.tag.tag_uuid);
                this.form.controls.tag.setValue(data.tag.tag_name_en);
                this.model.tag = data.tag;
			}
			console.log("Data =>", data);
		});
    }

    /**
     * close the model
     */
    dismiss() {
        let data = {};
        this._viewCtrl.dismiss(data);
    }
}