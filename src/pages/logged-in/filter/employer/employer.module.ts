import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { EmployerPage } from './employer';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(EmployerPage)
    ],
})
export class EmployerPageModule {}