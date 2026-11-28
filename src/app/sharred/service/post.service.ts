import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { Ipost } from '../component/model/model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private readonly BASE_URL = environment.BASE_URL;
  private readonly POST_URL = `${this.BASE_URL}/posts`

  constructor(
    private _http : HttpClient
  ) { }

  featchPost(): Observable<any>{
    return this._http.get<any>(this.POST_URL)
         
  }

  // fetchPostById(id: string): Observable<Ipost>{
  //   return this._http.get<Ipost>(`${this.BASE_URL}/posts/${_id}`)
  // }

  createPost(post: Ipost): Observable<any>{
    return this._http.post<any>(this.POST_URL , post)
  }

  updatePost(updatePost : Ipost): Observable<any>{
    let UPDARE_URL = `${this.BASE_URL}/posts/${updatePost._id}`
    return this._http.patch<any>(UPDARE_URL , updatePost)
  }

  removePost(id: string) : Observable<any>{ 
    let REMOVE_URL = `${this.BASE_URL}/posts/${id}`
    return this._http.delete(REMOVE_URL)
  }
}
