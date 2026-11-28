import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {
  msg:string = `Are You sure?`
  constructor(
    private _mat_dialogref:MatDialogRef<GetConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) data:string
  ) { 
    if(data) {
      this.msg=data
    }
  }

  ngOnInit(): void {
  }

  onclose(flag:boolean) {
    this._mat_dialogref.close(flag)
  }

}
