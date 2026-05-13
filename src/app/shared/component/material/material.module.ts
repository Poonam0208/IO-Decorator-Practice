import { NgModule } from "@angular/core";
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';


let MatArr = [
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule,
    MatDialogModule
]

@NgModule({

    imports: [...MatArr],
    exports: [...MatArr]
})



export class MaterialModule{}