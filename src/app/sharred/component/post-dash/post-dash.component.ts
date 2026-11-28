import { Component, OnInit } from '@angular/core';
import { Ipost } from '../model/model';
import { PostService } from '../../service/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-dash',
  templateUrl: './post-dash.component.html',
  styleUrls: ['./post-dash.component.scss']
})
export class PostDashComponent implements OnInit {

  postArr : Ipost[] = []

  constructor(
    private _postservice : PostService,
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
    this._postservice.featchPost()
      .subscribe({
        next : res => {
          console.log(res);
          this.postArr = res.post
          
        }
      })
  }

  onAddPost(){
    let matconfig = new MatDialogConfig
    matconfig.data = null 
    matconfig.width = '450px'
    matconfig.disableClose = true

    const MatDialogRef = this._matDialog.open(PostFormComponent , matconfig)
    MatDialogRef.afterClosed()
      .subscribe({
        next : res =>{
          console.log(res);
          if (res) {
            this.postArr.unshift(res)
          }
        }
      })
  }

  onPostRemoved(id: string) {
    let getIndex = this.postArr.findIndex(k => k._id === id)
    this.postArr.splice(getIndex,1)
  }

}
