import { Component, OnInit } from '@angular/core';
import { AlertController, LoadingController, ToastController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';
//models
import { RoleGroup } from 'src/app/models/role.group';
//services
import { RoleGroupService } from 'src/app/services/logged-in/role.group.service';
import { CommonService } from 'src/app/services/common.service';
import { RoleGroupFormPage } from '../role-group-form/role-group-form.page';


@Component({
  selector: 'app-role-group-list',
  templateUrl: './role-group-list.page.html',
  styleUrls: ['./role-group-list.page.scss'],
})
export class RoleGroupListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public roleGroups: RoleGroup[];

  constructor(
    private router: Router,
    private commonService: CommonService,
    public roleGroupService: RoleGroupService,
    private _modalCtrl: ModalController,
    private _toastCtrl: ToastController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.loadData(this.currentPage);
  }

  /**
   * load role list
   * @param page 
   */
  loadData(page: number) {
    // Load list of role
    this.loading = true;
    this.roleGroupService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.roleGroups = response.json();
    },
      error => { },
      () => {
        this.loading = false;
      });
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.roleGroupService.list(this.currentPage).subscribe(response => {
      for (let role of response.json()) {
        this.roleGroups.push(role);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['role-group-view', model.role_group_uuid]);
  }

  /**
   * When its selected
   */
  roleListPage() {
    this.router.navigate(['role-list']);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: RoleGroupFormPage,
      componentProps: {
        model: new RoleGroup
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 

      if (data && data['refresh']) {
        this.loadData(1);//load first page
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
      component: RoleGroupFormPage,
      componentProps: {
        model: model,
        role_group_uuid: model.role_group_uuid
      }
    });
    modal.onDidDismiss().then(e => {
      let data = e.data; 
      
      if (data && data['refresh']) {
        this.loadData(1);//load first page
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
      header: 'Delete Role Group?',
      message: 'Are you sure you want to delete this Role Group?',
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
   * Delete confirmed
   * @param model 
   */
  async deleteConfirmed(model) {
    let loader = await this._loadingCtrl.create();
    loader.present();

    this.roleGroupService.delete(model.role_group_uuid).subscribe(jsonResp => {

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
      this.loadData(1);//load first page
    },
    error => { },
    () => {
      loader.dismiss();
    });
  }
}
