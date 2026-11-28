import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../service/post.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Ipost } from '../model/model';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  editObj !: Ipost
  postForm!: FormGroup;
  isInEditMode: boolean = false;

  constructor(
    private _postService: PostService,
    private _matDialogRef: MatDialogRef<PostFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Ipost | null
  ) { }

  ngOnInit(): void {
    this.createPost();

    if (this.data) {
      this.isInEditMode = true;
      this.editObj = this.data
      this.postForm.patchValue(this.data);
    }
  }

  createPost(): void {
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required]),
      content: new FormControl(null, [Validators.required]),
      postId: new FormControl(9, [Validators.required])
    });
  }

  onPostSubmit(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    const post: Ipost = this.postForm.value;

    this._postService.createPost(post)
      .subscribe({
        next: (res) => {
          console.log(res)
          this._matDialogRef.close(res.post);
        },
        error: (err) => {
          console.log(err);
        }
      });
  }

  onUpdatePost(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    
    const updatedPost: Ipost = {...this.postForm.value,
      _id: this.editObj._id
    };

    this._postService.updatePost(updatedPost)
      .subscribe({
        next: (res) => {
          this._matDialogRef.close(updatedPost);
        },
        error: (err) => {
          console.log(err);
        }
      });
  }
}