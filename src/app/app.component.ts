import { Component, ApplicationRef } from '@angular/core';

import { Platform, MenuController, Events } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { Router } from '@angular/router';

import { AuthService } from './services/auth.service';
import { SwUpdate } from '@angular/service-worker';
import { concat, interval } from 'rxjs';
import { first } from 'rxjs/operators';
import { environment } from 'src/environments/environment';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html'
})
export class AppComponent {

  public isLogin = false;

  public updatesAvailable;

  public pages = [];

  constructor(
    public router: Router,
    public platform: Platform,
    public splashScreen: SplashScreen,
    public statusBar: StatusBar,
    public _events: Events,
    public menuCtrl: MenuController,
    public _auth: AuthService,
    public updates: SwUpdate,
    public appRef: ApplicationRef
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then(() => {
      this.statusBar.styleDefault();
      this.splashScreen.hide();
    });

    // used for an example of ngFor and navigation
    this.pages = [
      {
        title: 'Dashboard',
        menu: [
          { title: 'Stat', component: '/home'},
          { title: 'Admin', component: '/admin-list'},
          { title: 'Image Errors', component: '/image-error'},
        ]
      },
      {
        title: 'Profile Builder',
        menu: [
            { title: 'Question', component: '/question-list' },
            { title: 'Tag', component: '/tag-list' },
            { title: 'Conclusion', component: '/conclusion-list' }
        ]
      },
      {
        title : 'Recommendations from us',
        menu: [
           // { title: 'Job Search Placeholder', component: '/job-placeholder-list'},
           // { title: 'Employer Search Placeholder', component: '/employer-placeholder-list'},
            { title: 'Job Benefits Suggestions', component: '/benefit-suggestion-list' },
        ]
      },
      {
          title: 'Candidate',
          menu: [
            { title: 'Candidate', component: '/candidate-list' },
            { title: 'Degrees', component: '/degree-group-list' },
            { title: 'Major', component: '/major-list' },
            { title: 'Conversations', component: '/conversation-list' }
          ]
      },
      {
        title: 'Employer',
        menu: [
          { title: 'Employer', component: '/employer-list' },
          { title: 'Pending Employer Access Request', component: '/access-request-list' },
          { title: 'Agents', component: '/agent-list' },
          { title: 'Job Type', component: '/job-type-list' },
          { title: 'Jobs', component: '/job-list' },
          { title: 'Role', component: '/role-group-list' },
          { title: 'Industry', component: '/industry-list' },
        ]
      },
      {
        title: 'Payment',
        menu: [
           { title: 'Promo Codes', component: '/promo-code-list' },
           { title: 'Payment', component: '/payment-list' },
           { title: 'Credit Cards', component: '/card-list' },
           { title: 'Currencies', component: '/currency-list' },
        ]
      },
      {
        title : 'Reported',
        menu: [
          { title: 'Candidate', component: '/candidate-reported-list' },
          { title: 'Job', component: '/job-reported-list'},
        ]
      },
      {
        title: 'Region',
        menu: [
          {title: 'City', component: '/city-list'},
          {title: 'Country', component: '/country-list'},
          {title: 'Language', component: '/language-list'},
          {title: 'School', component: '/school-list'},
        ]
      },
      {
        title: 'Analytics',
        menu: [
          {title: 'Job View', component: '/job-view-list'},
          {title: 'Job Impression', component: '/job-impression-list'},
          {title: 'Source View', component: '/source-view-list'},
          {title: 'Source Impression', component: '/source-impression-list'},
        ]
      }
    ];


    // service worker watcher

    if (!this.platform.is('cordova')) {

      if ('serviceWorker' in navigator && environment.serviceWorker) {

        navigator.serviceWorker.register('./ngsw-worker.js');

        // Allow the app to stabilize first, before starting polling for updates with `interval()`.
        //const appIsStable$ = this.appRef.isStable.pipe(first(isStable => isStable === true));
        const updateInterval$ = interval(60 * 1000);// every minute
        //const updateIntervalOnceAppIsStable$ = concat(appIsStable$, updateInterval$);

        updateInterval$.subscribe(() => {
          if (this.updates.isEnabled) {
            this.updates.checkForUpdate().then(value => {
              //console.log('cheked for update available', value);
            });
          }
        });

        this.updates.available.subscribe(() => {
          this.updatesAvailable = true;
        });

        this.updates.activated.subscribe(() => {
          this.updatesAvailable = false;
        }, reason => {
          console.error('service worker update activation failed', reason);
        });
      }
    }

    // Initiate the access token request which determines login status.
    this.isLogin = this._auth.getAccessToken();
  }

  /**
   * When user select refresh on udpate available prompt
   */
  onUpdateAlertRefresh() {

    if (!this.updatesAvailable) {
      return this.updatesAvailable = null;
    }

    this.updates.activateUpdate().then(() => document.location.reload());
  }

  /**
   * When user select close on udpate available prompt
   */
  onUpdateAlertClose() {
    this.updatesAvailable = false;
  }

  /**
   * open page
   * @param page
   */
  openPage(page) {
    // Reset the content nav to have just this page
    // we wouldn't want the back button to show in this scenario
    this.router.navigate([page.component]);
  }

  ngOnInit() {

    /**
     * Display error page on http 500 error
     */
    this._events.subscribe('error:500', (userEventData) => {
      this.router.navigate(['server-error']);
    });

    /**
     * Display error page on http 404 error
     */
    this._events.subscribe('error:404', (userEventData) => {
      this.router.navigate(['not-found']);
    });

    // On Login Event, set root to Internal app page
    this._events.subscribe('user:login', _ => {
      this.router.navigate(['home']);
      this.isLogin = true;
    });

    this._events.subscribe('internet:online', _ => {
      this.router.navigate(['home']);
      this._events.publish('menu:toggle', true );
    });

    /**
     * Display error page when app got offline
     */
    this._events.subscribe('internet:offline', _ => {
      this.router.navigate(['no-internet']);
      this._events.publish('menu:toggle', false );

      ///let popover = this.popoverCtrl.create(NoInternet);
      //popover.present();
    });

    // On Logout Event, set root to Login Page
    this._events.subscribe('user:logout', (logoutReason) => {
      this.router.navigate(['login']);
      this.isLogin = false;
      // Show Message explaining logout reason if there's one set
      if(logoutReason){
        console.log(logoutReason);
      }
    });
  }

  /**
   * logout from system
   */
  logout()
  {
    this.menuCtrl.close();
    this._auth.logout('Logged out by admin');
  }
}
