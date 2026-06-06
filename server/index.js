const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const axios = require('axios')
const {
  getPosts,
  getPostById,
  createPost,
  toggleLike,
  addComment,
  replyComment,
  deletePost,
  deleteComment,
  searchPosts
} = require('./data')

const app = express()
const port = process.env.PORT || 3000
const DIFY_BASE_URL = process.env.DIFY_BASE_URL || 'http://101.43.244.125:8088/v1'
const DIFY_API_KEY = process.env.DIFY_API_KEY || 'app-plPX2UbwNtATM2hTpv3XNsRJ'

app.use(cors())
app.use(bodyParser.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: Date.now() })
})

app.get('/api/posts', (req, res) => {
  const page = parseInt(req.query.page, 10) || 1
  const pageSize = parseInt(req.query.pageSize, 10) || 10
  res.json(getPosts(page, pageSize))
})

app.get('/api/posts/:id', (req, res) => {
  const post = getPostById(req.params.id)
  if (!post) {
    return res.status(404).json({ error: '帖子不存在' })
  }
  res.json(post)
})

app.post('/api/posts', (req, res) => {
  const { content, images, author } = req.body
  if (!content || !author || !author.id) {
    return res.status(400).json({ error: '缺少帖子内容或作者信息' })
  }
  const post = createPost({ content, images, author })
  res.status(201).json(post)
})

app.post('/api/posts/:id/like', (req, res) => {
  const result = toggleLike(req.params.id)
  if (!result) {
    return res.status(404).json({ error: '帖子不存在' })
  }
  res.json(result)
})

app.post('/api/posts/:id/comments', (req, res) => {
  const { content, author } = req.body
  if (!content || !author || !author.id) {
    return res.status(400).json({ error: '缺少评论内容或作者信息' })
  }
  const comment = addComment(req.params.id, { content, author })
  if (!comment) {
    return res.status(404).json({ error: '帖子不存在' })
  }
  res.status(201).json(comment)
})

app.post('/api/posts/:id/comments/:commentId/reply', (req, res) => {
  const { content, author } = req.body
  if (!content || !author || !author.id) {
    return res.status(400).json({ error: '缺少回复内容或作者信息' })
  }
  const reply = replyComment(req.params.id, req.params.commentId, { content, author })
  if (!reply) {
    return res.status(404).json({ error: '帖子或评论不存在' })
  }
  res.status(201).json(reply)
})

app.delete('/api/posts/:id', (req, res) => {
  const { userId } = req.body
  if (!userId) {
    return res.status(400).json({ error: '缺少用户 ID' })
  }
  const result = deletePost(req.params.id, userId)
  if (result.error) {
    return res.status(403).json({ error: result.error })
  }
  res.json(result)
})

app.delete('/api/posts/:postId/comments/:commentId', (req, res) => {
  const { userId } = req.body
  if (!userId) {
    return res.status(400).json({ error: '缺少用户 ID' })
  }
  const result = deleteComment(req.params.postId, req.params.commentId, userId)
  if (result.error) {
    return res.status(403).json({ error: result.error })
  }
  res.json(result)
})

app.post('/api/chat', async (req, res) => {
  const { query, conversationId } = req.body
  if (!query) {
    return res.status(400).json({ error: '缺少 query 参数' })
  }

  try {
    const response = await axios.post(`${DIFY_BASE_URL}/chat-messages`, {
      inputs: {},
      query,
      response_mode: 'blocking',
      conversation_id: conversationId || '',
      user: 'wechat-user'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + DIFY_API_KEY
      }
    })

    const data = response.data || {}
    res.json({ answer: data.answer, conversationId: data.conversation_id || conversationId })
  } catch (error) {
    res.status(500).json({ error: 'AI 请求失败', detail: error.message })
  }
})

app.listen(80, '0.0.0.0', () => {
  console.log(`Career planning backend running on http://0.0.0.0:80`)
})
