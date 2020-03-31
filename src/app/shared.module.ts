import { NgModule } from '@angular/core';
import { LazyLoadImageModule } from 'ng-lazyload-image';
// modules
import { LoadingModalModule } from './components/loading-modal/loading-modal.module';
import { NoItemsModule } from './components/no-items/no-items.module';
import { CandidateModule } from './components/candidate/candidate.module';
import { SelectSearchModule } from './components/select-search/select-search.module';
// pipes
import {TimeAgoPipe} from './pipes/timeago.pipe';
import {ConvertToBoldPipe} from './pipes/convert-to-bold';


/**
 * Common module to import for ionic pages
 */
@NgModule({
  declarations: [
 //   DistancePipe,
    ConvertToBoldPipe,
    TimeAgoPipe
  ],
  imports: [
    LoadingModalModule,
    NoItemsModule,
    LazyLoadImageModule,
    CandidateModule,
    SelectSearchModule
  ],
  exports: [
    LazyLoadImageModule,
  //  DistancePipe,
    TimeAgoPipe,
    ConvertToBoldPipe,
    LoadingModalModule,
    NoItemsModule,
    CandidateModule,
    SelectSearchModule
  ]
})
export class SharedModule {}
