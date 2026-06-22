/* 

Angular Material module / Material components 


Button
https://material.angular.io/components/button/api

MatIcon
https://material.angular.io/components/icon/api

Form Field
https://material.angular.io/components/form-field/api

Input
https://material.angular.io/components/input/api

Datepicker + native date picker
https://material.angular.io/components/datepicker/api
https://material.angular.io/components/datepicker/overview#choosing-a-date-implementation-and-date-format-settings

Checkbox:
https://material.angular.io/components/checkbox/overview

Sidenav
https://material.angular.io/components/sidenav/api

Toolbar / nav
https://material.angular.io/components/toolbar/overview

Mat list
https://material.angular.io/components/list/api

Tabs 
https://material.angular.io/components/tabs/api

Cards
https://material.angular.io/components/card/api

Select
https://material.angular.io/components/select/overview

Spinner
https://material.angular.io/components/progress-spinner/overview

Table
https://material.angular.io/components/table/api

MatSort
https://material.angular.io/components/sort/api

Paginator
https://material.angular.io/components/paginator/overview

Dialog
https://material.angular.io/components/dialog/api

*/

import { NgModule } from "@angular/core";

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from "@angular/material/core";
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDialogModule } from '@angular/material/dialog';
import {MatSliderModule} from '@angular/material/slider';
import {MatDividerModule} from '@angular/material/divider';

@NgModule({
    imports: [
        MatButtonModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatCheckboxModule,
        MatSidenavModule,
        MatToolbarModule,
        MatListModule,
        MatTabsModule,
        MatCardModule,
        MatSelectModule,
        MatProgressSpinnerModule,
        MatTableModule,
        MatSortModule,
        MatPaginatorModule,
        MatDialogModule,
        MatSliderModule,
        MatDividerModule
    ],
    exports: [
        MatButtonModule,
        MatIconModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatCheckboxModule,
        MatSidenavModule,
        MatToolbarModule,
        MatListModule,
        MatTabsModule,
        MatCardModule,
        MatSelectModule,
        MatProgressSpinnerModule,
        MatTableModule,
        MatSortModule,
        MatPaginatorModule,
        MatDialogModule,
        MatSliderModule,
        MatDividerModule
    ]
})


export class MaterialModule { }