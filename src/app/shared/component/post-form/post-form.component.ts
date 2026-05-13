import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Ipost } from '../../model/post';
import { UuidService } from '../services/uuid.services';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit, OnChanges {

  @ViewChild('title') title !: ElementRef
  @ViewChild('body') body !: ElementRef
  @ViewChild('userId')  userId !: ElementRef

  @Input() getEditObj !: Ipost
  @Output() emitNewPost : EventEmitter<Ipost> = new EventEmitter<Ipost>()
  @Output() emitUpdatePost : EventEmitter<Ipost> = new EventEmitter<Ipost>()
  isEditMode : boolean = false
  constructor(
    private _uuidService : UuidService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes)
    if(!!changes['getEditObj'].currentValue){
      this.isEditMode = true,
      this.title.nativeElement.value = this.getEditObj.title
      this.body.nativeElement.value = this.getEditObj.body
      this.userId.nativeElement.val = this.getEditObj.userId
    }
  }

  ngOnInit(): void {
    console.log(this.getEditObj)
  }

  onPostAdd(){
    let val: string = this.body.nativeElement.value
    if(val.length > 0){
      let NEW_POST : Ipost = {
        title: this.title.nativeElement.value,
        body : this.body.nativeElement.value,
        userId: this.userId.nativeElement.value,
        id : this._uuidService.uuid()
        
      }

      this.title.nativeElement.value = '',
      this.body.nativeElement.value = '',
      this.userId.nativeElement.value = ''
      this.emitNewPost.emit(NEW_POST)
      console.log(NEW_POST)
    }

  }

  onPostUpdate(){
    let UPDATED_OBJ : Ipost = {
       title : this.title.nativeElement.value,
       body : this.body.nativeElement.value,
       userId : this.userId.nativeElement.value,
       id : this.getEditObj.id
    }
 
    this.emitUpdatePost.emit(UPDATED_OBJ)
    this.title.nativeElement.value = ''
    this.body.nativeElement.value = ''
    this.userId.nativeElement.val = ''
    this.isEditMode = false
  }

}
