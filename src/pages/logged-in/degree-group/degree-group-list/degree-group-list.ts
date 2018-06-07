import { Component } from '@angular/core';
import { NavController, ModalController, ToastController, AlertController, LoadingController } from 'ionic-angular';
// Pages
import { DegreeGroupViewPage } from '../degree-group-view/degree-group-view';
import { DegreeGroupFormPage } from '../degree-group-form/degree-group-form';
// Providers
import { DegreeGroupService } from '../../../../providers/logged-in/degree.group.service';
// Models
import { DegreeGroup } from '../../../../models/degree.group';

@Component({
  selector: 'page-degree-group-list',
  templateUrl: 'degree-group-list.html'
})
export class DegreeGroupListPage {

  public currentPage = 1;
  public totalPage = 0;
  public loading:boolean = false;

  public degreeGroups: DegreeGroup[];

  constructor(
    public navCtrl: NavController,
    public degreeGroupService: DegreeGroupService,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private _modalCtrl: ModalController
  ) {}

  ionViewDidLoad() {
    this.loadData(this.currentPage);
  }

  /**
   * load degree list
   * @param page 
   */
  loadData(page: number) {
    // Load list of degree
    this.loading = true;
    this.degreeGroupService.list(page).subscribe(response => {
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.degreeGroups = response.json();
    },
    error => {},
    () => {this.loading = false;}
    );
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

    this.degreeGroupService.list(this.currentPage).subscribe(response => {      
      for(let degree of response.json()) {
        this.degreeGroups.push(degree);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model){
    // Load Detail Page
    this.navCtrl.push(DegreeGroupViewPage, {
      'model': model
    });
  }

  /**
   * Loads the create page
   */
  create() {
    let modal = this._modalCtrl.create(DegreeGroupFormPage, {
      model: new DegreeGroup()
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
   * Edit degree 
   * @param model 
   */
  edit(model) {
    let modal = this._modalCtrl.create(DegreeGroupFormPage, {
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
