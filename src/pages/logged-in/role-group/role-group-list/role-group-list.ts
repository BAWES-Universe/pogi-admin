import { Component } from '@angular/core';
import {
    NavController,
    ModalController,
    IonicPage
} from 'ionic-angular';
// Providers
import { RoleGroupService } from '../../../../providers/logged-in/role.group.service';
// Models
import { RoleGroup } from '../../../../models/role.group';

@IonicPage({
    name: 'role-group-list',
    segment: 'role-group-list',
    defaultHistory: [],
    priority: 'low'
})

@Component({
  selector: 'page-role-group-list',
  templateUrl: 'role-group-list.html'
})
export class RoleGroupListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public roleGroups: RoleGroup[];

  constructor(
    public navCtrl: NavController,
    public roleGroupService: RoleGroupService,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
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
    error => {},
    () => {
      this.loading = false;
    });
  }

  /**
   * Infinite scoll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {    
    
    if(this.currentPage == this.totalPage)
    {
      return infiniteScroll.complete();
    }
    
    this.currentPage++;

    this.roleGroupService.list(this.currentPage).subscribe(response => {      
      for(let role of response.json()) {
        this.roleGroups.push(role);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push('role-group-view', {
      'model': model,
      'role_group_uuid': model.role_group_uuid
    });
  }

  /**
   * When its selected
   */
  roleListPage(){
    // Load Detail Page
    this.navCtrl.push('role-list');
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create('role-group-form', {
      model: new RoleGroup()
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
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
    let modal = this._modalCtrl.create('role-group-form', {
      model: model
    });
    // Refresh List if required
    modal.onDidDismiss(data => {
      if (data) {
        if (data.refresh) {
          this.loadData(1);//load first page
        }
      }
    });
    modal.present();
  }
}
