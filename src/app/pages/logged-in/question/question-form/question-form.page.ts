import { Component, OnInit } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ModalController, AlertController, LoadingController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
// services
import { QuestionService } from 'src/app/services/logged-in/question.service';
import { CommonService } from 'src/app/services/common.service';
// models
import { Question } from 'src/app/models/question';
import { TagQuestion } from 'src/app/models/tag.question';
import { MajorQuestion } from 'src/app/models/major.question';
import { QuestionConclusion } from 'src/app/models/question.conclusion';
import { QuestionGender } from 'src/app/models/question.gender';
import { QuestionNationality } from 'src/app/models/question.nationality';
import { QuestionChoice } from 'src/app/models/question.choice';
// pages
import { QuestionMajorPage } from '../question-options/question-major/question-major.page';
import { QuestionConclusionPage } from '../question-options/question-conclusion/question-conclusion.page';
import { QuestionTagPage } from '../question-options/question-tag/question-tag.page';
import { QuestionGenderPage } from '../question-options/question-gender/question-gender.page';
import { QuestionNationalityPage } from '../question-options/question-nationality/question-nationality.page';
import { QuestionChoicePage } from '../question-choice/question-choice.page';


@Component({
  selector: 'app-question-form',
  templateUrl: './question-form.page.html',
  styleUrls: ['./question-form.page.scss'],
})
export class QuestionFormPage implements OnInit {

  public loading = false;
  public saving = false;
  public model: Question;
  public operation: string;
  public question_uuid: string;
  public form: FormGroup;

  constructor(
    public route: ActivatedRoute,
    public commonService: CommonService,
    public questionService: QuestionService,
    public _fb: FormBuilder,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() { }

  ionViewDidEnter() {
    // Load the passed model if available
    // this.model = params.get('model');

    this.question_uuid = this.route.snapshot.params.question_uuid;

    if (!this.model && this.question_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;

    this.questionService.view(this.question_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    });
  }

  _initForm() {
    if (this.model && this.model.question_uuid) { // Show Create Form
      this.operation = 'Update';
      this.form = this._fb.group({
        common_to_all: [this.model.question_common_to_all],
        hide_from_employer: [this.model.question_hide_from_employer],
        type: [this.model.question_type, Validators.required],
        text: [this.model.question_text, Validators.required],
        text_ar: [this.model.question_text_ar, Validators.required],
        file_maxsize: [this.model.question_file_maxsize],
        file_extensions: [this.model.question_file_extensions ? this.model.question_file_extensions : 'pdf,doc,docx,png,jpg'],
        sort_order: [this.model.question_sort_order]
      });
    } else {
      this.operation = 'Create';
      this.form = this._fb.group({
        required: [''],
        common_to_all: [false],
        hide_from_employer: [false],
        type: ['', Validators.required],
        text: ['', Validators.required],
        text_ar: ['', Validators.required],
        file_maxsize: [''],
        file_extensions: ['pdf,doc,docx,png,jpg'],
        sort_order: ['']
      });
    }
  }

  /**
   * Add tag to question
   */
  async addTag() {
    const mdl = await this._modalCtrl.create({
      component: QuestionTagPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      const data = e.data;

      if (data && data['tag']) {
        let exist = false;
        const tagQuestion = new TagQuestion;
        tagQuestion.tag_uuid = data['tag'].tag_uuid;
        tagQuestion.tag = data['tag'];

        if (!this.model.tagQuestions) {
          this.model.tagQuestions = [];
        }

        for (const i of this.model.tagQuestions) {
          if (i.tag_uuid == data['tag'].tag_uuid) {
            exist = true;
          }
        }

        if (!exist) {
          this.model.tagQuestions.push(tagQuestion);
        }
      }
    });
  }

  /**
   * Remove tag
   * @param tag_uuid string
   */
  removeTag(tag_uuid: string) {
    const tagQuestions: TagQuestion[] = [];
    for (const i of this.model.tagQuestions) {
      if (i.tag_uuid != tag_uuid) {
        tagQuestions.push(i);
      }
    }
    this.model.tagQuestions = tagQuestions;
  }

  /**
   * Add major to question
   */
  async addMajor() {
    const mdl = await this._modalCtrl.create({
      component: QuestionMajorPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      const data = e.data;

      if (data && data['major']) {
        let exist = false;
        const majorQuestion = new MajorQuestion;
        majorQuestion.major_uuid = data['major'].major_uuid;
        majorQuestion.major = data['major'];

        if (!this.model.majorQuestions) {
          this.model.majorQuestions = [];
        }

        for (const i of this.model.majorQuestions) {
          if (i.major_uuid == data['major'].major_uuid) {
            exist = true;
          }
        }
        if (!exist) {
          this.model.majorQuestions.push(majorQuestion);
        }
      }
    });
  }

  /**
   * Add conclusion to question
   */
  async addConclusion() {
    const mdl = await this._modalCtrl.create({
      component: QuestionConclusionPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      const data = e.data;

      if (data && data['conclusion']) {
        let exist = false;
        const model = new QuestionConclusion();
        model.conclusion_uuid = data['conclusion'].conclusion_uuid;
        model.conclusion = data['conclusion'];

        if (!this.model.questionConclusion) {
          this.model.questionConclusion = [];
        }

        for (const i of this.model.questionConclusion) {
          if (i.conclusion_uuid == data['conclusion'].conclusion_uuid) {
            exist = true;
          }
        }
        if (!exist) {
          this.model.questionConclusion.push(model);
        }
      }
    });
  }

  /**
   * Add gender to question
   */
  async addGender() {
    const mdl = await this._modalCtrl.create({
      component: QuestionGenderPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      const data = e.data;

      if (data && data['gender_title']) {
        let exist = false;
        const model = new QuestionGender();
        model.gender = data['id'];
        model.gender_title = data['gender_title'];

        if (!this.model.questionGender) {
          this.model.questionGender = [];
        }

        for (const i of this.model.questionGender) {
          if (i.gender == data['id']) {
            exist = true;
          }
        }
        if (!exist) {
          this.model.questionGender.push(model);
        }
      }
    });
  }

  /**
   * Add nationality to question
   */
  async addNationality() {
    const mdl = await this._modalCtrl.create({
      component: QuestionNationalityPage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      const data = e.data;

      let exist = false;
      if (data && data['country']) {
        const model = new QuestionNationality();
        model.country = data['country'];
        model.country_uuid = data['country'].country_uuid;

        if (!this.model.questionNationality) {
          this.model.questionNationality = [];
        }

        for (const i of this.model.questionNationality) {
          if (i.country_uuid == data['country'].country_uuid) {
            exist = true;
          }
        }
        if (!exist) {
          this.model.questionNationality.push(model);
        }
      }
    });
  }

  /**
   * Remove nationality
   * @param country_uuid string
   */
  removeNationality(country_uuid: string) {
    const model: QuestionNationality[] = [];
    for (const i of this.model.questionNationality) {
      if (i.country_uuid != country_uuid) {
        model.push(i);
      }
    }
    this.model.questionNationality = model;
  }

  /**
   * Remove gender
   * @param id string
   */
  removeGender(id: number) {
    const model: QuestionGender[] = [];
    for (const i of this.model.questionGender) {
      if (i.gender != id) {
        model.push(i);
      }
    }
    this.model.questionGender = model;
  }

  /**
   * Remove conclusion
   * @param uuid string
   */
  removeConclusion(uuid: string) {
    const model: QuestionConclusion[] = [];
    for (const i of this.model.questionConclusion) {
      if (i.conclusion_uuid != uuid) {
        model.push(i);
      }
    }
    this.model.questionConclusion = model;
  }

  /**
   * Remove major
   * @param major_uuid string
   */
  removeMajor(major_uuid: string) {
    const majorQuestions: MajorQuestion[] = [];
    for (const i of this.model.majorQuestions) {
      if (i.major_uuid != major_uuid) {
        majorQuestions.push(i);
      }
    }
    this.model.majorQuestions = majorQuestions;
  }

  /**
   * Add question choice to question
   */
  async addQuestionChoice() {
    const mdl = await this._modalCtrl.create({
      component: QuestionChoicePage
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      const data = e.data;

      if (data && data['questionChoice']) {

        if (!this.model.questionChoices) {
          this.model.questionChoices = [];
        }

        this.model.questionChoices.push(data['questionChoice']);
      }
    });
  }

  /**
   * Remove question choice by choice index
   * @param key number
   */
  removeQuestionChoice(key: number) {
    const questionChoices: QuestionChoice[] = [];
    for (const i in this.model.questionChoices) {
      if (parseInt(i) != key) {
        questionChoices.push(this.model.questionChoices[i]);
      }
    }
    this.model.questionChoices = questionChoices;
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.question_uuid = this.model.question_uuid;
    this.model.question_common_to_all = this.form.value.common_to_all ? 1 : 0;
    this.model.question_hide_from_employer = this.form.value.hide_from_employer ? 1 : 0;
    this.model.question_type = this.form.value.type;
    this.model.question_text = this.form.value.text;
    this.model.question_text_ar = this.form.value.text_ar;
    this.model.question_file_maxsize = this.form.value.file_maxsize;
    this.model.question_file_extensions = this.form.value.file_extensions;
    this.model.question_sort_order = this.form.value.sort_order;
  }

  /**
   * Close the page
   */
  close() {
    const data = {'refresh': false};
    this._modalCtrl.dismiss(data);
  }

  /**
   * Save the model
   */
  async save() {
    this.saving = true;

    this.updateModelDataFromForm();

    let action;

    if (!this.model.question_uuid) {
      // Create
      action = this.questionService.create(this.model);
    } else {
      // Update
      action = this.questionService.update(this.model);
    }

    action.subscribe(jsonResponse => {


      // On Success
        if (jsonResponse.operation == 'success') {
          // Close the page
          const data = {'refresh': true, 'model': jsonResponse.detail};
          this._modalCtrl.dismiss(data);
        }

      // On Failure
        if (jsonResponse.operation == 'error') {

          this._alertCtrl.create({
            message: this.commonService.errorMessage(jsonResponse.message),
            buttons: ['Ok']
          }).then(prompt => prompt.present());
        }
    }, error => { },
      () => {
        this.saving = false;
      }
    );
  }
}
