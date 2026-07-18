import {
  Body,
  Controller,
  Get,
  Param,
  Post as HttpPost,
  Query,
  Patch,
  Delete,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import type { Post } from './interfaces/posts.interface';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Get()
  allPost(@Query('search') search?: string): Post[] {
    const posts = this.postService.findAll();

    if (search) {
      return posts.filter((post) => {
        return post.title.toLowerCase().includes(search.toLowerCase());
      });
    }
    return posts;
  }

  @Get('/:id')
  getPost(@Param('id') id: string): Post {
    return this.postService.findById(Number(id));
  }

  @HttpPost()
  createPost(
    @Body() postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>,
  ): Post {
    return this.postService.create(postData);
  }

  @Patch('/:id')
  update(
    @Param('id') id: string,
    @Body() postData: Partial<Omit<Post, 'id' | 'createdAt'>>,
  ): Post {
    return this.postService.update(Number(id), postData);
  }

  @Delete('/:id')
  destroy(@Param('id') id:string) {
    return this.postService.destroy(Number(id));
  }
}
