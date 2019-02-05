import { Component, OnInit } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//models
import { Degree } from 'src/app/models/degree';
//services
import { DegreeService } from 'src/app/services/logged-in/degree.service';
import { CommonService } from 'src/app/services/common.service';


@Component({
  selector: 'app-degree-form',
  templateUrl: './degree-form.page.html',
  styleUrls: ['./degree-form.page.scss'],
})
export class DegreeFormPage implements OnInit {

  private loading: boolean = false;

  private degree_uuid: string;

  public model: Degree;
  public operation: string;

  public form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public degreeService: DegreeService,
    private _fb: FormBuilder,
    private _loadingCtrl: LoadingController,
    private modalCtrl: ModalController,
    private _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    // Load the passed model if available
    //this.model = params.get('model');

    this.degree_uuid = this.route.snapshot.paramMap.get('degree_uuid');

    if (this.degree_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  loadData() {
    this.loading = true;

    this.degreeService.view(this.degree_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;
    });
  }

  _initForm() {
    if (this.model && this.model.degree_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.degree_name_en, Validators.required],
        name_ar: [this.model.degree_name_en, Validators.required],
        sort_order: [this.model.degree_sort_order, Validators.required]
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        sort_order: ["", Validators.required]
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.degree_name_en = this.form.value.name_en;
    this.model.degree_name_ar = this.form.value.name_ar;
    this.model.degree_sort_order = this.form.value.sort_order;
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
    if (!this.model.degree_uuid) {
      // Create
      action = this.degreeService.create(this.model);
    } else {
      // Update
      action = this.degreeService.update(this.model);
    }

    action.subscribe(jsonResponse => {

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
    },
      error => { },
      () => {
        loader.dismiss();
      });
  }
}
