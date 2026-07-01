import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PostService } from './post.service';
import { IComment, IPost } from '../models/post.model';
import { environment } from 'src/environments/environment';

describe('PostService', () => {
  let service: PostService;
  let httpMock: HttpTestingController;

  const mockPosts: IPost[] = [
    { userId: 1, id: 1, title: 'Post 1', body: 'Body 1' },
    { userId: 2, id: 2, title: 'Post 2', body: 'Body 2' }
  ];

  const mockPost: IPost = { userId: 1, id: 1, title: 'Post 1', body: 'Body 1' };

  const mockComments: IComment[] = [
    { postId: 1, id: 1, name: 'Comment 1', email: 'a@b.com', body: 'Comment body 1' },
    { postId: 1, id: 2, name: 'Comment 2', email: 'c@d.com', body: 'Comment body 2' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PostService]
    });
    service = TestBed.inject(PostService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllPosts', () => {
    it('should return an Observable of IPost[]', () => {
      service.getAllPosts().subscribe((posts) => {
        expect(posts.length).toBe(2);
        expect(posts).toEqual(mockPosts);
      });

      const req = httpMock.expectOne(environment.baseUrl + 'posts');
      expect(req.request.method).toBe('GET');
      req.flush(mockPosts);
    });

    it('should call the correct URL', () => {
      service.getAllPosts().subscribe();

      const req = httpMock.expectOne(environment.baseUrl + 'posts');
      expect(req.request.url).toBe(environment.baseUrl + 'posts');
      req.flush([]);
    });
  });

  describe('getPostDetails', () => {
    it('should return a single post by id', () => {
      service.getPostDetails('1').subscribe((post) => {
        expect(post).toEqual(mockPost);
        expect(post.id).toBe(1);
      });

      const req = httpMock.expectOne(environment.baseUrl + 'posts/1');
      expect(req.request.method).toBe('GET');
      req.flush(mockPost);
    });

    it('should handle null id', () => {
      service.getPostDetails(null).subscribe();

      const req = httpMock.expectOne(environment.baseUrl + 'posts/null');
      expect(req.request.method).toBe('GET');
      req.flush(mockPost);
    });
  });

  describe('getPostComments', () => {
    it('should return an Observable of IComment[]', () => {
      service.getPostComments().subscribe((comments) => {
        expect(comments.length).toBe(2);
        expect(comments).toEqual(mockComments);
      });

      const req = httpMock.expectOne(environment.baseUrl + 'comments');
      expect(req.request.method).toBe('GET');
      req.flush(mockComments);
    });

    it('should call the correct URL', () => {
      service.getPostComments().subscribe();

      const req = httpMock.expectOne(environment.baseUrl + 'comments');
      expect(req.request.url).toBe(environment.baseUrl + 'comments');
      req.flush([]);
    });
  });
});
