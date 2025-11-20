import { Post, User } from '@/types';

export const currentUser: User = {
  id: '1',
  name: 'John Doe',
  avatar: 'https://i.pravatar.cc/150?img=1',
};

export const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      id: '2',
      name: 'Jane Smith',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    content: 'Just finished an amazing hike at the mountains! The view was absolutely breathtaking. Nature really has a way of putting things in perspective.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 42,
    comments: [
      {
        id: 'c1',
        author: {
          id: '3',
          name: 'Mike Johnson',
          avatar: 'https://i.pravatar.cc/150?img=3',
        },
        content: 'Looks amazing! Where is this?',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
        likes: 3,
      },
      {
        id: 'c2',
        author: {
          id: '4',
          name: 'Sarah Wilson',
          avatar: 'https://i.pravatar.cc/150?img=9',
        },
        content: 'I need to visit this place!',
        createdAt: new Date(Date.now() - 30 * 60 * 1000),
        likes: 1,
      },
    ],
    shares: 5,
    isLiked: false,
  },
  {
    id: '2',
    author: {
      id: '5',
      name: 'Alex Chen',
      avatar: 'https://i.pravatar.cc/150?img=8',
    },
    content: 'Excited to announce that I just got accepted into my dream graduate program! Hard work really does pay off. Thank you everyone for your support!',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    likes: 128,
    comments: [
      {
        id: 'c3',
        author: {
          id: '1',
          name: 'John Doe',
          avatar: 'https://i.pravatar.cc/150?img=1',
        },
        content: 'Congratulations! Well deserved!',
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
        likes: 5,
      },
    ],
    shares: 12,
    isLiked: true,
  },
  {
    id: '3',
    author: {
      id: '6',
      name: 'Emily Davis',
      avatar: 'https://i.pravatar.cc/150?img=10',
    },
    content: 'Made this delicious homemade pasta from scratch today. First time trying and it turned out better than expected!',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&q=80',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    likes: 89,
    comments: [],
    shares: 3,
    isLiked: false,
  },
  {
    id: '4',
    author: {
      id: '7',
      name: 'David Kim',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    content: 'Working on some new code today. Building a full-stack application with Next.js and loving every moment of it. The developer experience is incredible!',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    likes: 56,
    comments: [
      {
        id: 'c4',
        author: {
          id: '8',
          name: 'Lisa Park',
          avatar: 'https://i.pravatar.cc/150?img=15',
        },
        content: 'Next.js is the best! What are you building?',
        createdAt: new Date(Date.now() - 11 * 60 * 60 * 1000),
        likes: 2,
      },
    ],
    shares: 8,
    isLiked: false,
  },
  {
    id: '5',
    author: {
      id: '9',
      name: 'Rachel Green',
      avatar: 'https://i.pravatar.cc/150?img=20',
    },
    content: 'Sunset at the beach today was something else. Sometimes you just need to stop and appreciate the little things in life.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    likes: 234,
    comments: [
      {
        id: 'c5',
        author: {
          id: '10',
          name: 'Tom Baker',
          avatar: 'https://i.pravatar.cc/150?img=7',
        },
        content: 'Stunning photo!',
        createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000),
        likes: 8,
      },
    ],
    shares: 15,
    isLiked: true,
  },
];
