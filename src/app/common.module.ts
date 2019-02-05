import { NgModule } from '@angular/core';
import { LazyLoadImageModule } from 'ng-lazyload-image';
//Pipe
//import { DistancePipe } from '../pipes/distance.pipe';
//import { TimeAgoPipe }    from '../pipes/timeago.pipe';
//Modules 
import { LoadingModalModule } from '../components/loading-modal/loading-modal.module';
import { NoItemsModule } from '../components/no-items/no-items.module';
import { CandidateModule } from "../components/candidate/candidate.module";
import { SelectSearchModule } from '../components/select-search/select-search.module';

/**
 * Common module to import for ionic pages 
 */
@NgModule({
  declarations: [
 //   DistancePipe,
 //   TimeAgoPipe
  ],
  imports: [
    LoadingModalModule,
    NoItemsModule,
    LazyLoadImageModule,
    CandidateModule,
    SelectSearchModule,
  ],
  exports: [
    LazyLoadImageModule,
  //  DistancePipe,
  //  TimeAgoPipe,
    LoadingModalModule,
    NoItemsModule,
    CandidateModule,
    SelectSearchModule
  ]
})
export class CommonModule {}