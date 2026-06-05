const { chatDify } = require('../../utils/api.js')
const { searchPosts } = require('../../utils/mock.js')

Page({
  data: {
    messages: [],
    inputValue: '',
    loading: false,
    scrollToView: '',
    conversationId: '',
    pageHeight: '100vh',
    userInfo: null,
    statusBarH: '44rpx'
  },

  onLoad() {
    const { windowHeight, statusBarHeight } = wx.getSystemInfoSync()
    const tabBarH = 50
    this.setData({
      pageHeight: `calc(100vh - ${tabBarH}px - env(safe-area-inset-bottom))`,
      statusBarH: statusBarHeight + 'px'
    })
    this.setData({
      messages: [{
        id: 'welcome',
        role: 'ai',
        content: '你好！我是北邮生涯规划助手，有什么我可以帮你的吗？'
      }]
    })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
    const app = getApp()
    if (!app.globalData.isLoggedIn) {
      wx.navigateTo({ url: '/pages/login/login' })
    }
    this.setData({ userInfo: app.globalData.userInfo })
  },

  onInput(e) {
    this.setData({ inputValue: e.detail.value })
  },

  tapSuggestion(e) {
    const text = e.currentTarget.dataset.text
    if (!text) return
    this.setData({ inputValue: text })
    this.sendMessage(text)
  },

  sendMessage(e) {
    const { inputValue, loading } = this.data
    const content = (typeof e === 'string' ? e : inputValue).trim()
    if (!content || loading) return

    const userMsg = { id: this.genId(), role: 'user', content }
    this.setData({
      messages: [...this.data.messages, userMsg],
      inputValue: '',
      loading: true
    })
    this.scrollToBottom()

    // 搜索相关社区帖子作为上下文
    const matchedPosts = searchPosts(content)
    let query = content
    if (matchedPosts.length > 0) {
      const postList = matchedPosts.map(p =>
        `[post:${p.id}] ${p.author}：${p.content}... | ${p.likes}赞`
      ).join('\n')
      query = `用户提问：${content}\n\n以下是社区中相关的讨论帖子，你可以参考：\n${postList}\n\n请优先结合以上社区帖子内容来回答用户的问题。在回答中引用相关帖子时，请使用 [post:帖子ID] 的格式。`
    }

    chatDify(query, this.data.conversationId)
      .then(({ answer, conversationId }) => {
        // 解析回答中的 [post:pid] 引用，拆分为 segments
        const segments = this.parsePostRefs(answer)
        this.setData({
          messages: [...this.data.messages, { id: this.genId(), role: 'ai', content: answer, segments }],
          loading: false,
          conversationId
        })
        this.scrollToBottom()
      })
      .catch(() => {
        this.setData({
          messages: [...this.data.messages, { id: this.genId(), role: 'ai', content: '抱歉，请求失败了，请检查网络后重试。' }],
          loading: false
        })
        this.scrollToBottom()
      })
  },

  // 解析 AI 回复中的 [post:pid] 引用
  parsePostRefs(text) {
    const parts = []
    const regex = /\[post:(p\d+)\]/g
    let lastIndex = 0
    let match
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: 'text', content: text.slice(lastIndex, match.index) })
      }
      parts.push({ type: 'postRef', postId: match[1], label: match[0] })
      lastIndex = match.index + match[0].length
    }
    if (lastIndex < text.length) {
      parts.push({ type: 'text', content: text.slice(lastIndex) })
    }
    return parts.length > 0 ? parts : [{ type: 'text', content: text }]
  },

  copyMessage(e) {
    const content = e.currentTarget.dataset.content
    if (!content) return
    wx.setClipboardData({
      data: content,
      success() { wx.showToast({ title: '已复制', icon: 'success', duration: 1500 }) }
    })
  },

  goProfile() {
    wx.switchTab({ url: '/pages/profile/profile' })
  },

  goPostDetail(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({ url: '/pages/post-detail/post-detail?id=' + id })
  },

  scrollToBottom() {
    setTimeout(() => {
      this.setData({ scrollToView: 'msg-bottom' })
    }, 100)
  },

  genId() {
    return 'msg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8)
  }
})
