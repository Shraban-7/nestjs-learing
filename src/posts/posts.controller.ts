import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

import type { ApiResponse } from 'src/common/interfaces/api-response.interface';
import type { Posts as PostType } from 'src/generated/prisma/client';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async allPost(
    @Query('search') search?: string,
  ): Promise<ApiResponse<PostType[]>> {
    const posts = await this.postService.findAll();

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
  async getPost(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse<PostType>> {
    const post = await this.postService.findById(id);

    return {
      message: 'Post loaded successfully',
      data: post,
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createPost(
    @Body() postData: CreatePostDto,
  ): Promise<ApiResponse<PostType>> {
    const post = await this.postService.create(postData);

    return {
      message: 'Post created successfully',
      data: post,
    };
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() postData: UpdatePostDto,
  ): Promise<ApiResponse<PostType>> {
    const post = await this.postService.update(id, postData);

    return {
      message: 'Post updated successfully',
      data: post,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deletePost(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ApiResponse> {
    await this.postService.destroy(id);

    return {
      message: 'Post deleted successfully',
    };
  }
}
