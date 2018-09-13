import { Component } from '@angular/core';
import { ViewController, ModalController, NavParams, LoadingController, AlertController, IonicPage} from 'ionic-angular';
// Forms
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
//models
import { Rule } from "../../../../models/rule";
import { Question } from '../../../../models/question';
//Services 
import { QuestionService } from '../../../../providers/logged-in/question.service';


@IonicPage({
    name: 'question-rule',
    segment: 'question-rule',
    defaultHistory: [],
    priority: 'low'
})

@Component({
    selector: 'page-question-rule',
    templateUrl: 'question-rule.html'
})
export class QuestionRulePage {

    public comparison_operators = [];

    public question: Question;
    public model: Rule;

    public form: FormGroup;

    constructor(
        private _fb: FormBuilder,
        public navParams: NavParams,
        private _alertCtrl: AlertController,
        private _loadingCtrl: LoadingController,
        private _viewCtrl: ViewController,
        public _modalCtrl: ModalController,
        public questionService: QuestionService
    ) {
        this.model = navParams.get('rule');
        this.question = navParams.get('question');

        this.form = this._fb.group({
            tag_uuid: ['', Validators.required],
            tag: ['', Validators.required],//to display tag in form 
            comparison_operator: ['', Validators.required],
            comparison_value: ['', Validators.required]
        });

        if(this.question.question_type == '1') {
            this.form.controls.comparison_operator.setValue('equals');
        }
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

        let loader = this._loadingCtrl.create();
        loader.present();

        this.questionService.addRule(this.model).subscribe(result => {

            if(result.operation == 'success') {
                let data = { 'rule': result.rule };
                this._viewCtrl.dismiss(data);
            }

            if(result.operation == 'error') {
                var html = '';

                for (let i in result.message) {
                    for (let j of result.message[i]) {
                        html += j + '<br />';
                    }
                }
                
                let prompt = this._alertCtrl.create({
                    message: html,
                    buttons: ["Ok"]
                });
                prompt.present();
            }
        },
        err => {},
        () => {
            loader.dismissAll();
        });
    }

    /**
     * Select tag 
     */
    selectTag() {
        let mdl = this._modalCtrl.create('question-tag');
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