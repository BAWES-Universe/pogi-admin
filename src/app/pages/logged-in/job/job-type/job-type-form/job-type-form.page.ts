import { Component, OnInit, Input } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
//services
import { CommonService } from 'src/app/services/common.service';
import { JobTypeService } from 'src/app/services/logged-in/job.type.service';
//models
import { JobType } from 'src/app/models/job.type';


@Component({
  selector: 'app-job-type-form',
  templateUrl: './job-type-form.page.html',
  styleUrls: ['./job-type-form.page.scss'],
})
export class JobTypeFormPage implements OnInit {

  private job_type_uuid: string;

  private loading: boolean = false;

  @Input() model: JobType;

  public operation: string;

  public form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public jobTypeService: JobTypeService,
    private _fb: FormBuilder,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _modalCtrl: ModalController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    // Load the passed model if available
    //this.model = params.get('model');

    this.job_type_uuid = this.route.snapshot.paramMap.get('job_type_uuid');

    if (!this.model && this.job_type_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  /**
   * load job type detail 
   */
  loadData() {
    this.loading = true;

    this.jobTypeService.view(this.job_type_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    });
  }

  /**
   * initialize form 
   */
  _initForm() {
    if (this.model && this.model.job_type_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.job_type_name_en, Validators.required],
        name_ar: [this.model.job_type_name_en, Validators.required]
      });      
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
      });
    } 
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.job_type_name_en = this.form.value.name_en;
    this.model.job_type_name_ar = this.form.value.name_ar;
  }

  /**
   * Close the page
   */
  close() {
    let data = { 'refresh': false };
    this._modalCtrl.dismiss(data);
  }

  /**
   * Save the model
   */
  async save() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    let action;
    if (!this.model.job_type_uuid) {
      // Create
      action = this.jobTypeService.create(this.model);
    } else {
      // Update
      action = this.jobTypeService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

      // On Success
      if (jsonResponse.operation == "success") {
        // Close the page
        let data = { 'refresh': true, 'model': jsonResponse.detail };
        this._modalCtrl.dismiss(data);
      }

      // On Failure
      if (jsonResponse.operation == "error") {

        this._alertCtrl.create({
          message: this.commonService.errorMessage(jsonResponse.message),
          buttons: ["Ok"]
        }).then(prompt => prompt.present());
      }
    });
  }
}
