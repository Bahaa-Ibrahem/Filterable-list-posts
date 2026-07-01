import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { IComment, IPost } from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private httpClient: HttpClient) { }

  private buildUrl(...segments: (string | null)[]): string {
    return environment.baseUrl + segments.filter(Boolean).join('/');
  }

  getAllPosts(): Observable<IPost[]> {
    return this.httpClient.get<IPost[]>(this.buildUrl('posts'));
  }

  getPostDetails(id: string | null): Observable<IPost> {
    return this.httpClient.get<IPost>(this.buildUrl('posts', id));
  }

  getPostComments(): Observable<IComment[]> {
    return this.httpClient.get<IComment[]>(this.buildUrl('comments'));
  }
}
