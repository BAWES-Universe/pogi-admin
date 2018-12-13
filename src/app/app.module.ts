import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule, APP_INITIALIZER } from '@angular/core';
import { IonicApp, IonicModule, IonicErrorHandler } from 'ionic-angular';
import { PathLocationStrategy, LocationStrategy } from '@angular/common';
import { HttpModule } from '@angular/http';
import { IonicStorageModule } from '@ionic/storage';
import { Geolocation } from '@ionic-native/geolocation';

import { MyApp } from './app.component';

import { CityPopularPage } from '../pages/logged-in/city/city-popular/city-popular';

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
import { CandidateService } from '../providers/logged-in/candidate.service';
import { TagService } from '../providers/logged-in/tag.service';
import { SchoolService } from '../providers/logged-in/school.service';
import { PaymentService } from '../providers/logged-in/payment.service';
import { StatisticService } from '../providers/logged-in/statistic.service';
import { EmployerService } from '../providers/logged-in/employer.service';
import { BenefitSuggestionService } from "../providers/logged-in/benefit.suggestion.service";
import { LanguageService } from '../providers/logged-in/language.service';
import { IndustryService } from '../providers/logged-in/industry.service';
import { JobPlaceholderService } from "../providers/logged-in/job.placeholder.service";
import { DegreeGroupService } from '../providers/logged-in/degree.group.service';
import { RoleService } from '../providers/logged-in/role.service';
import { RoleGroupService } from '../providers/logged-in/role.group.service';
import { EmployerPlaceholderService } from '../providers/logged-in/employer.placeholder.service';
import { ConclusionService } from '../providers/logged-in/conclusion.service';
import { InvoiceService } from '../providers/logged-in/invoice.service';
import { PromoCodeService } from "../providers/logged-in/promo.code.service";

// Error Handler using Sentry
import { SentryErrorHandler } from '../providers/sentry.errorhandler';

/**
 * Modules
 */
import { LoadingModalModule } from '../components/loading-modal/loading-modal.module';
import { MajorPageModule } from '../pages/logged-in/job/jobs/filters/pickers/major/major.module';
import { TagPageModule } from '../pages/logged-in/job/jobs/filters/pickers/tag/tag.module';
import { ApplicantFilterPageModule } from '../pages/logged-in/job/jobs/filters/filters.module';
import { CountryPageModule } from '../pages/logged-in/job/jobs/filters/pickers/country/country.module';
import { GenderPageModule } from '../pages/logged-in/job/jobs/filters/pickers/gender/gender.module';
import { TrackPageModule } from '../pages/logged-in/job/jobs/track/track.module';
import { LocationPageModule } from '../pages/logged-in/location/location.module';
import { UpdateAlertModule } from '../components/update-alert/update-alert.module';
import { CurrencyService } from '../providers/logged-in/currency.service';
import { CommonService } from '../providers/common.service';
import { EmployerAccessRequestService } from "../providers/logged-in/employer.access.request.service";

export function startupServiceFactory(authService: AuthService): Function {
  return () => authService.load();
}

@NgModule({
  declarations: [
    MyApp,
    CityPopularPage,
  ],
  imports: [
    HttpModule,
    BrowserModule,
    LoadingModalModule,
    MajorPageModule,
    TagPageModule,
    ApplicantFilterPageModule,
    CountryPageModule,
    GenderPageModule,
    TrackPageModule,
    UpdateAlertModule,
    // JobViewPageModule,
    LocationPageModule,
    IonicModule.forRoot(MyApp),
    IonicStorageModule.forRoot(),
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    CityPopularPage
  ],
  providers: [
    {
      // Provider for APP_INITIALIZER
      provide: APP_INITIALIZER,
      useFactory: startupServiceFactory,
      deps: [AuthService],
      multi: true
    },
    StatusBar,
    SplashScreen,
    Geolocation,
    // { provide: LocationStrategy, useClass: PathLocationStrategy },
    //{ provide: ErrorHandler, useClass: IonicErrorHandler },
    { provide: ErrorHandler, useClass: SentryErrorHandler },
    AuthService, // Handles all Authorization
    ConfigService, // Handles Environment-specific Variables
    CommonService,
    CityService,
    CountryService,
    AuthHttpService,
    MajorService,
    DegreeService,
    RoleService,
    RoleGroupService,
    AgentService,
    JobTypeService,
    JobService,
    QuestionService,
    CandidateService,
    TagService,
    SchoolService,
    PaymentService,
    StatisticService,
    EmployerService,
    BenefitSuggestionService,
    LanguageService,
    IndustryService,
    JobPlaceholderService,
    EmployerPlaceholderService,
    DegreeGroupService,
    ConclusionService,
    InvoiceService,
    PromoCodeService,
    CurrencyService,
    EmployerAccessRequestService
  ]
})
export class AppModule {}
