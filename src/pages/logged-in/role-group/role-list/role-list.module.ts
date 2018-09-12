import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { RoleListPage } from './role-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        RoleListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(RoleListPage)
    ],
})
export class RoleListPageModule {}