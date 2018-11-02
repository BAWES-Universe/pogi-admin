import { Component } from '@angular/core';
import { IonicPage, NavParams, LoadingController, AlertController, ToastController, ModalController } from 'ionic-angular';
// Models
import { RoleGroup } from '../../../../models/role.group';
import { Role } from '../../../../models/role';
// Service 
import { RoleGroupService } from '../../../../providers/logged-in/role.group.service';
import { RoleService } from '../../../../providers/logged-in/role.service';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'role-group-view',
    segment: 'role-group-view/:role_group_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-role-group-view',
  templateUrl: 'role-group-view.html'
})
export class RoleGroupViewPage {

  public loading:boolean = false;
  
  public role_group_uuid: string;

  public role_group: RoleGroup;

  constructor(
    params: NavParams, 
    public roleService: RoleService,
    private commonService: CommonService,
    public roleGroupService: RoleGroupService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {
    this.role_group = params.get('model');
    this.role_group_uuid = params.get('role_group_uuid');

    if(!this.role_group) 
      this.loadData();
  }

  loadData() {
    // Load list of role
    this.loading = true;
    this.roleGroupService.view(this.role_group_uuid).subscribe(response => {
      this.role_group = response;
    }, 
    error => {},
    () => {
      this.loading = false;
    });
  }

  /**
   * Open role detail page 
   */
  rowSelected(role) {
    let modal = this._modalCtrl.create('role-form', {
      model: role
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData();//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('role-form', {
      model: new Role(),
      role_group_uuid: this.role_group_uuid
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData();//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Edit role 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create('role-form', {
      model: model
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData();//load first page
        }
      }
    });
    modal.present();
  }

  /**
   * Delete role
   * @param model 
   */
  delete(model) {
    let loader = this._loadingCtrl.create();
    loader.present();
    let confirm = this._alertCtrl.create({
      title: 'Delete Role?',
      message: 'Are you sure you want to delete this Role?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.roleService.delete(model.role_uuid).subscribe(jsonResp => {

              if (jsonResp.operation == 'error') {
                let alert = this._alertCtrl.create({
                  title: 'Deletion Error!',
                  message: this.commonService.errorMessage(jsonResp.message),
                  buttons: ['OK']
                });
                alert.present();
              }

              if (jsonResp.operation == 'success') {
                let toast = this._toastCtrl.create({
                  message: jsonResp.message,
                  duration: 3000
                });
                toast.present();
              }
              this.loadData();//load first page
            },
                error1 => {},
                ()=>{loader.dismissAll();}
                );
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadData();//load first page
            loader.dismissAll();
          }
        }
      ]
    });
    confirm.present();
  }
}

