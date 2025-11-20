'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Post from '@/components/Post';
import PostCreator from '@/components/PostCreator';
import { currentUser, mockPosts } from '@/data/mockData';
import { Post as PostType } from '@/types';

export default function Home() {
  const [posts, setPosts] = useState<PostType[]>(mockPosts);

  const handleCreatePost = (content: string) => {
    const newPost: PostType = {
      id: Date.now().toString(),
      author: currentUser,
      content,
      createdAt: new Date(),
      likes: 0,
      comments: [],
      shares: 0,
      isLiked: false,
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header user={currentUser} />

      <main className="pt-14">
        <div className="max-w-2xl mx-auto px-4 py-4">
          {/* Stories Section Placeholder */}
          <div className="bg-white rounded-lg shadow mb-4 p-4">
            <h2 className="font-semibold text-gray-500 mb-3">Stories</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {/* Create Story */}
              <div className="flex-shrink-0 w-28 h-48 bg-gray-200 rounded-xl relative overflow-hidden cursor-pointer hover:opacity-90 transition">
                <div className="absolute bottom-0 left-0 right-0 bg-white p-2 text-center">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mx-auto -mt-6 border-4 border-white">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-xs font-semibold mt-1">Create story</p>
                </div>
              </div>
              {/* Story placeholders */}
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-28 h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl relative overflow-hidden cursor-pointer hover:opacity-90 transition"
                >
                  <div className="absolute top-2 left-2 w-10 h-10 rounded-full border-4 border-blue-500 overflow-hidden">
                    <img
                      src={`https://i.pravatar.cc/150?img=${i + 10}`}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="absolute bottom-2 left-2 right-2 text-white text-xs font-semibold">
                    User {i}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Post Creator */}
          <PostCreator user={currentUser} onCreatePost={handleCreatePost} />

          {/* Posts Feed */}
          <div>
            {posts.map((post) => (
              <Post key={post.id} post={post} />
            ))}
          </div>

          {/* End of Feed */}
          <div className="text-center py-8 text-gray-500">
            <p className="font-semibold">You&apos;re all caught up</p>
            <p className="text-sm">You&apos;ve seen all new posts from your friends</p>
          </div>
        </div>
      </main>
    </div>
  );
}
