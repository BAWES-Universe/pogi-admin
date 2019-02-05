import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//models
import { Industry } from 'src/app/models/industry';
//services
import { CommonService } from 'src/app/services/common.service';
import { IndustryService } from 'src/app/services/logged-in/industry.service';


@Component({
  selector: 'app-industry-form',
  templateUrl: './industry-form.page.html',
  styleUrls: ['./industry-form.page.scss'],
})
export class IndustryFormPage implements OnInit {

  private loading: boolean = false;

  private industry_uuid: string;

  @Input() model: Industry;

  public operation: string;

  public form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public industryService: IndustryService,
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
    this.industry_uuid = this.route.snapshot.params.industry_uuid;

    if (!this.model && this.industry_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;

    this.industryService.view(this.industry_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    })
  }

  /**
   * initialize form 
   */
  _initForm() {
    if (this.model && this.model.industry_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.industry_name_en, Validators.required],
        name_ar: [this.model.industry_name_en, Validators.required],
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        icon: ["", Validators.required],
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.industry_name_en = this.form.value.name_en;
    this.model.industry_name_ar = this.form.value.name_ar;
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
    if (!this.model.industry_uuid) {
      // Create
      action = this.industryService.create(this.model);
    } else {
      // Update
      action = this.industryService.update(this.model);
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
    },
    error => { },
    () => {
      loader.dismiss();
    });
  }
}
