const users = [
  { id: 'u_mock_1', name: '小明', avatar: '👨‍🎓', badge: '2024届' },
  { id: 'u_mock_2', name: '思雨', avatar: '👩‍💻', badge: '2025届' },
  { id: 'u_mock_3', name: '浩然', avatar: '🧑‍🔬', badge: '2024届' },
  { id: 'u_mock_4', name: '雨晴', avatar: '👩‍🎨', badge: '2026届' },
  { id: 'u_mock_5', name: '一鸣', avatar: '👨‍💼', badge: '校友' },
  { id: 'u_mock_6', name: '若涵', avatar: '👩‍🔧', badge: '2025届' }
]

function formatRelativeTime(timestamp) {
  const diff = Date.now() - timestamp
  const minute = 60000
  const hour = 3600000
  const day = 86400000

  if (diff < minute) return '刚刚'
  if (diff < hour) return Math.floor(diff / minute) + '分钟前'
  if (diff < day) return Math.floor(diff / hour) + '小时前'
  if (diff < day * 7) return Math.floor(diff / day) + '天前'
  return new Date(timestamp).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })
}

function cmt(id, author, content, time, replyTo) {
  const comment = { id, author, content, time }
  if (replyTo) comment.replyTo = replyTo
  return comment
}

const posts = [
  {
    id: 'p1', author: users[0], authorId: users[0].id,
    content: '今天去面试了字节跳动的后端开发岗，面试官问了很多关于分布式系统的问题，感觉自己准备得还不够充分。有没有前辈可以分享下面试经验？',
    images: [], likes: 24, liked: false,
    comments: [
      cmt('c1', users[4], '字节面试偏爱问 Redis 和消息队列，建议重点准备', Date.now() - 3600000 * 4),
      cmt('c2', users[3], '学长加油！可以先看看牛客的面经', Date.now() - 3600000 * 3)
    ],
    time: Date.now() - 3600000 * 3
  },
  {
    id: 'p2', author: users[1], authorId: users[1].id,
    content: '分享一下我的秋招时间线：\n\n📅 7月：刷 LeetCode（200题）\n📅 8月：投递简历（30+公司）\n📅 9月：密集面试\n📅 10月：收获 offer\n\n关键心得：早投递！早准备！不要等到9月才开始。',
    images: [], likes: 156, liked: false,
    comments: [
      cmt('c3', users[2], '太详细了，收藏了！', Date.now() - 3600000 * 10),
      cmt('c4', users[0], '请问刷题有什么推荐的方向吗？', Date.now() - 3600000 * 9.5),
      cmt('c5', users[1], '建议按标签刷，动态规划和二叉树是高频', Date.now() - 3600000 * 9)
    ],
    time: Date.now() - 3600000 * 8
  },
  {
    id: 'p3', author: users[2], authorId: users[2].id,
    content: '有没有同学了解北邮创新创业学院的「雏雁计划」？想报名但是不太清楚具体流程和含金量，求科普 🙏',
    images: [], likes: 42, liked: false,
    comments: [
      cmt('c6', users[5], '我去年参加过，非常有收获！主要是跟导师做项目，最后有答辩', Date.now() - 3600000 * 11)
    ],
    time: Date.now() - 3600000 * 12
  }
]

let nextPostId = 4
let nextCommentId = 100

function getPosts(page = 1, pageSize = 10) {
  const start = (page - 1) * pageSize
  const list = posts.slice(start, start + pageSize).map(p => ({
    ...p,
    timeText: formatRelativeTime(p.time),
    comments: p.comments.map(c => ({
      ...c,
      timeText: formatRelativeTime(c.time)
    }))
  }))
  return {
    list,
    hasMore: start + pageSize < posts.length,
    total: posts.length
  }
}

function getPostById(id) {
  const post = posts.find(item => item.id === id)
  if (!post) return null
  return {
    ...post,
    timeText: formatRelativeTime(post.time),
    comments: post.comments.map(c => ({
      ...c,
      timeText: formatRelativeTime(c.time)
    }))
  }
}

function createPost({ content, images, author }) {
  const post = {
    id: 'p' + nextPostId++,
    author,
    authorId: author.id,
    content,
    images: images || [],
    likes: 0,
    liked: false,
    comments: [],
    time: Date.now()
  }
  posts.unshift(post)
  return { ...post, timeText: formatRelativeTime(post.time), comments: [] }
}

function toggleLike(postId) {
  const post = posts.find(item => item.id === postId)
  if (!post) return null
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
  return { likes: post.likes, liked: post.liked }
}

function addComment(postId, { content, author }) {
  const post = posts.find(item => item.id === postId)
  if (!post) return null
  const comment = {
    id: 'c' + nextCommentId++,
    author,
    content,
    time: Date.now()
  }
  post.comments.push(comment)
  return { ...comment, timeText: formatRelativeTime(comment.time) }
}

function replyComment(postId, commentId, { content, author }) {
  const post = posts.find(item => item.id === postId)
  if (!post) return null
  const parent = post.comments.find(item => item.id === commentId)
  const reply = {
    id: 'c' + nextCommentId++,
    author,
    content,
    replyTo: parent ? parent.author.name : undefined,
    time: Date.now()
  }
  post.comments.push(reply)
  return { ...reply, timeText: formatRelativeTime(reply.time) }
}

function deletePost(postId, userId) {
  const index = posts.findIndex(item => item.id === postId)
  if (index === -1) return { error: '帖子不存在' }
  if (posts[index].authorId !== userId) return { error: '无权删除此帖子' }
  posts.splice(index, 1)
  return { success: true }
}

function deleteComment(postId, commentId, userId) {
  const post = posts.find(item => item.id === postId)
  if (!post) return { error: '帖子不存在' }
  const index = post.comments.findIndex(item => item.id === commentId)
  if (index === -1) return { error: '评论不存在' }
  if (post.comments[index].author.id !== userId) return { error: '无权删除此评论' }
  post.comments.splice(index, 1)
  return { success: true }
}

function searchPosts(query) {
  if (!query || !query.trim()) return []
  const keywords = query.split(/[\s,，。？?！!、]+/).filter(k => k)
  const scored = posts.map(post => {
    let score = 0
    const content = post.content.toLowerCase()
    const authorName = post.author.name.toLowerCase()
    keywords.forEach(kw => {
      const lower = kw.toLowerCase()
      const matchCount = (content.match(new RegExp(lower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length
      score += matchCount * 10
      if (authorName.includes(lower)) score += 5
    })
    return { post, score }
  })

  return scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(item => ({
      id: item.post.id,
      author: item.post.author.name,
      content: item.post.content.slice(0, 100),
      likes: item.post.likes
    }))
}

module.exports = {
  users,
  getPosts,
  getPostById,
  createPost,
  toggleLike,
  addComment,
  replyComment,
  deletePost,
  deleteComment,
  searchPosts
}
