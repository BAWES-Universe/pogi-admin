import { Component, OnInit, Input } from '@angular/core';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ModalController, LoadingController, AlertController } from '@ionic/angular';
//models
import { DegreeGroup } from 'src/app/models/degree.group';
//services
import { CommonService } from 'src/app/services/common.service';
import { DegreeGroupService } from 'src/app/services/logged-in/degree.group.service';


@Component({
  selector: 'page-degree-group-form',
  templateUrl: './degree-group-form.page.html',
  styleUrls: ['./degree-group-form.page.scss'],
})
export class DegreeGroupFormPage implements OnInit {

  @Input() model: DegreeGroup;

  public operation: string;

  public form: FormGroup;

  private degree_group_uuid: string;

  private loading: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public degreeGroupService: DegreeGroupService,
    private _fb: FormBuilder,
    private _modalCtrl: ModalController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    this.degree_group_uuid = this.route.snapshot.paramMap.get('degree_group_uuid');

    if (!this.model && this.degree_group_uuid) {
      this.loadData();
    } else {
      this._initForm();
    }
  }

  /**
   * load degree detail 
   */
  loadData() {
    this.loading = true;

    this.degreeGroupService.view(this.degree_group_uuid).subscribe(response => {
      this.loading = false;
      this.model = response;
    });
  }

  _initForm() {
    if (this.model && this.model.degree_group_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.degree_group_name_en, Validators.required],
        name_ar: [this.model.degree_group_name_en, Validators.required],
        sort_order: [this.model.degree_group_sort_order, Validators.required]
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
    this.model.degree_group_name_en = this.form.value.name_en;
    this.model.degree_group_name_ar = this.form.value.name_ar;
    this.model.degree_group_sort_order = this.form.value.sort_order;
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
    if (!this.model.degree_group_uuid) {
      // Create
      action = this.degreeGroupService.create(this.model);
    } else {
      // Update
      action = this.degreeGroupService.update(this.model);
    }

    action.subscribe(jsonResponse => {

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
