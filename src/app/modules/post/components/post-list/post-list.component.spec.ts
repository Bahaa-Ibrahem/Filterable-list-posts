import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { PostListComponent } from './post-list.component';
import { PostService } from 'src/app/core/services/post.service';
import { IPost } from 'src/app/core/models/post.model';
import { TranslateModule } from '@ngx-translate/core';

describe('PostListComponent', () => {
  let component: PostListComponent;
  let fixture: ComponentFixture<PostListComponent>;
  let postService: jasmine.SpyObj<PostService>;

  const mockPosts: IPost[] = [
    { userId: 1, id: 1, title: 'Angular Testing', body: 'Testing is important' },
    { userId: 2, id: 2, title: 'RxJS Observables', body: 'Reactive programming' },
    { userId: 3, id: 3, title: 'TypeScript Generics', body: 'Type safety matters' }
  ];

  beforeEach(() => {
    const spy = jasmine.createSpyObj('PostService', ['getAllPosts', 'getPostDetails', 'getPostComments']);
    spy.getAllPosts.and.returnValue(of(mockPosts));

    TestBed.configureTestingModule({
      declarations: [PostListComponent],
      imports: [HttpClientTestingModule, FormsModule, TranslateModule.forRoot()],
      providers: [
        { provide: PostService, useValue: spy }
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    });

    postService = TestBed.inject(PostService) as jasmine.SpyObj<PostService>;
    fixture = TestBed.createComponent(PostListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load posts on init', () => {
    expect(component.postsList.length).toBe(3);
    expect(component.filteredList.length).toBe(3);
  });

  it('should call getAllPosts on initialization', () => {
    expect(postService.getAllPosts).toHaveBeenCalled();
  });

  it('should set postsList from service response', () => {
    expect(component.postsList).toEqual(mockPosts);
  });

  it('should initialize filteredList with all posts', () => {
    expect(component.filteredList).toEqual(mockPosts);
  });

  describe('onSearch', () => {
    it('should filter posts by title', () => {
      component.searchKey = 'Angular';
      component.onSearch();
      expect(component.filteredList.length).toBe(1);
      expect(component.filteredList[0].title).toBe('Angular Testing');
    });

    it('should filter posts by body', () => {
      component.searchKey = 'Reactive';
      component.onSearch();
      expect(component.filteredList.length).toBe(1);
      expect(component.filteredList[0].body).toBe('Reactive programming');
    });

    it('should be case-insensitive', () => {
      component.searchKey = 'angular';
      component.onSearch();
      expect(component.filteredList.length).toBe(1);
      expect(component.filteredList[0].title).toBe('Angular Testing');
    });

    it('should return all posts when search key is empty', () => {
      component.searchKey = '';
      component.onSearch();
      expect(component.filteredList.length).toBe(3);
    });

    it('should return no posts when search key matches nothing', () => {
      component.searchKey = 'xyz123nonexistent';
      component.onSearch();
      expect(component.filteredList.length).toBe(0);
    });

    it('should match partial strings', () => {
      component.searchKey = 'Test';
      component.onSearch();
      expect(component.filteredList.length).toBe(1); // 'Angular Testing' title matches 'test'
      expect(component.filteredList[0].title).toBe('Angular Testing');
    });
  });

  describe('getAllTasks', () => {
    it('should refresh postsList and filteredList', () => {
      const newPosts: IPost[] = [
        { userId: 1, id: 10, title: 'New Post', body: 'New body' }
      ];
      postService.getAllPosts.and.returnValue(of(newPosts));

      component.getAllTasks();

      expect(component.postsList.length).toBe(1);
      expect(component.filteredList.length).toBe(1);
      expect(component.postsList[0].title).toBe('New Post');
    });
  });
});
