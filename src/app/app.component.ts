import { Component,OnInit, ViewChild } from '@angular/core';
import { Events, Nav, Platform } from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

//Pages
import { HomePage } from '../pages/logged-in/home/home';
import { LoginPage } from '../pages/start-pages/login/login';
import { QuestionListPage } from '../pages/logged-in/question/question-list/question-list';
import { CountryListPage } from '../pages/logged-in/country/country-list/country-list';
import { CityListPage } from '../pages/logged-in/city/city-list/city-list';
import { MajorListPage } from '../pages/logged-in/major/major-list/major-list';
import { DegreeListPage } from '../pages/logged-in/degree/degree-list/degree-list';
import { AgentListPage } from '../pages/logged-in/agent/agent-list/agent-list';
import { EmployerListPage } from '../pages/logged-in/employer/list/list';
import { JobTypeListPage } from '../pages/logged-in/job/job-type/job-type-list/job-type-list';
import { JobListPage } from '../pages/logged-in/job/jobs/list/list';
import { StudentListPage } from '../pages/logged-in/student/list/list';
import { TagListPage } from '../pages/logged-in/tag/tag-list/tag-list';
import { UniversityListPage } from '../pages/logged-in/university/list/list';
import { PaymentListPage } from "../pages/logged-in/payment/list/list";
import { LanguageListPage } from "../pages/logged-in/language/language-list/language-list";
import { BenefitSuggestionListPage } from "../pages/logged-in/benefit-suggestion/list/list";
import { StudentReportedListPage } from '../pages/logged-in/student-reported/student-reported-list/student-reported-list';
import { JobReportedListPage } from '../pages/logged-in/job-reported/job-reported-list/job-reported-list';
import { IndustryListPage } from '../pages/logged-in/industry/industry-list/industry-list';

//Service 
import { AuthService } from '../providers/auth.service';

@Component({
  templateUrl: 'app.html'
})
export class MyApp implements OnInit{
  @ViewChild(Nav) nav: Nav;

  rootPage;

  // pages: Array<{title: string, component: any}>;
  pages: any[];

  private isLogin = false; 

  constructor(
    public platform: Platform, 
    private _events: Events,
    public statusBar: StatusBar, 
    public splashScreen: SplashScreen,
    private _auth: AuthService
  ) {
    this.initializeApp();

    // used for an example of ngFor and navigation
    this.pages = [
      { 
        title: 'Dashboard', 
        menu: [
          { title: 'Stat', component: HomePage },
        ]
      },
      {
          title: 'Student', 
          menu: [
            { title: 'Student', component: StudentListPage },
            { title: 'Question', component: QuestionListPage },
            { title: 'Tag', component: TagListPage },
            { title: 'Degree', component: DegreeListPage },
            { title: 'Major', component: MajorListPage }
          ]
      },      
      { 
        title: 'Employer', 
        menu: [
          { title: 'Employer', component: EmployerListPage },
          { title: 'Agents', component: AgentListPage },
          { title: 'Job Type', component: JobTypeListPage },
          { title: 'Benefits Suggestion', component: BenefitSuggestionListPage },
          { title: 'Jobs', component: JobListPage },
          { title: 'Payment', component: PaymentListPage },
          { title: 'Industry', component: IndustryListPage },
        ]
      },      
      {
        title : 'Reported',
        menu: [
          { title: 'Student', component: StudentReportedListPage },
          { title: 'Job', component: JobReportedListPage },
        ]
      },
      {
        title : 'Region',
        menu: [
          { title: 'City', component: CityListPage },
          { title: 'Country', component: CountryListPage },
          { title: 'Language', component: LanguageListPage },
          { title: 'University', component: UniversityListPage },
        ]
      }
    ];

  } 

  initializeApp() {
    this.platform.ready().then(() => {
      // Okay, so the platform is ready and our plugins are available.
      // Here you can do any higher level native things you might need.
      this.statusBar.styleDefault();
      this.splashScreen.hide();

      // Initiate the access token request which determines login status.
      this._auth.getAccessToken();    
    });
  }

  openPage(page) {
    // Reset the content nav to have just this page
    // we wouldn't want the back button to show in this scenario
    this.nav.setRoot(page.component);
  }

  ngOnInit() {
    // On Login Event, set root to Internal app page
    this._events.subscribe('user:login', (userEventData) => {
      this.rootPage = HomePage; 
      this.isLogin = true;
    });

    // On Logout Event, set root to Login Page
    this._events.subscribe('user:logout', (logoutReason) => {
      this.rootPage = LoginPage;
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
