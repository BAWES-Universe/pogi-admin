import { Component } from '@angular/core';
import { Geolocation } from '@ionic-native/geolocation';
import { Storage } from '@ionic/storage';
import { IonicPage, AlertController, LoadingController, ViewController } from 'ionic-angular';
//Services
import { JobService } from '../../../providers/logged-in/job.service';
import { AuthService } from '../../../providers/auth.service';

/**
 * Page to prompt for location permission to agent 
 */
@IonicPage({
    name: 'location',
    segment: 'location',
    defaultHistory: ['job-list'],
    priority: 'low'
})
@Component({
    selector: 'page-location',
    templateUrl: 'location.html'
})
export class LocationPage {

    constructor(
        public loadingCtrl: LoadingController,
        public alertCtrl: AlertController,
        public viewCtrl: ViewController,
        public jobService: JobService,
        public auth: AuthService,
        public storage: Storage,
        public geolocation: Geolocation,
    ) { }

    /**
     * Get location by 
     */
    getLocation() {
        let loading = this.loadingCtrl.create({
            content: "Searching Location ..."
        });
        loading.present();

        let locationOptions = { enableHighAccuracy: false, timeout: 5000, maximumAge: 1200 };

        this.geolocation.getCurrentPosition(locationOptions).then((resp) => {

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

        }).catch((error) => {
            this.storage.set('location-permission', false).then(value => {
                loading.dismiss();
                this.skip();
            });
        });
    }

    /**
     * Get location permission by ip address 
     */
    skip() 
    {
        let loading = this.loadingCtrl.create({
            content: "Getting Location By IP..."
        });
        loading.present();

        this.jobService.getLocationByIp().subscribe(result => {

            loading.dismiss();

            if (result.loc) 
            {
                this._setLocation(
                    result.loc.split(',')[0],
                    result.loc.split(',')[1]
                );
            } 
            else 
            {
                let prompt = this.alertCtrl.create({
                    message: "Error getting location",
                    buttons: ["Ok"]
                });
                prompt.present();
            }
        });
    }

    /**
     * Set location 
     * @param latitude 
     * @param longitude 
     */
    _setLocation(latitude, longitude) 
    {
        this.storage.set('location', {
            'latitude': latitude,
            'longitude': longitude
        });

        this.viewCtrl.dismiss({
            'latitude': latitude,
            'longitude': longitude
        });
    }
}
