import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
//Pages
import { RoleGroupListPage } from './role-group-list';
//Module
import { CommonModule } from '../../../../app/common.module';

@NgModule({
    declarations: [
        RoleGroupListPage
    ],
    imports: [
        CommonModule,
        IonicPageModule.forChild(RoleGroupListPage)
    ],
})
export class RoleGroupListPageModule {}