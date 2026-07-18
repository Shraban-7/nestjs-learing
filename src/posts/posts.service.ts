import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from './interfaces/posts.interface';
import { UpdatePostDto } from './dto/update-post.dto';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  private posts: Post[] = [
    {
      id: 1,
      title: 'Learning NestJS',
      body: 'NestJS is a progressive Node.js framework for building efficient and scalable server-side applications.',
      isPosted: true,
      postAt: new Date('2026-07-18T10:00:00'),
      author: 'Shraban',
      createdAt: new Date('2026-07-17T09:00:00'),
      updatedAt: new Date('2026-07-18T08:30:00'),
    },
    {
      id: 2,
      title: 'Understanding TypeScript',
      body: 'TypeScript adds static typing to JavaScript and helps developers write safer code.',
      isPosted: true,
      postAt: new Date('2026-07-17T14:00:00'),
      author: 'Nasrin',
      createdAt: new Date('2026-07-16T11:00:00'),
    },
    {
      id: 3,
      title: 'My First Post',
      body: 'This is my first post in the NestJS application.',
      isPosted: false,
      postAt: new Date('2026-07-20T10:00:00'),
      author: 'Shrakuat',
      createdAt: new Date('2026-07-18T09:00:00'),
    },
  ];

  findAll() {
    return this.posts;
  }

  findById(id: number): Post {
    const post = this.posts.find((post) => post.id === id);

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return post;
  }

  create(data: CreatePostDto): Post {
    const newPost: Post = {
      id:
        this.posts.length > 0
          ? Math.max(...this.posts.map((post) => post.id)) + 1
          : 1,
      ...data,
      createdAt: new Date(),
    };

    this.posts.push(newPost);

    return newPost;
  }

  update(id:number,data:UpdatePostDto):Post{
    const post = this.findById(id);

    Object.assign(post,{
        ...data,
        updatedAt: new Date()
    })

    return post
  }

  destroy(id:number){
    const post = this.findById(id)

    this.posts = this.posts.filter((post)=>post.id===id)

    return "Post delete successfully"
  }
}
