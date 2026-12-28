import { Injectable, signal } from '@angular/core';
import { AppSettings, defaults } from '../config';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { RouteServer } from 'src/app/route/route-server';
import { PostRoute } from '../route/post-route';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  ruta_api = RouteServer.API_ROUTE_URL_POST;
  ruta_api_todos = this.ruta_api + PostRoute.POST_ROUTE_URL_TODO;
  ruta_api_in_progress = this.ruta_api + PostRoute.POST_ROUTE_URL_IN_PROGRESS;
  ruta_api_on_hold = this.ruta_api + PostRoute.POST_ROUTE_URL_ON_HOLD;
  ruta_api_completed = this.ruta_api + PostRoute.POST_ROUTE_URL_COMPLETED;
  ruta_api_create = this.ruta_api + PostRoute.POST_ROUTE_URL_CREATE;
  ruta_api_update = this.ruta_api + PostRoute.POST_ROUTE_URL_UPDATE;
  ruta_api_img_save = this.ruta_api + PostRoute.Post_ROUTE_URL_IMG_SAVE;
  ruta_api_img_saves = this.ruta_api + PostRoute.Post_ROUTE_URL_IMG_SAVES;
  ruta_api_img_update = this.ruta_api + PostRoute.POST_ROUTE_URL_IMG_UPDATE;

  ruta_api_by_id = this.ruta_api + '/post/get/'
  private optionsSignal = signal<AppSettings>(defaults);
  private notify$ = new BehaviorSubject<Record<string, any>>({});

  constructor(private http: HttpClient) {
    this.notify$.next(this.optionsSignal());

  }
  // Observable for notification updates
  get notify(): Observable<Record<string, any>> {
    return this.notify$.asObservable();
  }
  // Get the current options
  getAllPosts() {
    return this.http.get(this.ruta_api_todos);
  }
  getPostById(id: number) {
    return this.http.get(this.ruta_api_by_id + id);
  }
  addPost(post: any) {
    return this.http.post(this.ruta_api_create, post);
  }
  updatePost(post: any) {
    return this.http.put(this.ruta_api_update, post);
  }
  deletePost(id: number) {
    return this.http.delete(this.ruta_api_by_id + id);
  }
  addPostWithImage(formData: FormData): Observable<any> {
     return this.http.post(this.ruta_api_img_saves, formData);
  }
  updatePostWithImage(formData: FormData): Observable<any>{
    return this.http.put(this.ruta_api_img_update, formData);
  }

}
