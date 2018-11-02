import { Component } from '@angular/core';
import { IonicPage, NavParams, ModalController, LoadingController, ToastController, AlertController } from 'ionic-angular';
// Models
import { Tag } from '../../../../models/tag';
import { Candidate } from '../../../../models/candidate';
// Services 
import { CandidateService } from '../../../../providers/logged-in/candidate.service';
import { TagService } from '../../../../providers/logged-in/tag.service';
import { CommonService } from '../../../../providers/common.service';


@IonicPage({
    name: 'tag-view',
    segment: 'tag-view/:tag_uuid',
    defaultHistory: [],
    priority: 'low'
})
@Component({
  selector: 'page-tag-view',
  templateUrl: 'tag-view.html'
})
export class TagViewPage {
  
  public segment: string = 'detail';

  public tag: Tag;
  public tag_uuid: string;

  public currentPage = 1;
  public totalPage = 0;
  public totalCandidates = 0;
  public loading:boolean = false;
  public noCandidates: boolean = false; 

  public candidates: Candidate[];

  constructor(
    params: NavParams,
    private commonService: CommonService,
    private _modalCtrl: ModalController,
    private _loadingCtrl: LoadingController,
    private _alertCtrl: AlertController,
    private _toastCtrl: ToastController,
    private tagService: TagService,
    private candidateService: CandidateService
  ) {
    this.tag = params.get('model');
    this.tag_uuid = params.get('tag_uuid');
  }

  ionViewDidLoad() {
    if(this.tag) { 
      this.loadCandidates(1);
    } else {
      this.loadData();
    }
  }

  /**
   * Load tag detail 
   */
  loadData() {
    
    let loader = this._loadingCtrl.create();
    loader.present();

    this.tagService.view(this.tag_uuid).subscribe(response => {
      loader.dismissAll();
      
      this.tag = response;

      this.loadCandidates(1);
    },
    error => {
      loader.dismissAll();
    });
  }

  /**
   * load agent list
   * @param page 
   */
  loadCandidates(page: number) {

    this.candidates = [];
    this.noCandidates = false; 

    // Load list of agent
    this.loading = true;

    this.candidateService.list(page, this.urlParams()).subscribe(response => {
      this.loading = false;
      
      this.currentPage = page;
      this.totalPage = response.headers.get('X-Pagination-Page-Count');
      this.totalCandidates = response.headers.get('X-Pagination-Total-Count');
      this.candidates = response.json();

      if(this.candidates.length == 0)
        this.noCandidates = true; 
    },
    error => {
      this.loading = false;
    });
  }

  /**
   * Infinite scroll functionality
   * @param infiniteScroll 
   */
  doInfinite(infiniteScroll) {

    if(this.currentPage == this.totalPage)
    {
        return infiniteScroll.complete();
    }

    this.currentPage++;

    this.candidateService.list(this.currentPage, this.urlParams()).subscribe(response => {
      for(let candidate of response) {
        this.candidates.push(candidate);
      }
      infiniteScroll.complete();
    });
  }

  /**
   * Filter parameter for api endpoint
   */
  urlParams() {
    return '&tag_uuid=' + this.tag.tag_uuid;    
  }

  /**
   * When its selected
   */
  rowSelected(model) {
    var modal = this._modalCtrl.create('candidate-view', {
      'model': model
    });
    modal.present();
  }

  /**
   * Delete Candidate
   * @param model 
   */
  deleteCandidate(model){
  
    let loader = this._loadingCtrl.create();
    loader.present();

    let confirm = this._alertCtrl.create({
      title: 'Delete Candidate?',
      message: 'Are you sure you want to delete this Candidate?',
      buttons: [
        {
          text: 'Yes',
          handler: () => {
            this.candidateService.delete(model.candidate_uuid).subscribe(jsonResp => {
              loader.dismissAll();
              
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
              this.loadCandidates(1);//load first page
            });
          }
        },
        {
          text: 'No',
          handler: () => {
            this.loadCandidates(1);//load first page
            loader.dismissAll();
          }
        }
      ]
    });
    confirm.present();
  }
}
