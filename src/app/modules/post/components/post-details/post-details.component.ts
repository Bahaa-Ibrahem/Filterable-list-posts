import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { IComment, IPost } from 'src/app/core/models/post.model';
import { PostService } from 'src/app/core/services/post.service';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-post-details',
  templateUrl: './post-details.component.html',
  styleUrls: ['./post-details.component.scss']
})
export class PostDetailsComponent implements OnInit {
  private postService = inject(PostService);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  id: string | null;
  post!: IPost;
  comments: IComment[] = [];

  constructor() {
    this.id = this.route.snapshot.paramMap.get('id');
  }

  ngOnInit(): void {
    this.loadPostWithComments();
  }

  private loadPostWithComments() {
    this.postService.getPostDetails(this.id)
      .pipe(
        switchMap((post: IPost) => {
          this.post = post;
          return this.postService.getPostComments();
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((res: IComment[]) => {
        this.comments = res.filter((comment: IComment) => comment.postId === this.post.id);
      });
  }
}
