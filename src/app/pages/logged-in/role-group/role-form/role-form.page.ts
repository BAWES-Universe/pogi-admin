import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
//services
import { RoleService } from 'src/app/services/logged-in/role.service';
import { CommonService } from 'src/app/services/common.service';
import { RoleGroupService } from 'src/app/services/logged-in/role.group.service';
//models 
import { Role } from 'src/app/models/role';
import { RoleGroup } from 'src/app/models/role.group';


@Component({
  selector: 'app-role-form',
  templateUrl: './role-form.page.html',
  styleUrls: ['./role-form.page.scss'],
})
export class RoleFormPage implements OnInit {

  public loading: boolean = false;

  @Input() model: Role;

  @Input() role_group_uuid;

  public roleGroups: RoleGroup[];
  public operation: string;

  public form: FormGroup;

  constructor(
    public route: ActivatedRoute,
    public roleService: RoleService,
    public commonService: CommonService,
    public roleGroupService: RoleGroupService,
    public _fb: FormBuilder,
    public _loadingCtrl: LoadingController,
    public modalCtrl: ModalController,
    public _alertCtrl: AlertController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() {
    // Load the passed model if available
    //this.model = params.get('model');

    if(!this.model)
      this.model = new Role;

    if (this.role_group_uuid) {
      this.model.role_group_uuid = this.role_group_uuid;
    }

    this.model.role_uuid = this.route.snapshot.paramMap.get('role_uuid');
    
    if(this.model.role_uuid && this.model.role_uuid.length > 0)
      this.loadData();
    else 
      this._initForm(); 
  }

  loadData() {
    this.loading = true;

    this.roleService.view(this.model.role_uuid).subscribe(response => {
      this.loading = false;

      this.model = response;

      this._initForm();
    });
  }

  _initForm() {
    if (this.model && this.model.role_uuid) { // Show Create Form
      this.operation = "Update";
      this.form = this._fb.group({
        name_en: [this.model.role_name_en, Validators.required],
        name_ar: [this.model.role_name_en, Validators.required],
        desc_en: [this.model.role_name_en, Validators.required],
        desc_ar: [this.model.role_name_en, Validators.required],
        group_id: [this.model.role_group_uuid, Validators.required],
      });
    } else {
      this.operation = "Create";
      this.form = this._fb.group({
        name_en: ["", Validators.required],
        name_ar: ["", Validators.required],
        desc_en: ["", Validators.required],
        desc_ar: ["", Validators.required],
        group_id: [this.model.role_group_uuid, Validators.required],
      });
    } 

    if (!this.model.role_group_uuid) {
      this.loadGroupData(1);
    }
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    this.model.role_name_en = this.form.value.name_en;
    this.model.role_name_ar = this.form.value.name_ar;
    this.model.role_desc_en = this.form.value.desc_en;
    this.model.role_desc_ar = this.form.value.desc_ar;
    this.model.role_group_uuid = this.form.value.group_id;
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
    if (!this.model.role_uuid) {
      // Create
      action = this.roleService.create(this.model);
    } else {
      // Update
      action = this.roleService.update(this.model);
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

  /**
   * load role list
   * @param page
   */
  loadGroupData(page: number) {
    this.roleGroupService.list(page).subscribe(response => {
      this.roleGroups = response.json();
    });
  }
}
