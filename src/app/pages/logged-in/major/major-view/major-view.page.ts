import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
//services
import { MajorService } from 'src/app/services/logged-in/major.service';
//models 
import { Major } from 'src/app/models/major';


@Component({
  selector: 'page-major-view',
  templateUrl: './major-view.page.html',
  styleUrls: ['./major-view.page.scss'],
})
export class MajorViewPage implements OnInit {

  public major: Major;

  public major_uuid: string;

  constructor(
    private route: ActivatedRoute,
    private majorService: MajorService,
    private loadingCtrl: LoadingController
  ) {
  }

  ngOnInit() { }

  ionViewDidEnter() { 
    //this.major = params.get('model');
    this.major_uuid = this.route.snapshot.paramMap.get('major_uuid');

    this.loadData();
  }

  /**
   * Load major details 
   */
  async loadData() {
    let loader = await this.loadingCtrl.create();
    loader.present();

    this.majorService.view(this.major_uuid).subscribe(data => {
      loader.dismiss();
      this.major = data;
    }, _ => {
      loader.dismiss();
    });
  }
}
