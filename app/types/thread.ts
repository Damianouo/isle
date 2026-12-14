export type KeyPoint = {
  tag: string;
  content: string;
  source_urls: string[];
};

export type ThreadDocument = {
  url: string;
  title: string;
  summary: string;
  tags: string[];
  key_points: KeyPoint[];
  saved_at: string;
};

export type ThreadItem = {
  url: string;
  source_url: string;
  type: 'post' | 'reply';
  author: string;
  published_at: string;
  text: string;
  tags: string[];
  like_count: number;
  reply_count: number;
  repost_count: number;
  share_count: number;
};

export type Thread = ThreadDocument & {
  id: string;
  post: ThreadItem;
  replies: ThreadItem[];
};

export type UserThreadEntry = {
  note: string;
  tags: string[];
  hiddenAiTags: string[];
};

export type UserThreadData = {
  version: 1;
  threads: Record<string, UserThreadEntry>;
};
