export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  createdAt: Date;
  likes: number;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  createdAt: Date;
  likes: number;
  comments: Comment[];
  shares: number;
  isLiked?: boolean;
}
