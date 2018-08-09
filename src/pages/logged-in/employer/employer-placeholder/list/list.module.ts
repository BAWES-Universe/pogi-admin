import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { EmployerPlaceholderListPage } from './list';
//Module
import { CommonModule } from '../../../../../app/common.module';

@NgModule({
    declarations: [
        EmployerPlaceholderListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(EmployerPlaceholderListPage)
    ],
})
export class EmployerPlaceholderListPageModule {}