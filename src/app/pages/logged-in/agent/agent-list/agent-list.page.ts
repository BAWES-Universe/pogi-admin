import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PreLoad } from 'src/app/util/preLoad';
import { AlertController, ToastController } from '@ionic/angular';
import { environment } from 'src/environments/environment';
// models
import { Agent } from 'src/app/models/agent';
// services
import { AgentService } from 'src/app/services/logged-in/agent.service';
import { CommonService } from '../../../../services/common.service';
import { ImageErrorService } from 'src/app/services/logged-in/image-error.service';


@Component({
  selector: 'page-agent-list',
  templateUrl: './agent-list.page.html',
  styleUrls: ['./agent-list.page.scss'],
})
@PreLoad('AgentViewPage')
export class AgentListPage implements OnInit {

  public currentPage = 1;
  public totalPage = 0;
  public loading = false;
  public agents: Agent[];

  public filterParams = {
    name: null,
    contact_no: null,
    email: null,
    deleted: null
  };

  public cloudinaryUrl = environment.cloudinaryUrl;

  constructor(
    public router: Router,
    public _alertCtrl: AlertController,
    public _toastCtrl: ToastController,
    public agentService: AgentService,
    public imageErrorService: ImageErrorService,
    public commonService: CommonService
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.loadData(this.currentPage);
  }

  /**
   * load agent list
   * @param page
   */
  loadData(page: number) {

    this.agents = [];

    // Load list of agent
    this.loading = true;
    this.agentService.list(page, this.urlParams()).subscribe(response => {
      this.currentPage = page;
      this.totalPage = parseInt(response.headers.get('X-Pagination-Page-Count'));
      this.agents = response.json();
    },
      error => { },
      () => {
        this.loading = false;
      });
  }

  /**
   * Reset filter
   */
  resetFilter() {
    this.filterParams = {
      name: null,
      contact_no: null,
      email: null,
      deleted: null
    };
    this.loadData(1);
  }


  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    let url = '';

    if (this.filterParams.name) {
      url += '&name=' + encodeURIComponent(this.filterParams.name);
    }

    if (this.filterParams.contact_no) {
      url += '&contact_no=' + encodeURIComponent(this.filterParams.contact_no);
    }

    if (this.filterParams.email) {
      url += '&email=' + encodeURIComponent(this.filterParams.email);
    }

    if (this.filterParams.deleted) {
      url += '&deleted=' + encodeURIComponent(this.filterParams.deleted);
    }

    return url;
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

    this.loading = true;

    this.agentService.list(this.currentPage, this.urlParams()).subscribe(response => {

      this.loading = false;

      for (const agent of response.json()) {
        this.agents.push(agent);
      }
      infiniteScroll.target.complete();
    });
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    this.router.navigate(['agent-view', model.agent_uuid]);
  }

  /**
   * Delete Agent
   * @param model
   */
  async delete(model) {

    const confirm = await this._alertCtrl.create({
      header: 'Delete Agent?',
      message: 'Are you sure you want to delete this Agent?',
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

    this.loading = true;

    this.agentService.delete(model.agent_uuid).subscribe(jsonResp => {
      this.loading = false;

      if (jsonResp.operation === 'error') {

        this._alertCtrl.create({
          header: 'Deletion Error!',
          message: this.commonService.errorMessage(jsonResp.message),
          buttons: ['OK']
        }).then(alert => alert.present());
      }

      if (jsonResp.operation === 'success') {
        this._toastCtrl.create({
          message: jsonResp.message,
          duration: 3000
        }).then(toast => toast.present());
      }
      this.agents = [];
      this.loadData(1);
    }, _ => {
      this.loading = false;
    });
  }

  onImageLoadError(agent) {

    this.imageErrorService.create(
      agent.agent_uuid,
      agent.profile_photo,
      'agent'
    );

    agent.profile_photo = null;
  }
}

