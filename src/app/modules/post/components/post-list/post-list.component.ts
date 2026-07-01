import { Component, OnInit, inject } from '@angular/core';
import { IPost } from 'src/app/core/models/post.model';
import { PostService } from 'src/app/core/services/post.service';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.scss']
})
export class PostListComponent implements OnInit {
  private postService = inject(PostService);

  postsList: IPost[] = [];
  filteredList: IPost[] = [];
  searchKey!: string;
  errorMessage = '';

  ngOnInit(): void {
    this.getAllTasks();
  }

  getAllTasks() {
    this.errorMessage = '';
    this.postService.getAllPosts().subscribe({
      next: (res: IPost[]) => {
        this.postsList = [...res];
        this.filteredList = [...this.postsList];
      },
      error: () => {
        this.errorMessage = 'Failed to load posts. Please try again later.';
      }
    });
  }

  onSearch() {
    this.filteredList = this.postsList.filter((res: IPost) =>
      res.body.toLowerCase().match(this.searchKey?.toLowerCase()) ||
      res.title.toLowerCase().match(this.searchKey?.toLowerCase())
    );
  }
}
