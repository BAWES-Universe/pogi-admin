import { NgModule, ErrorHandler, APP_INITIALIZER, Injector } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
// import { Geolocation } from '@ionic-native/geolocation';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { IonicStorageModule } from '@ionic/storage';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { AuthService } from './services/auth.service';

// Error Handler using Sentry
import { SentryErrorHandler } from './services/sentry.errorhandler';

/**
 * Modules
 */
import { SharedModule } from './shared.module';
import { UpdateAlertModule } from './components/update-alert/update-alert.module';
import { HttpModule } from '@angular/http';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { CityFormPageModule } from './pages/logged-in/city/city-form/city-form.module';
import { BenefitSuggestionFormPageModule } from './pages/logged-in/benefit-suggestion/benefit-suggestion-form/benefit-suggestion-form.module';
import { ConclusionFormPageModule } from './pages/logged-in/conclusion/conclusion-form/conclusion-form.module';
import { CurrencyPageModule } from './pages/logged-in/currency/currency.module';
import { DegreeFormPageModule } from './pages/logged-in/degree-group/degree-form/degree-form.module';
import { AgentPageModule } from './pages/logged-in/filter/agent/agent.module';
import { CityPageModule } from './pages/logged-in/filter/city/city.module';
import { CountryPageModule } from './pages/logged-in/filter/country/country.module';
import { EmployerPageModule } from './pages/logged-in/filter/employer/employer.module';
import { GenderPageModule } from './pages/logged-in/filter/gender/gender.module';
import { JobPageModule } from './pages/logged-in/filter/job/job.module';
import { MajorPageModule } from './pages/logged-in/filter/major/major.module';
import { SchoolPageModule } from './pages/logged-in/filter/school/school.module';
import { TagPageModule } from './pages/logged-in/filter/tag/tag.module';
import { IndustryFormPageModule } from './pages/logged-in/industry/industry-form/industry-form.module';
import { ApplicantFilterPageModule } from './pages/logged-in/job/applicant-filter/applicant-filter.module';
import { LanguageFormPageModule } from './pages/logged-in/language/language-form/language-form.module';
import { MajorFormPageModule } from './pages/logged-in/major/major-form/major-form.module';
import { PromoCodeFormPageModule } from './pages/logged-in/promo-code/promo-code-form/promo-code-form.module';
import { QuestionFormPageModule } from './pages/logged-in/question/question-form/question-form.module';
import { QuestionRulePageModule } from './pages/logged-in/question/question-rule/question-rule.module';
import { QuestionViewPageModule } from './pages/logged-in/question/question-view/question-view.module';
import { QuestionChoicePageModule } from './pages/logged-in/question/question-choice/question-choice.module';
import { QuestionTagPageModule } from './pages/logged-in/question/question-options/question-tag/question-tag.module';
import { QuestionMajorPageModule } from './pages/logged-in/question/question-options/question-major/question-major.module';
import { QuestionNationalityPageModule } from './pages/logged-in/question/question-options/question-nationality/question-nationality.module';
import { QuestionGenderPageModule } from './pages/logged-in/question/question-options/question-gender/question-gender.module';
import { QuestionConclusionPageModule } from './pages/logged-in/question/question-options/question-conclusion/question-conclusion.module';
import { RoleGroupFormPageModule } from './pages/logged-in/role-group/role-group-form/role-group-form.module';
import {SchoolFormPageModule} from './pages/logged-in/school/school-form/school-form.module';
import {TagFormPageModule} from './pages/logged-in/tag/tag-form/tag-form.module';
import {ForgotPasswordPageModule} from './pages/start-pages/forgot-password/forgot-password.module';
import {UpdatePasswordPageModule} from './pages/start-pages/update-password/update-password.module';
import {SchoolGroupPageModule} from './pages/logged-in/school/school-group/school-group.module';
import {DegreeGroupFormPageModule} from './pages/logged-in/degree-group/degree-group-form/degree-group-form.module';
import {EmployerReachOutLimitFormPageModule} from './pages/logged-in/employer/employer-reach-out-limit-form/employer-reach-out-limit-form.module';
import {JobTypeFormPageModule} from './pages/logged-in/job/job-type/job-type-form/job-type-form.module';
import {SelectiveLoadingStrategy} from './util/SelectiveLoadingStrategy';
import {RoleFormPageModule} from './pages/logged-in/role-group/role-form/role-form.module';
import {ImageErrorPageModule} from './pages/logged-in/image-error/image-error.module';
import {LocationPageModule} from './pages/logged-in/location/location.module';
import {JobViewListModule} from "./pages/logged-in/analytics/job/job-view-list/job-view-list.module";
import {JobImpressionListModule} from "./pages/logged-in/analytics/job/job-impression-list/job-impression-list.module";
import {SourceViewListModule} from "./pages/logged-in/analytics/source/source-view-list/source-view-list.module";
import {SourceImpressionListModule} from "./pages/logged-in/analytics/source/source-impression-list/source-impression-list.module";

export function startupServiceFactory(authService: AuthService): Function {
  return () => authService.load();
}

@NgModule({
  declarations: [
    AppComponent
  ],
  entryComponents: [],
  imports: [
    HttpModule,
    BrowserModule,
    SharedModule,
    UpdateAlertModule,
    IonicStorageModule.forRoot({
      name: '__pogi_admin'
    }),
    IonicModule.forRoot(),
    AppRoutingModule,
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.serviceWorker }),
    // modal pages
    CityFormPageModule,
    BenefitSuggestionFormPageModule,
    ConclusionFormPageModule,
    CurrencyPageModule,
    DegreeFormPageModule,
    AgentPageModule,
    CityPageModule,
    CountryPageModule,
    EmployerPageModule,
    GenderPageModule,
    JobPageModule,
    MajorPageModule,
    SchoolPageModule,
    TagPageModule,
    IndustryFormPageModule,
    ApplicantFilterPageModule,
    LanguageFormPageModule,
    MajorFormPageModule,
    PromoCodeFormPageModule,
    QuestionFormPageModule,
    QuestionRulePageModule,
    QuestionViewPageModule,
    QuestionChoicePageModule,
    QuestionTagPageModule,
    QuestionMajorPageModule,
    QuestionNationalityPageModule,
    QuestionGenderPageModule,
    QuestionConclusionPageModule,
    RoleGroupFormPageModule,
    SchoolFormPageModule,
    TagFormPageModule,
    ForgotPasswordPageModule,
    UpdatePasswordPageModule,
    SchoolGroupPageModule,
    DegreeGroupFormPageModule,
    EmployerReachOutLimitFormPageModule,
    JobTypeFormPageModule,
    RoleFormPageModule,
    CountryPageModule,
    LocationPageModule,
    ImageErrorPageModule,
    JobViewListModule,
    JobImpressionListModule,
    SourceViewListModule,
    SourceImpressionListModule
  ],
  providers: [
    StatusBar,
    SplashScreen,
    SelectiveLoadingStrategy,
    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy
    },
    {
      // Provider for APP_INITIALIZER
      provide: APP_INITIALIZER,
      useFactory: startupServiceFactory,
      deps: [AuthService],
      multi: true
    },
    // { provide: ErrorHandler, useClass: ErrorHandler },
    { provide: ErrorHandler, useClass: SentryErrorHandler },
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
  static injector: Injector;

  constructor(private injector: Injector) {
    AppModule.injector = injector;
  }
}
