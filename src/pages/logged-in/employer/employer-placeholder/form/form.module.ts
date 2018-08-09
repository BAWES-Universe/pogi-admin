import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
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
        IonicPageModule.forChild(EmployerPlaceholderFormPage)
    ],
})
export class EmployerPlaceholderFormPageModule {}