import { Component, OnInit, Input } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
//services
import { CommonService } from 'src/app/services/common.service';
import { RoleGroupService } from 'src/app/services/logged-in/role.group.service';
//models 
import { RoleGroup } from 'src/app/models/role.group';


@Component({
  selector: 'app-role-group-form',
  templateUrl: './role-group-form.page.html',
  styleUrls: ['./role-group-form.page.scss'],
})
export class RoleGroupFormPage implements OnInit {

  private loading: boolean = false;

  private role_group_uuid: string;

  @Input() model: RoleGroup;

  public operation: string;

  public form: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private commonService: CommonService,
    public roleGroupService: RoleGroupService,
    private _fb: FormBuilder,
    private modalCtrl: ModalController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    this.role_group_uuid = this.route.snapshot.params.role_group_uuid;

    if (!this.model && this.role_group_uuid) {
      this.loadData();
    } else {
      this.model = new RoleGroup();
      this._initForm();
    }
  }

  /**
   * Load role group detail 
   */
  loadData() {
    this.loading = true;

    this.roleGroupService.view(this.role_group_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    });
  }

  _initForm() {
    // Load the passed model if available
    //this.model = params.get('model');

    // Init Form
    if (this.model && this.model.role_group_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.role_group_name_en, Validators.required],
        name_ar: [this.model.role_group_name_en, Validators.required],
        desc_en: [this.model.role_group_desc_en, Validators.required],
        desc_ar: [this.model.role_group_desc_ar, Validators.required],
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        desc_en: ["", Validators.required],
        desc_ar: ["", Validators.required],
      });
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.role_group_name_en = this.form.value.name_en;
    this.model.role_group_name_ar = this.form.value.name_ar;
    this.model.role_group_desc_en = this.form.value.desc_en;
    this.model.role_group_desc_ar = this.form.value.desc_ar;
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
    if (!this.model.role_group_uuid) {
      // Create
      action = this.roleGroupService.create(this.model);
    } else {
      // Update
      action = this.roleGroupService.update(this.model);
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
