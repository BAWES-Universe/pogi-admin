import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TranslateModule } from '@ngx-translate/core';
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
        TranslateModule.forChild(),
        IonicPageModule.forChild(EmployerPlaceholderListPage)
    ],
})
export class EmployerPlaceholderListPageModule {}