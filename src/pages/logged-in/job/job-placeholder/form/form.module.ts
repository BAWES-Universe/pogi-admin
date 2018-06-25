import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { JobPlaceholderFormPage } from './form';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        JobPlaceholderFormPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(JobPlaceholderFormPage)
    ],
})
export class JobPlaceholderFormPageModule {}