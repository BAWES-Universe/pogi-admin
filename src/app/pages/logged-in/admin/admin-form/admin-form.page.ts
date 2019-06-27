import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Admin} from '../../../../models/admin';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonService} from '../../../../services/common.service';
import {CountryService} from '../../../../services/logged-in/country.service';
import {AlertController, LoadingController, ModalController, NavController} from '@ionic/angular';
import {AdminService} from '../../../../services/logged-in/admin.service';

@Component({
  selector: 'pogi-admin-form',
  templateUrl: './admin-form.page.html',
  styleUrls: ['./admin-form.page.scss'],
})
export class AdminFormPage implements OnInit {

  public loading = false;

  public admin_uuid = null;

  public model: Admin;
  public operation: string;

  public form: FormGroup;
  constructor(
      public route: ActivatedRoute,
      public adminService: AdminService,
      public commonService: CommonService,
      public _fb: FormBuilder,
      public _loadingCtrl: LoadingController,
      public _alertCtrl: AlertController,
      public navCtrl: NavController
  ) { }

  ngOnInit() {
    this.admin_uuid = this.route.snapshot.params.admin_uuid;

    if (this.admin_uuid && !this.model) {
      this.loadData();
    } else {
      this.initForm();
    }
  }

  initForm() {
    if (this.model && this.model.admin_uuid) { // Show Create Form
      this.operation = 'Update';
      this.form = this._fb.group({
        username: [this.model.username, Validators.required],
        email: [this.model.email, Validators.required],
        password: [this.model.password_hash, Validators.required],
      });
    } else {
      this.operation = 'Create';
      this.form = this._fb.group({
        username: ['', Validators.required],
        email: ['', Validators.required],
        password: ['', Validators.required],
      });
    }
  }

  loadData() {
    this.loading = true;

    this.adminService.detail(this.admin_uuid).subscribe(data => {
      this.loading = false;

      this.model = data;

      this.initForm();
    }, _ => {
      this.loading = false;
    });
  }

  /**
   * Update Model Data based on Form Input
   */
  updateModelDataFromForm() {
    if (!this.model) {
      this.model = new Admin();
    }
    this.model.username = this.form.value.username;
    this.model.email = this.form.value.email;
    this.model.password_hash = this.form.value.password;
  }


  /**
   * Save the model
   */
  async save() {
    const loader = await this._loadingCtrl.create();
    loader.present();

    this.updateModelDataFromForm();

    let action;
    if (!this.model.admin_uuid) {
      // Create
      action = this.adminService.create(this.model);
    } else {
      // Update
      action = this.adminService.update(this.model);
    }

    action.subscribe(jsonResponse => {
      loader.dismiss();

      // On Success
      if (jsonResponse.operation == 'success') {
        this.navCtrl.navigateBack('admin-list');
      }

      // On Failure
      if (jsonResponse.operation == 'error') {

        this._alertCtrl.create({
          message: this.commonService.errorMessage(jsonResponse.message),
          buttons: ['Ok']
        }).then(prompt => prompt.present());
      }
    }, _ => {
      loader.dismiss();
    });
  }
}
