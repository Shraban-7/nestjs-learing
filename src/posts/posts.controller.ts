import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Patch,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import type { Post as PostInterface } from './interfaces/posts.interface';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  allPost(@Query('search') search?: string): ApiResponse<PostInterface[]> {
    const posts = this.postService.findAll();

    const filteredPosts = search
      ? posts.filter((post) =>
          post.title.toLowerCase().includes(search.toLowerCase()),
        )
      : posts;

    return {
      message: 'Posts loaded successfully',
      data: filteredPosts,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  getPost(@Param('id', ParseIntPipe) id: number): ApiResponse<PostInterface> {
    const post = this.postService.findById(id);

    return {
      message: 'Post loaded successfully',
      data: post,
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createPost(@Body() postData: CreatePostDto): ApiResponse<PostInterface> {
    const post = this.postService.create(postData);

    return {
      message: 'Post created successfully',
      data: post,
    };
  }


  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() postData: UpdatePostDto,
  ): ApiResponse<PostInterface> {
    const post = this.postService.update(id, postData);

    return {
      message: 'Post updated successfully',
      data: post,
    };
  }


  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  deletePost(@Param('id', ParseIntPipe) id: number): ApiResponse<PostInterface> {
    const post = this.postService.destroy(id);

    return {
      message: 'Post deleted successfully',
    };
  }
}
