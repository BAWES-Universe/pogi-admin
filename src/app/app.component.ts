import { Component,OnInit, ViewChild } from '@angular/core';
import { Events, Nav, Platform, MenuController } from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

//Service
import { AuthService } from '../providers/auth.service';

@Component({
  templateUrl: 'app.html'
})
export class MyApp implements OnInit {

  @ViewChild(Nav) nav: Nav;

  rootPage = 'home';

  // pages: Array<{title: string, component: any}>;
  pages: any[];

  private isLogin = false;
  
  public serviceWorker;

  constructor(
    public platform: Platform,
    private _events: Events,
    public statusBar: StatusBar,
    public splashScreen: SplashScreen,
    private menuCtrl: MenuController,
    private _auth: AuthService
  ) {
    this.initializeApp();

    // used for an example of ngFor and navigation
    this.pages = [
      {
        title: 'Dashboard',
        menu: [
          { title: 'Stat', component: 'home'},
        ]
      },
      {
        title: 'Profile Builder',
        menu: [
            { title: 'Question', component: 'question-list' },
            { title: 'Tag', component: 'tag-list' },
            { title: 'Conclusion', component: 'conclusion-list' }
        ]
      },
      {
        title : 'Recommendations from us',
        menu: [
            { title: 'Job Search Placeholder', component: 'job-placeholder-list'},
            { title: 'Employer Search Placeholder', component: 'employer-placeholder-list'},
            { title: 'Job Benefits Suggestions', component: 'benefit-suggestion-list' },
        ]
      },
      {
          title: 'Candidate',
          menu: [
            { title: 'Candidate', component: 'candidate-list' },
            { title: 'Degrees', component: 'degree-group-list' },
            { title: 'Major', component: 'major-list' }
          ]
      },
      {
        title: 'Employer',
        menu: [
          { title: 'Employer', component: 'employer-list' },
          { title: 'Employer Access Request', component: 'employer-access-request-list' },
          { title: 'Agents', component: 'agent-list' },
          { title: 'Job Type', component: 'job-type-list' },
          { title: 'Jobs', component: 'job-list' },
          { title: 'Role', component: 'role-group-list' },
          { title: 'Industry', component: 'industry-list' },
        ]
      },
      {
        title: 'Payment',
        menu: [
           { title: 'Promo Codes', component: 'promo-code-list' },
           { title: 'Payment', component: 'payment-list' },
           { title: 'Credit Cards', component: 'credit-card-list' },
           { title: 'Currencies', component: 'currency-list' },
        ]
      },
      {
        title : 'Reported',
        menu: [
          { title: 'Candidate', component: 'candidate-reported-list' },
          { title: 'Job', component: 'job-reported-list'},
        ]
      },
      {
        title : 'Region',
        menu: [
          { title: 'City', component: 'city-list' },
          { title: 'Country', component: 'country-list' },
          { title: 'Language', component: 'language-list'},
          { title: 'School', component: 'school-list' },
        ]
      }
    ];

    if (!this.platform.is('cordova')) { 
      // listen to the service worker promise in index.html to see if there has been a new update.
      // condition: the service-worker.js needs to have some kind of change - e.g. increment CACHE_VERSION.
      if (window['isUpdateAvailable']) {

        window['isUpdateAvailable']
          .then(reg => {

            if (reg) {
              this.serviceWorker = reg;
              // this.serviceWorker = reg; 
              //reg.waiting.postMessage('skipWaiting');
            }
          });
      }
    }
  }

  /**
   * When user select refresh on udpate available prompt 
   */
  onUpdateAlertRefresh() {

    if (!this.serviceWorker || !this.serviceWorker.waiting) {
      return this.serviceWorker = null; 
    }
      
    this.serviceWorker.waiting.postMessage('skipWaiting');

    // reload once when the new Service Worker starts activating
    window.location.reload();
  }

  /**
   * When user select close on udpate available prompt 
   */
  onUpdateAlertClose() {
    this.serviceWorker = false;
  }

  initializeApp() {
    this.platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      this.statusBar.styleDefault();
      this.splashScreen.hide();

      // Initiate the access token request which determines login status.
      this.isLogin = this._auth.getAccessToken();
    });
  }

  openPage(page) {
    // Reset the content nav to have just this page
    // we wouldn't want the back button to show in this scenario
    this.nav.setRoot(page.component);
  }

  ngOnInit() {

    /**
     * Display error page on http 500 error
     */
    this._events.subscribe('error:500', (userEventData) => {
      this.rootPage = 'error-500';
    });

    /**
     * Display error page on http 404 error
     */
    this._events.subscribe('error:404', (userEventData) => {
      this.rootPage = 'error-404';
    });

    // On Login Event, set root to Internal app page
    this._events.subscribe('user:login', (userEventData) => {
      this.rootPage = 'home';
      this.isLogin = true;
    });

    this._events.subscribe('internet:online', TokenSet => {
      this.nav.setRoot('home');
      this.menuCtrl.enable(true);
    });

    /**
     * Display error page when app got offline
     */
    this._events.subscribe('internet:offline', TokenSet => {
      this.nav.setRoot('no-internet');
      this.menuCtrl.enable(false);

      ///let popover = this.popoverCtrl.create(NoInternet);
      //popover.present();
    });

    // On Logout Event, set root to Login Page
    this._events.subscribe('user:logout', (logoutReason) => {
      this.rootPage = 'login';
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
    this._auth.logout('Logged out by admin');
  }
}
