import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IPost } from 'src/app/core/models/post.model';
import { PostService } from 'src/app/core/services/post.service';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {
  private postService = inject(PostService);
  private destroyRef = inject(DestroyRef);

  postsList: IPost[] = [];
  filteredList: IPost[] = [];
  searchKey!: string;

  ngOnInit(): void {
    this.getAllTasks();
  }

  getAllTasks() {
    this.postService.getAllPosts()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((res: IPost[]) => {
        this.postsList = [...res];
        this.filteredList = [...this.postsList];
      });
  }

  onSearch() {
    const key = this.searchKey?.toLowerCase();
    this.filteredList = this.postsList.filter((post: IPost) =>
      post.body.toLowerCase().match(key) ||
      post.title.toLowerCase().match(key)
    );
  }
}
