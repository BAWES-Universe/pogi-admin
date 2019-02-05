import { Component, OnInit } from '@angular/core';
import { AlertController, LoadingController, ModalController } from '@ionic/angular';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { Storage } from '@ionic/storage';
//services
import { AuthService } from 'src/app/services/auth.service';
import { JobService } from 'src/app/services/logged-in/job.service';


@Component({
  selector: 'page-location',
  templateUrl: './location.page.html',
  styleUrls: ['./location.page.scss'],
})
export class LocationPage implements OnInit {

  constructor(
    public loadingCtrl: LoadingController,
    public alertCtrl: AlertController,
    public modalCtrl: ModalController,
    public jobService: JobService,
    public auth: AuthService,
    public storage: Storage,
    public geolocation: Geolocation
  ) { }

  ngOnInit() { }

  /**
  * Get location by 
  */
  async getLocation() {
    let loading = await this.loadingCtrl.create({
      message: "Searching Location ..."
    });
    loading.present();

    let locationOptions = { enableHighAccuracy: false, timeout: 5000, maximumAge: 1200 };

    this.geolocation.getCurrentPosition(locationOptions).then(resp => {

      loading.dismiss();

      if (resp && resp.coords) {
        this.storage.set('location-permission', true).then(value => {
          this._setLocation(
            resp.coords.latitude,
            resp.coords.longitude
          );
        });
      }
      else {
        this.storage.set('location-permission', false).then(value => {
          this.skip();
        });
      }

    }).catch(error => {
      this.storage.set('location-permission', false).then(value => {
        loading.dismiss();
        this.skip();
      });
    });
  }

  /**
  * Get location permission by ip address 
  */
  async skip() {
    let loading = await this.loadingCtrl.create({
      message: "Getting Location By IP..."
    });
    loading.present();

    this.jobService.getLocationByIp().subscribe(result => {

      loading.dismiss();

      if (result.loc) {
        this._setLocation(
          result.loc.split(',')[0],
          result.loc.split(',')[1]
        );
      }
      else {
        this.alertCtrl.create({
          message: "Error getting location",
          buttons: ["Ok"]
        }).then(prompt => prompt.present());
      }
    });
  }

  /**
  * Set location 
  * @param latitude 
  * @param longitude 
  */
  _setLocation(latitude, longitude) {
    this.storage.set('location', {
      'latitude': latitude,
      'longitude': longitude
    });

    this.modalCtrl.dismiss({
      'latitude': latitude,
      'longitude': longitude
    });
  }
}
