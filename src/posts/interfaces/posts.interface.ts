export interface Post {
  id: number;
  title: string;
  body: string;
  isPosted: boolean;
  postAt: Date;
  author: string;
  createdAt: Date;
  updatedAt?: Date;
}
