import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule } from '@angular/core';
import { IonicApp, IonicErrorHandler, IonicModule } from 'ionic-angular';
import { HttpModule } from '@angular/http';
import { IonicStorageModule } from '@ionic/storage';

import { MyApp } from './app.component';
import { HomePage } from '../pages/logged-in/home/home';
import { LoginPage } from '../pages/start-pages/login/login';
import { ForgotPasswordPage } from '../pages/start-pages/forgot-password/forgot-password'
import { UpdatePasswordPage } from '../pages/start-pages/update-password/update-password'

import { CountryListPage } from '../pages/logged-in/country/country-list/country-list';
import { CountryViewPage } from '../pages/logged-in/country/country-view/country-view';

import { CityListPage } from '../pages/logged-in/city/city-list/city-list';
import { CityViewPage } from '../pages/logged-in/city/city-view/city-view';
import { CityFormPage } from '../pages/logged-in/city/city-form/city-form';

import { LanguageListPage } from '../pages/logged-in/language/language-list/language-list';
import { LanguageViewPage } from '../pages/logged-in/language/language-view/language-view';
import { LanguageFormPage } from '../pages/logged-in/language/language-form/language-form';

import { MajorListPage } from '../pages/logged-in/major/major-list/major-list';
import { MajorViewPage } from '../pages/logged-in/major/major-view/major-view';
import { MajorFormPage } from '../pages/logged-in/major/major-form/major-form';

import { DegreeListPage } from '../pages/logged-in/degree/degree-list/degree-list';
import { DegreeViewPage } from '../pages/logged-in/degree/degree-view/degree-view';
import { DegreeFormPage } from '../pages/logged-in/degree/degree-form/degree-form';

import { AgentListPage } from '../pages/logged-in/agent/agent-list/agent-list';
import { AgentViewPage } from '../pages/logged-in/agent/agent-view/agent-view';

import { EmployerListPage } from '../pages/logged-in/employer/list/list';
import { EmployerViewPage } from '../pages/logged-in/employer/view/view';

import { IndustryListPage } from '../pages/logged-in/industry/industry-list/industry-list';
import { IndustryViewPage } from '../pages/logged-in/industry/industry-view/industry-view';
import { IndustryFormPage } from '../pages/logged-in/industry/industry-form/industry-form';

import { JobTypeListPage } from '../pages/logged-in/job/job-type/job-type-list/job-type-list';
import { JobTypeViewPage } from '../pages/logged-in/job/job-type/job-type-view/job-type-view';
import { JobTypeFormPage } from '../pages/logged-in/job/job-type/job-type-form/job-type-form';

import { JobListPage } from '../pages/logged-in/job/jobs/list/list';
import { JobViewPage } from '../pages/logged-in/job/jobs/view/view';
import { JobReportedListPage } from '../pages/logged-in/job-reported/job-reported-list/job-reported-list';
import { JobReportedViewPage } from '../pages/logged-in/job-reported/job-reported-view/job-reported-view';

import { QuestionListPage } from '../pages/logged-in/question/question-list/question-list';
import { QuestionViewPage } from '../pages/logged-in/question/question-view/question-view';
import { QuestionFormPage } from '../pages/logged-in/question/question-form/question-form';
import { QuestionTagPage } from '../pages/logged-in/question/question-tag/question-tag';
import { QuestionMajorPage } from '../pages/logged-in/question/question-major/question-major';
import { QuestionChoicePage } from '../pages/logged-in/question/question-choice/question-choice';
import { QuestionRulePage } from '../pages/logged-in/question/question-rule/question-rule';

import { TagListPage } from '../pages/logged-in/tag/tag-list/tag-list';
import { TagViewPage } from '../pages/logged-in/tag/tag-view/tag-view';
import { TagFormPage } from '../pages/logged-in/tag/tag-form/tag-form';

import { StudentListPage } from '../pages/logged-in/student/list/list';
import { StudentViewPage } from '../pages/logged-in/student/view/view';
import { StudentReportedListPage } from '../pages/logged-in/student-reported/student-reported-list/student-reported-list';
import { StudentReportedViewPage } from '../pages/logged-in/student-reported/student-reported-view/student-reported-view';

import { UniversityListPage } from '../pages/logged-in/university/list/list';
import { UniversityViewPage } from '../pages/logged-in/university/view/view';
import { UniversityFormPage } from '../pages/logged-in/university/form/form';
import { UniversityGroupPage } from '../pages/logged-in/university/group/group';

import { PaymentViewPage } from "../pages/logged-in/payment/view/view";
import { PaymentListPage } from "../pages/logged-in/payment/list/list";

import { CityPage } from '../pages/logged-in/filter/city/city';
import { AgentPage } from '../pages/logged-in/filter/agent/agent';
import { EmployerPage } from '../pages/logged-in/filter/employer/employer';
import { JobPage } from '../pages/logged-in/filter/job/job';
import { UniversityPage } from '../pages/logged-in/filter/university/university';

import { BenefitSuggestionListPage } from '../pages/logged-in/benefit-suggestion/list/list';
import { BenefitSuggestionFormPage } from "../pages/logged-in/benefit-suggestion/form/form";
import { BenefitSuggestionViewPage } from "../pages/logged-in/benefit-suggestion/view/view";

import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';

// Providers / Services
import { AuthService } from '../providers/auth.service';
import { ConfigService } from '../providers/config.service';
import { AuthHttpService } from '../providers/logged-in/authhttp.service';
import { MajorService } from '../providers/logged-in/major.service';
import { DegreeService } from '../providers/logged-in/degree.service';
import { CityService } from '../providers/logged-in/city.service';
import { CountryService } from '../providers/logged-in/country.service';
import { AgentService } from '../providers/logged-in/agent.service';
import { JobTypeService } from '../providers/logged-in/job.type.service';
import { JobService } from '../providers/logged-in/job.service';
import { QuestionService } from '../providers/logged-in/question.service';
import { StudentService } from '../providers/logged-in/student.service';
import { TagService } from '../providers/logged-in/tag.service';
import { UniversityService } from '../providers/logged-in/university.service';
import { PaymentService } from '../providers/logged-in/payment.service';
import { StatisticService } from '../providers/logged-in/statistic.service';
import { EmployerService } from '../providers/logged-in/employer.service';
import { BenefitSuggestionService } from "../providers/logged-in/benefit.suggestion.service";
import { LanguageService } from '../providers/logged-in/language.service';
import { IndustryService } from '../providers/logged-in/industry.service';

/**
 * Modules
 */
import { EnvironmentsModule } from './environments/environments.module';
import { SelectSearchModule } from '../components/select-search/select-search.module';
import { LoadingModalModule } from '../components/loading-modal/loading-modal.module';

@NgModule({
  declarations: [
    MyApp,
    HomePage,
    LoginPage,
    ForgotPasswordPage,
    UpdatePasswordPage,
    CountryListPage,
    CountryViewPage,
    CityListPage,
    CityViewPage,
    CityFormPage,
    LanguageFormPage,
    LanguageListPage,
    LanguageViewPage,
    MajorListPage,
    MajorViewPage,
    MajorFormPage,
    DegreeListPage,
    DegreeViewPage,
    DegreeFormPage,
    AgentListPage,
    AgentViewPage,
    EmployerListPage,
    EmployerViewPage,
    JobTypeListPage,
    JobTypeViewPage,
    JobTypeFormPage,
    JobListPage,
    JobViewPage,
    QuestionListPage,
    QuestionViewPage,
    QuestionFormPage,
    StudentListPage,
    StudentViewPage,
    StudentReportedListPage,
    StudentReportedViewPage,
    TagListPage,
    TagViewPage,
    TagFormPage,
    QuestionTagPage,
    QuestionMajorPage,
    QuestionChoicePage,
    QuestionRulePage,
    UniversityListPage,
    UniversityViewPage,
    UniversityFormPage,
    UniversityGroupPage,
    PaymentListPage,
    PaymentViewPage,
    CityPage,
    AgentPage,
    EmployerPage, 
    JobPage,
    UniversityPage,
    IndustryListPage,
    IndustryViewPage,
    IndustryFormPage,
    BenefitSuggestionListPage,
    BenefitSuggestionViewPage,
    BenefitSuggestionFormPage,
    JobReportedListPage,
    JobReportedViewPage
  ],
  imports: [
    HttpModule,
    BrowserModule,
    EnvironmentsModule,
    SelectSearchModule,
    LoadingModalModule,
    IonicModule.forRoot(MyApp),
    IonicStorageModule.forRoot(),
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    HomePage,
    LoginPage,
    ForgotPasswordPage,
    UpdatePasswordPage,
    CountryListPage,
    CountryViewPage,
    CityListPage,
    CityViewPage,
    CityFormPage,
    LanguageFormPage,
    LanguageListPage,
    LanguageViewPage,
    MajorListPage,
    MajorViewPage,
    MajorFormPage,
    DegreeListPage,
    DegreeViewPage,
    DegreeFormPage,
    AgentListPage,
    AgentViewPage,
    EmployerListPage,
    EmployerViewPage,
    JobTypeListPage,
    JobTypeViewPage,
    JobTypeFormPage,
    JobListPage,
    JobViewPage,
    QuestionListPage,
    QuestionViewPage,
    QuestionFormPage,
    StudentListPage,
    StudentViewPage,    
    StudentReportedListPage,
    StudentReportedViewPage,
    TagListPage,
    TagViewPage,
    TagFormPage,
    QuestionTagPage,
    QuestionMajorPage,
    QuestionChoicePage,
    QuestionRulePage,
    UniversityListPage,
    UniversityViewPage,
    UniversityFormPage,
    UniversityGroupPage,
    PaymentListPage,
    PaymentViewPage,
    CityPage,
    AgentPage,
    EmployerPage, 
    JobPage,
    UniversityPage,
    IndustryListPage,
    IndustryViewPage,
    IndustryFormPage,
    BenefitSuggestionListPage,
    BenefitSuggestionViewPage,
    BenefitSuggestionFormPage,
    JobReportedListPage,
    JobReportedViewPage
  ],
  providers: [
    StatusBar,
    SplashScreen,
    {provide: ErrorHandler, useClass: IonicErrorHandler},
    AuthService, // Handles all Authorization
    ConfigService, // Handles Environment-specific Variables
    CityService,
    CountryService,
    AuthHttpService,
    MajorService,
    DegreeService,
    AgentService,
    JobTypeService,
    JobService,
    QuestionService,
    StudentService,
    TagService,
    UniversityService,
    PaymentService,
    StatisticService,
    EmployerService,
    BenefitSuggestionService,
    LanguageService,
    IndustryService
  ]
})
export class AppModule {}
