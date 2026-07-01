import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { PostDetailsComponent } from './post-details.component';
import { PostService } from 'src/app/core/services/post.service';
import { IComment, IPost } from 'src/app/core/models/post.model';
import { TranslateModule } from '@ngx-translate/core';

describe('PostDetailsComponent', () => {
  let component: PostDetailsComponent;
  let fixture: ComponentFixture<PostDetailsComponent>;
  let postService: jasmine.SpyObj<PostService>;

  const mockPost: IPost = { userId: 1, id: 5, title: 'Test Post', body: 'Test Body' };

  const mockComments: IComment[] = [
    { postId: 5, id: 1, name: 'Comment 1', email: 'a@b.com', body: 'Comment body 1' },
    { postId: 5, id: 2, name: 'Comment 2', email: 'c@d.com', body: 'Comment body 2' },
    { postId: 3, id: 3, name: 'Other Comment', email: 'e@f.com', body: 'Other comment body' }
  ];

  beforeEach(() => {
    const spy = jasmine.createSpyObj('PostService', ['getAllPosts', 'getPostDetails', 'getPostComments']);
    spy.getPostDetails.and.returnValue(of(mockPost));
    spy.getPostComments.and.returnValue(of(mockComments));

    TestBed.configureTestingModule({
      declarations: [PostDetailsComponent],
      imports: [HttpClientTestingModule, RouterTestingModule, TranslateModule.forRoot()],
      providers: [
        { provide: PostService, useValue: spy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: (key: string) => '5'
              }
            }
          }
        }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    });

    postService = TestBed.inject(PostService) as jasmine.SpyObj<PostService>;
    fixture = TestBed.createComponent(PostDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should get post id from route params', () => {
    expect(component.id).toBe('5');
  });

  it('should call getPostDetails on construction', () => {
    expect(postService.getPostDetails).toHaveBeenCalledWith('5');
  });

  it('should set the post from service response', () => {
    expect(component.post).toEqual(mockPost);
  });

  it('should call getPostComments after getting post details', () => {
    expect(postService.getPostComments).toHaveBeenCalled();
  });

  it('should filter comments to only those matching the post id', () => {
    expect(component.comments.length).toBe(2);
    expect(component.comments.every(c => c.postId === 5)).toBeTrue();
  });

  it('should not include comments from other posts', () => {
    expect(component.comments.find(c => c.postId === 3)).toBeUndefined();
  });

  describe('getPostDetails', () => {
    it('should update post and fetch comments', () => {
      const newPost: IPost = { userId: 2, id: 10, title: 'New', body: 'New body' };
      postService.getPostDetails.and.returnValue(of(newPost));
      postService.getPostComments.and.returnValue(of([]));

      component.getPostDetails();

      expect(component.post).toEqual(newPost);
    });
  });

  describe('getPostComments', () => {
    it('should filter comments by current post id', () => {
      component.post = { userId: 1, id: 3, title: 'Test', body: 'body' };
      postService.getPostComments.and.returnValue(of(mockComments));

      component.getPostComments();

      expect(component.comments.length).toBe(1);
      expect(component.comments[0].postId).toBe(3);
    });

    it('should return empty array when no comments match', () => {
      component.post = { userId: 1, id: 999, title: 'Test', body: 'body' };
      postService.getPostComments.and.returnValue(of(mockComments));

      component.getPostComments();

      expect(component.comments.length).toBe(0);
    });
  });
});
