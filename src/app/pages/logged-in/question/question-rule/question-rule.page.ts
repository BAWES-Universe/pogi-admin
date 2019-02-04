import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { AlertController, LoadingController, ModalController } from '@ionic/angular';
//services
import { CommonService } from 'src/app/services/common.service';
import { QuestionService } from 'src/app/services/logged-in/question.service';
//models 
import { Rule } from 'src/app/models/rule';
import { Question } from 'src/app/models/job';
import { QuestionTagPage } from '../question-options/question-tag/question-tag.page';


@Component({
  selector: 'app-question-rule',
  templateUrl: './question-rule.page.html',
  styleUrls: ['./question-rule.page.scss'],
})
export class QuestionRulePage implements OnInit {

  public comparison_operators = [];

  @Input() question: Question;
  @Input() model: Rule;

  public form: FormGroup;

  constructor(
    private _fb: FormBuilder,
    private _alertCtrl: AlertController,
    private _loadingCtrl: LoadingController,
    public _modalCtrl: ModalController,
    private commonService: CommonService,
    public questionService: QuestionService
  ) {

  }

  ngOnInit() {
    //this.model = navParams.get('rule');
    //this.question = navParams.get('question');

    this._initForm();
  }

  _initForm() {
    this.form = this._fb.group({
      tag_uuid: ['', Validators.required],
      tag: ['', Validators.required],//to display tag in form 
      comparison_operator: ['', Validators.required],
      comparison_value: ['', Validators.required]
    });

    if (this.question && this.question['question_type'] == '1') {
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
  async save() {
    this.updateModelDataFromForm();

    let loader = await this._loadingCtrl.create();
    loader.present();

    this.questionService.addRule(this.model).subscribe(result => {

      if (result.operation == 'success') {
        let data = { 'rule': result.rule };
        this._modalCtrl.dismiss(data);
      }

      if (result.operation == 'error') {

        this._alertCtrl.create({
          message: this.commonService.errorMessage(result.message),
          buttons: ["Ok"]
        }).then(prompt => prompt.present());
      }
    },
    err => { },
    () => {
      loader.dismiss();
    });
  }

  /**
   * Select tag 
   */
  async selectTag() {
    let mdl = await this._modalCtrl.create({
      component: QuestionTagPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      let data = e.data; 
      
      if (data && data['tag']) {
        this.form.controls.tag_uuid.setValue(data['tag'].tag_uuid);
        this.form.controls.tag.setValue(data['tag'].tag_name_en);
        this.model.tag = data['tag'];
      }
    });
  }

  /**
   * close the model
   */
  dismiss() {
    let data = {};
    this._modalCtrl.dismiss(data);
  }
}