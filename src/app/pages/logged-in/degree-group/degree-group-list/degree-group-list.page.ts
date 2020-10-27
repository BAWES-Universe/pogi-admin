import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { PreLoad } from 'src/app/util/preLoad';
//models
import { DegreeGroup } from 'src/app/models/degree.group';
//services
import { DegreeGroupService } from 'src/app/services/logged-in/degree.group.service';
import { DegreeGroupFormPage } from '../degree-group-form/degree-group-form.page';


@Component({
  selector: 'app-degree-group-list',
  templateUrl: './degree-group-list.page.html',
  styleUrls: ['./degree-group-list.page.scss'],
})
@PreLoad('DegreeGroupViewPage')
@PreLoad('DegreeGroupFormPage')
@PreLoad('DegreeFormPage')
export class DegreeGroupListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading: boolean = false;

  public degreeGroups: DegreeGroup[];

  constructor(
    public router: Router,
    public degreeGroupService: DegreeGroupService,
    public _modalCtrl: ModalController
  ) { }

  ngOnInit() {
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
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.degreeGroups = response.json();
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

    this.loading = true;

    if (this.currentPage == this.totalPage) {
      return infiniteScroll.target.complete();
    }

    this.currentPage++;

    this.degreeGroupService.list(this.currentPage).subscribe(response => {
      for (let degree of response.json()) {
        this.degreeGroups.push(degree);
      }
      infiniteScroll.target.complete();

      this.loading = false;
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    // Load Detail Page
    this.router.navigate(['degree-group-view', model.degree_group_uuid]);
  }

  /**
   * Loads the create page
   */
  async create() {
    let modal = await this._modalCtrl.create({
      component: DegreeGroupFormPage,
      componentProps: {
        model: new DegreeGroup
      }
    });
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }

  /**
   * Edit degree 
   * @param model 
   */
  async edit(model) {
    let modal = await this._modalCtrl.create({
      component: DegreeGroupFormPage,
      componentProps: {
        model: model,
        degree_group_uuid: model.degree_group_uuid
      }
    });
    modal.onDidDismiss().then(e => {
      if (e.data && e.data.refresh) {
        this.loadData(1);//load first page
      }
    });
    modal.present();
  }
}
