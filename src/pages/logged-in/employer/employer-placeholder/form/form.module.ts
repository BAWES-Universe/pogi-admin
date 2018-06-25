import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
//Pages
import { EmployerPlaceholderFormPage } from './form';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerPlaceholderFormPage
    ],
    imports: [
        CommonModule,
        TranslateModule.forChild(),
        IonicPageModule.forChild(EmployerPlaceholderFormPage)
    ],
})
export class EmployerPlaceholderFormPageModule {}