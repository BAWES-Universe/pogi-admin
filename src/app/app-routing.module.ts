import { NgModule } from '@angular/core';
import { Routes, RouterModule, PreloadAllModules } from '@angular/router';
import { SelectiveLoadingStrategy } from './util/SelectiveLoadingStrategy';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: './pages/logged-in/home/home.module#HomePageModule',
    data: {
      name: 'HomePage'
    }
  },
  {
    path: 'login',
    loadChildren: './pages/start-pages/login/login.module#LoginPageModule',
    data: {
      name: 'LoginPage'
    }
  },
  {
    path: 'update-password',
    loadChildren: './pages/start-pages/update-password/update-password.module#UpdatePasswordPageModule',
    data: {
      name: 'UpdatePasswordPage'
    }
  },
  {
    path: 'forgot-password',
    loadChildren: './pages/start-pages/forgot-password/forgot-password.module#ForgotPasswordPageModule',
    data: {
      name: 'ForgotPasswordPage'
    }
  },
  {
    path: 'not-found',
    loadChildren: './pages/errors/not-found/not-found.module#NotFoundPageModule',
    data: {
      name: 'NotFoundPage'
    }
  },
  {
    path: 'no-internet',
    loadChildren: './pages/errors/no-internet/no-internet.module#NoInternetPageModule',
    data: {
      name: 'NotInternetPage'
    }
  },
  {
    path: 'server-error',
    loadChildren: './pages/errors/server-error/server-error.module#ServerErrorPageModule',
    data: {
      name: 'ServerErrorPage'
    }
  },
  {
    path: 'currency-list',
    loadChildren: './pages/logged-in/currency/currency.module#CurrencyPageModule',
    data: {
      name: 'CurrencyPage',
      preload: true
    }
  },
  {
    path: 'agent-list',
    loadChildren: './pages/logged-in/agent/agent-list/agent-list.module#AgentListPageModule',
    data: {
      name: 'AgentListPage',
      preload: true
    }
  },
  {
    path: 'agent-view/:agent_uuid',
    loadChildren: './pages/logged-in/agent/agent-view/agent-view.module#AgentViewPageModule',
    data: {
      name: 'AgentViewPage'
    }
  },
  {
    path: 'benefit-suggestion-form/:benefit_suggestion_uuid',
    loadChildren: './pages/logged-in/benefit-suggestion/benefit-suggestion-form/benefit-suggestion-form.module#BenefitSuggestionFormPageModule',
    data: {
      name: 'BenefitSuggestionFormPage'
    }
  },
  {
    path: 'benefit-suggestion-list',
    loadChildren: './pages/logged-in/benefit-suggestion/benefit-suggestion-list/benefit-suggestion-list.module#BenefitSuggestionListPageModule',
    data: {
      name: 'BenefitSuggestionListPage',
      preload: true
    }
  },
  {
    path: 'benefit-suggestion-view/:benefit_suggestion_uuid',
    loadChildren: './pages/logged-in/benefit-suggestion/benefit-suggestion-view/benefit-suggestion-view.module#BenefitSuggestionViewPageModule',
    data: {
      name: 'BenefitSuggestionViewPage'
    }
  },
  {
    path: 'candidate-list',
    loadChildren: './pages/logged-in/candidate/candidate-list/candidate-list.module#CandidateListPageModule',
    data: {
      name: 'CandidateListPage',
      preload: true
    }
  },
  {
    path: 'candidate-view/:candidate_uuid',
    loadChildren: './pages/logged-in/candidate/candidate-view/candidate-view.module#CandidateViewPageModule',
    data: {
      name: 'CandidateViewPage'
    }
  },
  {
    path: 'candidate-reported-list',
    loadChildren: './pages/logged-in/candidate-reported/candidate-reported-list/candidate-reported-list.module#CandidateReportedListPageModule',
    data: {
      name: 'CandidateReportedListPage',
      preload: true
    }
  },
  {
    path: 'candidate-reported-view/:candidate_reported_uuid',
    loadChildren: './pages/logged-in/candidate-reported/candidate-reported-view/candidate-reported-view.module#CandidateReportedViewPageModule',
    data: {
      name: 'CandidateReportedViewPage'
    }
  },
  {
    path: 'city-form/:city_uuid',
    loadChildren: './pages/logged-in/city/city-form/city-form.module#CityFormPageModule',
    data: {
      name: 'CityFormPage'
    }
  },
  {
    path: 'city-list',
    loadChildren: './pages/logged-in/city/city-list/city-list.module#CityListPageModule',
    data: {
      name: 'CityListPage',
      preload: true
    }
  },
  {
    path: 'city-popular',
    loadChildren: './pages/logged-in/city/city-popular/city-popular.module#CityPopularPageModule',
    data: {
      name: 'CityPopularPage'
    }
  },
  {
    path: 'city-view/:city_uuid',
    loadChildren: './pages/logged-in/city/city-view/city-view.module#CityViewPageModule',
    data: {
      name: 'CityViewPage'
    }
  },
  {
    path: 'conclusion-form/:conclusion_uuid',
    loadChildren: './pages/logged-in/conclusion/conclusion-form/conclusion-form.module#ConclusionFormPageModule',
    data: {
      name: 'ConclusionFormPage'
    }
  },
  {
    path: 'conclusion-list',
    loadChildren: './pages/logged-in/conclusion/conclusion-list/conclusion-list.module#ConclusionListPageModule',
    data: {
      name: 'ConclusionListPage',
      preload: true
    }
  },
  {
    path: 'conclusion-view/:conclusion_uuid',
    loadChildren: './pages/logged-in/conclusion/conclusion-view/conclusion-view.module#ConclusionViewPageModule',
    data: {
      name: 'ConclusionViewPage'
    }
  },
  {
    path: 'country-list',
    loadChildren: './pages/logged-in/country/country-list/country-list.module#CountryListPageModule',
    data: {
      name: 'CountryListPage',
      preload: true
    }
  },
  {
    path: 'country-view/:country_uuid',
    loadChildren: './pages/logged-in/country/country-view/country-view.module#CountryViewPageModule',
    data: {
      name: 'CountryViewPage'
    }
  },
  {
    path: 'degree-group-form/:degree_group_uuid',
    loadChildren: './pages/logged-in/degree-group/degree-group-form/degree-group-form.module#DegreeGroupFormPageModule',
    data: {
      name: 'DegreeGroupFormPage'
    }
  },
  {
    path: 'degree-group-list',
    loadChildren: './pages/logged-in/degree-group/degree-group-list/degree-group-list.module#DegreeGroupListPageModule',
    data: {
      name: 'DegreeGroupListPage',
      preload: true
    }
  },
  {
    path: 'degree-group-view/:degree_group_uuid',
    loadChildren: './pages/logged-in/degree-group/degree-group-view/degree-group-view.module#DegreeGroupViewPageModule',
    data: {
      name: 'DegreeGroupViewPage'
    }
  },
  {
    path: 'degree-form/:degree_uuid',
    loadChildren: './pages/logged-in/degree-group/degree-form/degree-form.module#DegreeFormPageModule',
    data: {
      name: 'DegreeFormPage'
    }
  },
  {
    path: 'access-request-list',
    loadChildren: './pages/logged-in/employer/access-request-list/access-request-list.module#AccessRequestListPageModule',
    data: {
      name: 'AccessRequestListPage',
      preload: true
    }
  },
  {
    path: 'access-request-view/:request_uuid',
    loadChildren: './pages/logged-in/employer/access-request-view/access-request-view.module#AccessRequestViewPageModule',
    data: {
      name: 'AccessRequestViewPage',
    }
  },
  {
    path: 'employer-list',
    loadChildren: './pages/logged-in/employer/employer-list/employer-list.module#EmployerListPageModule',
    data: {
      name: 'EmployerListPage',
      preload: true
    }
  },
  {
    path: 'employer-view/:employer_uuid',
    loadChildren: './pages/logged-in/employer/employer-view/employer-view.module#EmployerViewPageModule',
    data: {
      name: 'EmployerViewPage'
    }
  },
  {
    path: 'agent',
    loadChildren: './pages/logged-in/filter/agent/agent.module#AgentPageModule',
    data: {
      name: 'AgentPage'
    }
  },
  {
    path: 'city',
    loadChildren: './pages/logged-in/filter/city/city.module#CityPageModule',
    data: {
      name: 'CityPage'
    }
  },
  {
    path: 'employer',
    loadChildren: './pages/logged-in/filter/employer/employer.module#EmployerPageModule',
    data: {
      name: 'EmployerPage'
    }
  },
  {
    path: 'job',
    loadChildren: './pages/logged-in/filter/job/job.module#JobPageModule',
    data: {
      name: 'JobPage'
    }
  },
  {
    path: 'school',
    loadChildren: './pages/logged-in/filter/school/school.module#SchoolPageModule',
    data: {
      name: 'SchoolPage'
    }
  },
  {
    path: 'industry-list',
    loadChildren: './pages/logged-in/industry/industry-list/industry-list.module#IndustryListPageModule',
    data: {
      name: 'IndustryListPage',
      preload: true
    }
  },
  {
    path: 'industry-view/:industry_uuid',
    loadChildren: './pages/logged-in/industry/industry-view/industry-view.module#IndustryViewPageModule',
    data: {
      name: 'IndustryViewPage'
    }
  },
  {
    path: 'industry-form/:industry_uuid',
    loadChildren: './pages/logged-in/industry/industry-form/industry-form.module#IndustryFormPageModule',
    data: {
      name: 'IndustryFormPage'
    }
  },
  {
    path: 'invoice-view/:invoice_uuid',
    loadChildren: './pages/logged-in/invoice/invoice-view/invoice-view.module#InvoiceViewPageModule',
    data: {
      name: 'InvoiceViewPage'
    }
  },
  {
    path: 'job-type-form/:job_type_uuid',
    loadChildren: './pages/logged-in/job/job-type/job-type-form/job-type-form.module#JobTypeFormPageModule',
    data: {
      name: 'JobTypeFormPage'
    }
  },
  {
    path: 'job-type-list',
    loadChildren: './pages/logged-in/job/job-type/job-type-list/job-type-list.module#JobTypeListPageModule',
    data: {
      name: 'JobTypeListPage',
      preload: true
    }
  },
  {
    path: 'job-type-view/:job_type_uuid',
    loadChildren: './pages/logged-in/job/job-type/job-type-view/job-type-view.module#JobTypeViewPageModule',
    data: {
      name: 'JobTypeViewPage'
    }
  },
  {
    path: 'job-view/:job_uuid',
    loadChildren: './pages/logged-in/job/job-view/job-view.module#JobViewPageModule',
    data: {
      name: 'JobViewPage'
    }
  },
  {
    path: 'job-list',
    loadChildren: './pages/logged-in/job/job-list/job-list.module#JobListPageModule',
    data: {
      name: 'JobListPage',
      preload: true
    }
  },
  {
    path: 'job-track',
    loadChildren: './pages/logged-in/job/job-track/job-track.module#JobTrackPageModule',
    data: {
      name: 'JobTrackPage'
    }
  },
  {
    path: 'applicant-filter',
    loadChildren: './pages/logged-in/job/applicant-filter/applicant-filter.module#ApplicantFilterPageModule',
    data: {
      name: 'ApplicantFilterPage'
    }
  },
  {
    path: 'country',
    loadChildren: './pages/logged-in/filter/country/country.module#CountryPageModule',
    data: {
      name: 'CountryPage'
    }
  },
  {
    path: 'gender',
    loadChildren: './pages/logged-in/filter/gender/gender.module#GenderPageModule',
    data: {
      name: 'GenderPage'
    }
  },
  {
    path: 'major',
    loadChildren: './pages/logged-in/filter/major/major.module#MajorPageModule',
    data: {
      name: 'MajorPage'
    }
  },
  {
    path: 'tag',
    loadChildren: './pages/logged-in/filter/tag/tag.module#TagPageModule',
    data: {
      name: 'TagPage'
    }
  },
  {
    path: 'job-reported-list',
    loadChildren: './pages/logged-in/job-reported/job-reported-list/job-reported-list.module#JobReportedListPageModule',
    data: {
      name: 'JobReportedListPage',
      preload: true
    }
  },
  {
    path: 'job-reported-view/:job_reported_uuid',
    loadChildren: './pages/logged-in/job-reported/job-reported-view/job-reported-view.module#JobReportedViewPageModule',
    data: {
      name: 'JobReportedViewPage'
    }
  },
  {
    path: 'language-list',
    loadChildren: './pages/logged-in/language/language-list/language-list.module#LanguageListPageModule',
    data: {
      name: 'LanguageListPage',
      preload: true
    }
  },
  {
    path: 'language-form/:language_uuid',
    loadChildren: './pages/logged-in/language/language-form/language-form.module#LanguageFormPageModule',
    data: {
      name: 'LanguageFormPage'
    }
  },
  {
    path: 'language-view/:language_uuid',
    loadChildren: './pages/logged-in/language/language-view/language-view.module#LanguageViewPageModule',
    data: {
      name: 'LanguageViewPage'
    }
  },
  {
    path: 'location',
    loadChildren: './pages/logged-in/location/location.module#LocationPageModule',
    data: {
      name: 'LocationPage'
    }
  },
  {
    path: 'major-list',
    loadChildren: './pages/logged-in/major/major-list/major-list.module#MajorListPageModule',
    data: {
      name: 'MajorListPage',
      preload: true
    }
  },
  {
    path: 'major-view/:major_uuid',
    loadChildren: './pages/logged-in/major/major-view/major-view.module#MajorViewPageModule',
    data: {
      name: 'MajorViewPage'
    }
  },
  {
    path: 'major-form/:major_uuid',
    loadChildren: './pages/logged-in/major/major-form/major-form.module#MajorFormPageModule',
    data: {
      name: 'MajorFormPage'
    }
  },
  {
    path: 'card-detail/:stripe_source_uuid',
    loadChildren: './pages/logged-in/payment/card/card-detail/card-detail.module#CardDetailPageModule',
    data: {
      name: 'CardDetailPage'
    }
  },
  {
    path: 'card-list',
    loadChildren: './pages/logged-in/payment/card/card-list/card-list.module#CardListPageModule',
    data: {
      name: 'CardListPage',
      preload: true
    }
  },
  {
    path: 'payment-list',
    loadChildren: './pages/logged-in/payment/payment-list/payment-list.module#PaymentListPageModule',
    data: {
      name: 'PaymentListPage',
      preload: true
    }
  },
  {
    path: 'payment-view/:payment_uuid',
    loadChildren: './pages/logged-in/payment/payment-view/payment-view.module#PaymentViewPageModule',
    data: {
      name: 'PaymentViewPage'
    }
  },
  {
    path: 'promo-code-list',
    loadChildren: './pages/logged-in/promo-code/promo-code-list/promo-code-list.module#PromoCodeListPageModule',
    data: {
      name: 'PromoCodeListPage',
      preload: true
    }
  },
  {
    path: 'promo-code-view/:code_uuid',
    loadChildren: './pages/logged-in/promo-code/promo-code-view/promo-code-view.module#PromoCodeViewPageModule',
    data: {
      name: 'PromoCodeViewPage'
    }
  },
  {
    path: 'promo-code-form/:code_uuid',
    loadChildren: './pages/logged-in/promo-code/promo-code-form/promo-code-form.module#PromoCodeFormPageModule',
    data: {
      name: 'PromoCodeFormPage'
    }
  },
  {
    path: 'question-choice',
    loadChildren: './pages/logged-in/question/question-choice/question-choice.module#QuestionChoicePageModule',
    data: {
      name: 'QuestionChoicePage'
    }
  },
  {
    path: 'question-form/:question_uuid',
    loadChildren: './pages/logged-in/question/question-form/question-form.module#QuestionFormPageModule',
    data: {
      name: 'QuestionFormPage'
    }
  },
  {
    path: 'question-list',
    loadChildren: './pages/logged-in/question/question-list/question-list.module#QuestionListPageModule',
    data: {
      name: 'QuestionListPage',
      preload: true
    }
  },
  {
    path: 'question-rule',
    loadChildren: './pages/logged-in/question/question-rule/question-rule.module#QuestionRulePageModule',
    data: {
      name: 'QuestionRulePage'
    }
  },
  {
    path: 'question-view/:question_uuid',
    loadChildren: './pages/logged-in/question/question-view/question-view.module#QuestionViewPageModule',
    data: {
      name: 'QuestionViewPage'
    }
  },
  {
    path: 'role-form/:role_uuid',
    loadChildren: './pages/logged-in/role-group/role-form/role-form.module#RoleFormPageModule',
    data: {
      name: 'RoleFormPage'
    }
  },
  {
    path: 'role-group-form/:role_group_uuid',
    loadChildren: './pages/logged-in/role-group/role-group-form/role-group-form.module#RoleGroupFormPageModule',
    data: {
      name: 'RoleGroupFormPage'
    }
  },
  {
    path: 'role-group-list',
    loadChildren: './pages/logged-in/role-group/role-group-list/role-group-list.module#RoleGroupListPageModule',
    data: {
      name: 'RoleGroupListPage',
      preload: true
    }
  },
  {
    path: 'role-group-view/:role_group_uuid',
    loadChildren: './pages/logged-in/role-group/role-group-view/role-group-view.module#RoleGroupViewPageModule',
    data: {
      name: 'RoleGroupViewPage'
    }
  },
  {
    path: 'role-list',
    loadChildren: './pages/logged-in/role-group/role-list/role-list.module#RoleListPageModule',
    data: {
      name: 'RoleListPage',
      preload: true
    }
  },
  {
    path: 'school-form/:school_uuid',
    loadChildren: './pages/logged-in/school/school-form/school-form.module#SchoolFormPageModule',
    data: {
      name: 'SchoolFormPage'
    }
  },
  {
    path: 'school-list',
    loadChildren: './pages/logged-in/school/school-list/school-list.module#SchoolListPageModule',
    data: {
      name: 'SchoolListPage',
      preload: true
    }
  },
  {
    path: 'school-view/:school_uuid',
    loadChildren: './pages/logged-in/school/school-view/school-view.module#SchoolViewPageModule',
    data: {
      name: 'SchoolViewPage'
    }
  },
  {
    path: 'school-group',
    loadChildren: './pages/logged-in/school/school-group/school-group.module#SchoolGroupPageModule',
    data: {
      name: 'SchoolGroupPage'
    }
  },
  {
    path: 'tag-form/:tag_uuid',
    loadChildren: './pages/logged-in/tag/tag-form/tag-form.module#TagFormPageModule',
    data: {
      name: 'TagFormPage'
    }
  },
  {
    path: 'tag-list',
    loadChildren: './pages/logged-in/tag/tag-list/tag-list.module#TagListPageModule',
    data: {
      name: 'TagListPage',
      preload: true
    }
  },
  {
    path: 'tag-view/:tag_uuid',
    loadChildren: './pages/logged-in/tag/tag-view/tag-view.module#TagViewPageModule',
    data: {
      name: 'TagViewPage'
    }
  },
  {
    path: 'question-conclusion',
    loadChildren: './pages/logged-in/question/question-options/question-conclusion/question-conclusion.module#QuestionConclusionPageModule',
    data: {
      name: 'QuestionConclusionPage'
    }
  },
  {
    path: 'question-gender',
    loadChildren: './pages/logged-in/question/question-options/question-gender/question-gender.module#QuestionGenderPageModule',
    data: {
      name: 'QuestionGenderPage'
    }
  },
  {
    path: 'question-major',
    loadChildren: './pages/logged-in/question/question-options/question-major/question-major.module#QuestionMajorPageModule',
    data: {
      name: 'QuestionMajorPage'
    }
  },
  {
    path: 'question-nationality',
    loadChildren: './pages/logged-in/question/question-options/question-nationality/question-nationality.module#QuestionNationalityPageModule',
    data: {
      name: 'QuestionNationalityPage'
    }
  },
  {
    path: 'question-tag',
    loadChildren: './pages/logged-in/question/question-options/question-tag/question-tag.module#QuestionTagPageModule',
    data: {
      name: 'QuestionTagPage'
    }
  },
  {
    path: 'employer-view/employer-reach-out-limit-form/:employer_uuid',
    loadChildren: './pages/logged-in/employer/employer-reach-out-limit-form/employer-reach-out-limit-form.module#EmployerReachOutLimitFormPageModule',
    data: {
      name: 'EmployerReachOutLimitFormPage'
    }
  },
  {
    path: 'conversation-list',
    loadChildren: './pages/logged-in/conversation/conversation-list/conversation-list.module#ConversationListPageModule',
    data: {
      name: 'ConversationListPage',
      preload: true
    }
  },
  {
    path: 'conversation-view/:conversation_uuid',
    loadChildren: './pages/logged-in/conversation/conversation-view/conversation-view.module#ConversationViewPageModule',
    data: {
      name: 'ConversationViewPage'
    }
  },
  {
    path: 'admin-list',
    loadChildren: './pages/logged-in/admin/admin-list/admin-list.module#AdminListPageModule',
    data: {
      name: 'AdminListPage'
    }
  },
  {
    path: 'admin-form',
    loadChildren: './pages/logged-in/admin/admin-form/admin-form.module#AdminFormPageModule',
    data: {
      name: 'AdminFormPage'
    }
  },
  {
    path: 'image-error',
    loadChildren: './pages/logged-in/image-error/image-error.module#ImageErrorPageModule',
    data: {
      name: 'ImageErrorPage'
    }
  },
  {
    path: 'job-view-list',
    loadChildren: './pages/logged-in/analytics/job/job-view-list/job-view-list.module#JobViewListModule',
    data: {
      name: 'JobViewListPage'
    }
  },
  {
    path: 'job-impression-list',
    loadChildren: './pages/logged-in/analytics/job/job-impression-list/job-impression-list.module#JobImpressionListModule',
    data: {
      name: 'JobImpressionListPage'
    }
  },
  {
    path: 'source-view-list',
    loadChildren: './pages/logged-in/analytics/source/source-view-list/source-view-list.module#SourceViewListModule',
    data: {
      name: 'SourceViewListPage'
    }
  },
  {
    path: 'source-impression-list',
    loadChildren: './pages/logged-in/analytics/source/source-impression-list/source-impression-list.module#SourceImpressionListModule',
    data: {
      name: 'SourceImpressionListPage'
    }
  },
  {
    path: '**',
    redirectTo: 'not-found'
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(
      routes,
      {
        preloadingStrategy: SelectiveLoadingStrategy, // PreloadAllModules
      }
    )
    // RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
