import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../model/model';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostService } from '../../service/post.service';
import { PostFormComponent } from '../post-form/post-form.component';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  @Input() postObj !: Ipost
@Output() emitRemoveId : EventEmitter<string> = new EventEmitter()
  constructor(
    private _matDialog : MatDialog,
    private _postService : PostService
  ) { }

  ngOnInit(): void {
  }

  onEditPost(){
    let matconfig = new MatDialogConfig
    matconfig.data = this.postObj
    matconfig.width = '450px'

    let matRef = this._matDialog.open(PostFormComponent , matconfig)
      matRef.afterClosed()
        .subscribe({
          next : res => {
            console.log(res);
            if (res) {
              Object.assign(this.postObj, res)
            }
            
          }
        })
  }

  onRemovePost(): void {
    let matconfig = new MatDialogConfig()
    matconfig.data = 'Are you sure...!'
    matconfig.width = "450px"
    this._matDialog.open(GetConfirmComponent , matconfig)
      .afterClosed()
        .pipe(
          filter(res => !!res),
          switchMap(() => {
            return this._postService.removePost(this.postObj._id)
          })
        )
      .subscribe({
        next: res => {
          this.emitRemoveId.emit(this.postObj._id)
        },
        error: err => {
          console.log(err)
        }
      })
  }
}
