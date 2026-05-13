import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../../model/post';
import { MAT_DIALOG_DATA, MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { config, retryWhen } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {


 @Input() getPost !: Array<Ipost> 

 @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
 @Output() emitEditTodo : EventEmitter<Ipost> = new EventEmitter<Ipost>()
  
  constructor(
     private _dialog : MatDialog,
     
  ) { 
    
  }

  ngOnInit(): void {
  }


  onPostRemove(id : string){

    let Config = new MatDialogConfig()
     Config.width = '300px',
     Config.disableClose = true,
     Config.data = `Are You Sure, You want to remove the Post with id ${id}`
     
    let MatDialogRef = this._dialog.open(GetConfirmComponent,Config)

    MatDialogRef.afterClosed()
                .subscribe((GetConfirmation : boolean)=>{
                  if(GetConfirmation === true){
                     this.emitRemoveId.emit(id)
                  }
                })
}

 
  onPostEdit(editPost : Ipost){
    console.log(editPost);
    this.emitEditTodo.emit(editPost)

   }
}
