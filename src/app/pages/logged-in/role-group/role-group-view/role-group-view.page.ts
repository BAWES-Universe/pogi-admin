import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController, AlertController, ToastController, ModalController } from '@ionic/angular';
//models
import { RoleGroup } from 'src/app/models/role.group';
import { Role } from 'src/app/models/role';
//services
import { RoleService } from 'src/app/services/logged-in/role.service';
import { CommonService } from 'src/app/services/common.service';
import { RoleGroupService } from 'src/app/services/logged-in/role.group.service';
//page
import { RoleFormPage } from '../role-form/role-form.page';


@Component({
  selector: 'app-role-group-view',
  templateUrl: './role-group-view.page.html',
  styleUrls: ['./role-group-view.page.scss'],
})
export class RoleGroupViewPage implements OnInit {

  public loading: boolean = false;

  public role_group_uuid: string;

  public role_group: RoleGroup;

  constructor(
    public route: ActivatedRoute,
    public roleService: RoleService,
    public commonService: CommonService,
    public roleGroupService: RoleGroupService,
    public _loadingCtrl: LoadingController,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public _modalCtrl: ModalController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 

    //this.role_group = params.get('model');
    this.role_group_uuid = this.route.snapshot.paramMap.get('role_group_uuid');

    if (!this.role_group)
      this.loadData();
  }

  loadData() {
    // Load list of role
    this.loading = true;
    this.roleGroupService.view(this.role_group_uuid).subscribe(response => {
      this.role_group = response;
    },
      error => { },
      () => {
        this.loading = false;
      });
  }

  /**
   * Open role detail page 
   */
  async rowSelected(role) {
    let modal = await this._modalCtrl.create({
      component: RoleFormPage,
      componentProps: {
        model: role
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.loadData();//load first page
      }
    });
    modal.present();
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: RoleFormPage,
      componentProps: {
        model: new Role,
        role_group_uuid: this.role_group_uuid
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.loadData();//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit role 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: RoleFormPage,
      componentProps: {
        model: new Role,
        role_group_uuid: model.role_group_uuid
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 
      
      if (data && data['refresh']) {
        this.loadData();//load first page
      }
    });
    modal.present();
  }

  /**
   * Delete role
   * @param model 
   */
  async delete(model) {

    let confirm = await this._alertCtrl.create({
      header: 'Delete Role?',
      message: 'Are you sure you want to delete this Role?',
      buttons: [
        {
          text: 'Yes',
          handler: () => this.deleteConfirmed(model)
        },
        {
          text: 'No'
        }
      ]
    });
    confirm.present();
  }

  /**
   * on delete confirmed 
   * @param model 
   */
  async deleteConfirmed(model) {

    let loader = await this._loadingCtrl.create();
    loader.present();

    this.roleService.delete(model.role_uuid).subscribe(jsonResp => {

      if (jsonResp.operation == 'error') {
        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.message),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation == 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());
      }
      this.loadData();//load first page
    },
    err => { },
    () => {
      loader.dismiss();
    });
  }
}

