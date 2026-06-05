function getCurrentUser() {
  const app = getApp()
  if (app && app.globalData && app.globalData.userInfo) {
    const u = app.globalData.userInfo
    return {
      id: u.userId || app.globalData.userId || 'u_unknown',
      name: u.nickName || '北邮同学',
      avatar: u.avatarUrl || '🙋',
      badge: '2025届'
    }
  }
  const fallbackId = (app && app.globalData && app.globalData.userId) || 'u_unknown'
  return { id: fallbackId, name: '我', avatar: '🙋', badge: '2025届' }
}

// 模拟用户（带唯一 ID）
const users = [
  { id: 'u_mock_1', name: '小明', avatar: '👨‍🎓', badge: '2024届' },
  { id: 'u_mock_2', name: '思雨', avatar: '👩‍💻', badge: '2025届' },
  { id: 'u_mock_3', name: '浩然', avatar: '🧑‍🔬', badge: '2024届' },
  { id: 'u_mock_4', name: '雨晴', avatar: '👩‍🎨', badge: '2026届' },
  { id: 'u_mock_5', name: '一鸣', avatar: '👨‍💼', badge: '校友' },
  { id: 'u_mock_6', name: '若涵', avatar: '👩‍🔧', badge: '2025届' }
]

function cmt(id, author, content, time, replyTo) {
  const c = { id, author, content, time }
  if (replyTo) c.replyTo = replyTo
  return c
}

const u = users // shorthand

const posts = [
  {
    id: 'p1', author: u[0], authorId: u[0].id,
    content: '今天去面试了字节跳动的后端开发岗，面试官问了很多关于分布式系统的问题，感觉自己准备得还不够充分。有没有前辈可以分享下面试经验？',
    images: [], likes: 24, liked: false,
    comments: [
      cmt('c1', u[4], '字节面试偏爱问 Redis 和消息队列，建议重点准备', 1714800000000),
      cmt('c2', u[3], '学长加油！可以先看看牛客的面经', 1714836000000)
    ],
    time: Date.now() - 3600000 * 3, commentInput: '', showCommentInput: false
  },
  {
    id: 'p2', author: u[1], authorId: u[1].id,
    content: '分享一下我的秋招时间线：\n\n📅 7月：刷 LeetCode（200题）\n📅 8月：投递简历（30+公司）\n📅 9月：密集面试\n📅 10月：收获 offer\n\n关键心得：早投递！早准备！不要等到9月才开始。',
    images: [], likes: 156, liked: false,
    comments: [
      cmt('c3', u[2], '太详细了，收藏了！', 1714700000000),
      cmt('c4', u[0], '请问刷题有什么推荐的方向吗？', 1714701800000),
      cmt('c5', u[1], '建议按标签刷，动态规划和二叉树是高频', 1714703600000)
    ],
    time: Date.now() - 3600000 * 8, commentInput: '', showCommentInput: false
  },
  {
    id: 'p3', author: u[2], authorId: u[2].id,
    content: '有没有同学了解北邮创新创业学院的「雏雁计划」？想报名但是不太清楚具体流程和含金量，求科普 🙏',
    images: [], likes: 42, liked: false,
    comments: [
      cmt('c6', u[5], '我去年参加过，非常有收获！主要是跟导师做项目，最后有答辩', 1714600000000)
    ],
    time: Date.now() - 3600000 * 12, commentInput: '', showCommentInput: false
  },
  {
    id: 'p4', author: u[3], authorId: u[3].id,
    content: '本周五下午2点，教三楼105有腾讯技术分享会，主题是「大模型时代的工程师成长路径」。感兴趣的同学可以一起来！',
    images: [], likes: 89, liked: false,
    comments: [
      cmt('c7', u[4], '已经报名了，到时候见！', 1714500000000),
      cmt('c8', u[0], '请问需要提前报名吗？还是直接去就可以？', 1714507200000),
      cmt('c9', u[3], '直接去就行，不过建议早到占座', 1714510800000)
    ],
    time: Date.now() - 3600000 * 20, commentInput: '', showCommentInput: false
  },
  {
    id: 'p5', author: u[4], authorId: u[4].id,
    content: '毕业五年了，回来看看。给学弟学妹们几个建议：\n\n1. 大一大二打好基础（数学、英语、编程）\n2. 大三尽早找实习，实战经验比什么都重要\n3. 不要盲目考研，想清楚自己要什么\n4. 多参加竞赛和项目，这些是简历的亮点\n5. 珍惜校园时光，工作后真的很怀念',
    images: [], likes: 312, liked: false,
    comments: [
      cmt('c10', u[2], '学长说得太好了，特别是第5点 😭', 1714400000000),
      cmt('c11', u[5], '第3点真的很重要，身边好多同学都是盲目考研', 1714403600000)
    ],
    time: Date.now() - 3600000 * 30, commentInput: '', showCommentInput: false
  },
  {
    id: 'p6', author: u[5], authorId: u[5].id,
    content: '求助！有人知道咱们学校就业指导中心的简历修改服务怎么预约吗？网站上找了半天没找到入口...',
    images: [], likes: 18, liked: false,
    comments: [
      cmt('c12', u[1], '可以直接去就业指导中心前台约，在体育馆旁边那栋楼', 1714300000000)
    ],
    time: Date.now() - 3600000 * 48, commentInput: '', showCommentInput: false
  },
  {
    id: 'p7', author: u[0], authorId: u[0].id,
    content: '推荐一个超级好用的AI工具 —— 咱们的北邮生涯规划助手！可以直接问它各种职业规划、面试技巧、简历修改的问题，回复质量很高 🤖✨',
    images: [], likes: 67, liked: false,
    comments: [
      cmt('c13', u[3], '刚试了一下，确实好用！', 1714200000000)
    ],
    time: Date.now() - 3600000 * 56, commentInput: '', showCommentInput: false
  },
  {
    id: 'p8', author: u[1], authorId: u[1].id,
    content: '深夜思考：选择大厂还是创业公司？\n\n大厂：体系完善、 mentor 带教、简历好看\n创业公司：成长快、权责多、可能有期权\n\n我自己的经历是先去大厂待了两年，学到了规范化的做事方式，然后跳去了创业公司。大家怎么看？',
    images: [], likes: 203, liked: false,
    comments: [
      cmt('c14', u[2], '分析得很透彻，这个问题我也纠结过', 1714100000000),
      cmt('c15', u[4], '应届生建议先去大厂，培养好的工作习惯', 1714105400000)
    ],
    time: Date.now() - 3600000 * 72, commentInput: '', showCommentInput: false
  }
]

let nextId = 9

function formatRelativeTime(timestamp) {
  const now = Date.now()
  const diff = now - timestamp
  const minute = 60000
  const hour = 3600000
  const day = 86400000

  if (diff < minute) return '刚刚'
  if (diff < hour) return Math.floor(diff / minute) + '分钟前'
  if (diff < day) return Math.floor(diff / hour) + '小时前'
  if (diff < day * 7) return Math.floor(diff / day) + '天前'
  return new Date(timestamp).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' })
}

function getPosts(page = 1, pageSize = 10) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * pageSize
      const list = posts.slice(start, start + pageSize).map(p => ({
        ...p,
        timeText: formatRelativeTime(p.time)
      }))
      resolve({
        list,
        hasMore: start + pageSize < posts.length,
        total: posts.length
      })
    }, 300)
  })
}

function createPost(content, images = []) {
  return new Promise((resolve) => {
    const user = getCurrentUser()
    const newPost = {
      id: 'p' + (nextId++),
      author: user,
      authorId: user.id,
      content,
      images,
      likes: 0,
      liked: false,
      comments: [],
      time: Date.now(),
      timeText: '刚刚',
      commentInput: '',
      showCommentInput: false
    }
    posts.unshift(newPost)
    resolve(newPost)
  })
}

function getPostById(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const post = posts.find(p => p.id === id)
      if (!post) return resolve(null)
      resolve({
        ...post,
        timeText: formatRelativeTime(post.time),
        comments: post.comments.map(c => ({
          ...c,
          timeText: formatRelativeTime(c.time)
        }))
      })
    }, 150)
  })
}

function deletePost(postId, userId) {
  return new Promise((resolve, reject) => {
    const idx = posts.findIndex(p => p.id === postId)
    if (idx === -1) return reject(new Error('帖子不存在'))
    if (posts[idx].authorId !== userId) return reject(new Error('无权删除此帖子'))
    posts.splice(idx, 1)
    resolve(true)
  })
}

function addCommentToPost(postId, content) {
  return new Promise((resolve) => {
    const post = posts.find(p => p.id === postId)
    if (!post) return resolve(null)
    const user = getCurrentUser()
    const comment = {
      id: 'c_' + Date.now(),
      author: user,
      content,
      time: Date.now(),
      timeText: '刚刚'
    }
    post.comments.push(comment)
    resolve(comment)
  })
}

function replyComment(postId, commentId, content) {
  return new Promise((resolve) => {
    const post = posts.find(p => p.id === postId)
    if (!post) return resolve(null)
    const parent = post.comments.find(c => c.id === commentId)
    const user = getCurrentUser()
    const reply = {
      id: 'cr_' + Date.now(),
      author: user,
      content,
      replyTo: parent ? parent.author.name : undefined,
      time: Date.now(),
      timeText: '刚刚'
    }
    post.comments.push(reply)
    resolve(reply)
  })
}

function deleteComment(postId, commentId, userId) {
  return new Promise((resolve, reject) => {
    const post = posts.find(p => p.id === postId)
    if (!post) return reject(new Error('帖子不存在'))
    const idx = post.comments.findIndex(c => c.id === commentId)
    if (idx === -1) return reject(new Error('评论不存在'))
    if (post.comments[idx].author.id !== userId) return reject(new Error('无权删除此评论'))
    post.comments.splice(idx, 1)
    resolve(true)
  })
}

function searchPosts(query) {
  if (!query || !query.trim()) return []
  const keywords = query.split(/[\s,，。？?！!、]+/).filter(k => k.length > 0)
  if (keywords.length === 0) return []

  const scored = posts.map(p => {
    let score = 0
    const content = p.content.toLowerCase()
    const authorName = p.author.name.toLowerCase()
    keywords.forEach(kw => {
      const lower = kw.toLowerCase()
      const count = (content.match(new RegExp(lower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length
      score += count * 10
      if (authorName.includes(lower)) score += 5
    })
    return { post: p, score }
  })

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(s => ({
      id: s.post.id,
      author: s.post.author.name,
      content: s.post.content.slice(0, 100),
      likes: s.post.likes
    }))
}

module.exports = {
  getPosts,
  createPost,
  getPostById,
  deletePost,
  addCommentToPost,
  replyComment,
  deleteComment,
  searchPosts,
  formatRelativeTime
}
