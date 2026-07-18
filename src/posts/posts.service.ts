import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from 'src/prisma/prisma.service';

import { UpdatePostDto } from './dto/update-post.dto';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.posts.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findById(id: number) {
    const post = await this.prisma.posts.findUnique({
      where: {
        id,
      },
    });

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return post;
  }

  async create(data: CreatePostDto) {
    return await this.prisma.posts.create({
      data,
    });
  }

  async update(id: number, data: UpdatePostDto) {
    await this.findById(id);

    return await this.prisma.posts.update({
      where: {
        id,
      },
      data,
    });
  }

  async destroy(id: number) {
    await this.findById(id);

    return await this.prisma.posts.delete({
      where: {
        id,
      },
    });
  }
}
