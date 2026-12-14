export type Post = {
  id: string;
  url: string;
  sourceUrl: string;
  type: 'post' | 'reply';
  imgSrc: string;
  author: string;
  published_at: string;
  text: string;
  tags: string[];
  like_count: number;
  reply_count: number;
  repost_count: number;
  share_count: number;
};
