import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//services
import { CommonService } from 'src/app/services/common.service';
import { MajorService } from 'src/app/services/logged-in/major.service';
//models 
import { Major } from 'src/app/models/major';


@Component({
  selector: 'app-major-form',
  templateUrl: './major-form.page.html',
  styleUrls: ['./major-form.page.scss'],
})
export class MajorFormPage implements OnInit {

  private loading: boolean = false;

  private major_uuid: string;

  @Input() model: Major;

  public operation: string;

  public form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public majorService: MajorService,
    private _fb: FormBuilder,
    private modalCtrl: ModalController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    //this.model = params.get('model');

    this.major_uuid = this.route.snapshot.paramMap.get('major_uuid');

    if (!this.model && this.major_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;

    this.majorService.view(this.major_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    });
  }

  _initForm() {
    if (this.model && this.model.major_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.major_name_en, Validators.required],
        name_ar: [this.model.major_name_en, Validators.required]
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
    this.model.major_name_en = this.form.value.name_en;
    this.model.major_name_ar = this.form.value.name_ar;
  }

  /**
   * Close the page
   */
  close() {
    let data = { 'refresh': false };
    this.modalCtrl.dismiss(data);
  }

  /**
   * Save the model
   */
  async save() {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    let action;
    if (!this.model.major_uuid) {
      // Create
      action = this.majorService.create(this.model);
    } else {
      // Update
      action = this.majorService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

      // On Success
      if (jsonResponse.operation == "success") {
        // Close the page
        let data = { 'refresh': true, 'model': jsonResponse.detail };
        this.modalCtrl.dismiss(data);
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
