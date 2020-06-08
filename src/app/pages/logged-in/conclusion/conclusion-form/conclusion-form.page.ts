import { Component, OnInit, Input } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalController, LoadingController, AlertController } from '@ionic/angular';
// services
import { CommonService } from 'src/app/services/common.service';
import { ConclusionService } from 'src/app/services/logged-in/conclusion.service';
// models
import { Conclusion } from 'src/app/models/conclusion';
import { ConclusionTag } from 'src/app/models/conclusion.tag';
import { TagPage } from '../../filter/tag/tag.page';
import { Tag } from 'src/app/models/tag';


@Component({
  selector: 'app-conclusion-form',
  templateUrl: './conclusion-form.page.html',
  styleUrls: ['./conclusion-form.page.scss'],
})
export class ConclusionFormPage implements OnInit {

  public conclusion_uuid: string;

  public loading = false;
  public saving = false;

  @Input() model: Conclusion;

  public operation: string;

  public form: FormGroup;

  constructor(
    public route: ActivatedRoute,
    public _fb: FormBuilder,
    public _modalCtrl: ModalController,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public commonService: CommonService,
    public conclusionService: ConclusionService
  ) {
  }

  _initForm() {
    if (this.model && this.model.conclusion_uuid) { // Show Create Form
      this.operation = 'Update';
      this.form = this._fb.group({
        title: [this.model.conclusion_title, Validators.required],
        description: [this.model.conclusion_description, Validators.required],
        operator: [this.model.conclusion_operator, Validators.required]
      });
    } else {
      this.operation = 'Create';
      this.form = this._fb.group({
        title: ['', Validators.required],
        description: ['', Validators.required],
        operator: ['', Validators.required]
      });
    }
  }

  ngOnInit() { }

  ionViewDidEnter() {
    // Load the passed model if available
    // this.model = params.get('model');

    this.conclusion_uuid = this.route.snapshot.paramMap.get('conclusion_uuid');

    if (!this.model && this.conclusion_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;

    this.conclusionService.view(this.conclusion_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    });
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.conclusion_title = this.form.value.title;
    this.model.conclusion_description = this.form.value.description;
    this.model.conclusion_operator = this.form.value.operator;
  }

  /**
   * Close the page
   */
  close() {
    const data = {'refresh': false};
    this._modalCtrl.dismiss(data);
  }

  /**
   * Remove tag from tag list
   * @param conclusionTag
   */
  removeTag(conclusionTag) {
    const conclusionTags = [];

    for (const a of this.model.conclusionTags) {
      if (a.tag_uuid != conclusionTag.tag_uuid) {
        conclusionTags.push(a);
      }
    }

    this.model.conclusionTags = conclusionTags;
  }

  /**
   * Open pop up modal to select tag
   */
  async pickTag() {
    const mdl = await this._modalCtrl.create({
      component: TagPage,
      componentProps: {
        model: new Tag
      }
    });
    mdl.present();
    mdl.onDidDismiss().then(e => {
      this.form.markAsDirty();
      if (e.data && e.data.tag) {

        const model = new ConclusionTag;
        model.tag_uuid = e.data.tag.tag_uuid;
        model.tag = e.data.tag;

        if (!this.model.conclusionTags) {
          this.model.conclusionTags = [];
        }
        this.model.conclusionTags.push(model);
        // for (const tag of e.data.tag) {
        //   const model = new ConclusionTag;
        //   model.tag_uuid = tag.tag_uuid;
        //   model.tag = tag;
        //
        //   if (!this.model.conclusionTags) {
        //     this.model.conclusionTags = [];
        //   }
        //   this.model.conclusionTags.push(model);
        // }
      }
    });
  }

  /**
   * Save the model
   */
  async save() {
    this.saving = true;

    this.updateModelDataFromForm();
    let action;
    if (!this.model.conclusion_uuid) {
      // Create
      action = this.conclusionService.create(this.model);
    } else {
      // Update
      action = this.conclusionService.update(this.model);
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
      },
      error => {
      },
      () => {
        this.saving = false;
      });
  }
}
