const { getPosts, toggleLike, addComment, deletePost } = require('../../utils/api.js')
const app = getApp()

Page({
  data: {
    posts: [],
    loading: true,
    refreshing: false,
    hasMore: true,
    page: 1,
    statusBarHeight: '44rpx',
    pageHeight: '100vh',
    userInfo: null,
    userId: ''
  },

  onShow() {
    this.setData({ userInfo: app.globalData.userInfo })
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
    if (this._needRefresh) {
      this._needRefresh = false
      this.setData({ page: 1 })
      this.loadPosts()
    }
    if (this.data.posts.length === 0) {
      this.loadPosts()
    }
  },

  onLoad() {
    const { statusBarHeight } = wx.getSystemInfoSync()
    const tabBarH = 50
    this.setData({
      statusBarHeight: statusBarHeight + 'px',
      pageHeight: `calc(100vh - ${tabBarH}px - env(safe-area-inset-bottom))`,
      userId: app.globalData.userId
    })
    this.loadPosts()
  },

  // 加载帖子
  loadPosts() {
    const { page, refreshing } = this.data
    if (!refreshing) {
      this.setData({ loading: page === 1 })
    }

    getPosts(page).then(res => {
      const posts = page === 1 ? res.list : [...this.data.posts, ...res.list]
      this.setData({
        posts,
        loading: false,
        refreshing: false,
        hasMore: res.hasMore,
        page
      })
    }).catch(() => {
      this.setData({ loading: false, refreshing: false })
      wx.showToast({ title: '加载失败', icon: 'none' })
    })
  },

  // 下拉刷新
  onRefresh() {
    this.setData({ page: 1, refreshing: true })
    this.loadPosts()
  },

  // 上拉加载更多
  onLoadMore() {
    if (!this.data.hasMore || this.data.loading) return
    this.setData({ page: this.data.page + 1 })
    this.loadPosts()
  },

  // 点赞 / 取消点赞
  onLike(e) {
    const { id } = e.currentTarget.dataset
    const posts = this.data.posts.map(p => {
      if (p.id === id) {
        return {
          ...p,
          liked: !p.liked,
          likes: p.liked ? p.likes - 1 : p.likes + 1
        }
      }
      return p
    })
    this.setData({ posts })
    toggleLike(id)
  },

  // 切换评论输入
  onToggleComment(e) {
    const { id } = e.currentTarget.dataset
    const posts = this.data.posts.map(p => {
      if (p.id === id) {
        return { ...p, showCommentInput: !p.showCommentInput, commentInput: '' }
      }
      return { ...p, showCommentInput: false, commentInput: '' }
    })
    this.setData({ posts })
  },

  // 评论输入
  onCommentInput(e) {
    const { id } = e.currentTarget.dataset
    const posts = this.data.posts.map(p => {
      if (p.id === id) {
        return { ...p, commentInput: e.detail.value }
      }
      return p
    })
    this.setData({ posts })
  },

  // 发送评论
  onSubmitComment(e) {
    const { id } = e.currentTarget.dataset
    const post = this.data.posts.find(p => p.id === id)
    if (!post || !post.commentInput.trim()) return

    addComment(id, post.commentInput.trim()).then(comment => {
      const posts = this.data.posts.map(p => {
        if (p.id === id) {
          return {
            ...p,
            comments: [...p.comments, comment],
            commentInput: '',
            showCommentInput: false
          }
        }
        return p
      })
      this.setData({ posts })
      wx.showToast({ title: '评论成功', icon: 'success', duration: 1200 })
    })
  },

  // 去帖子详情
  goDetail(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({ url: '/pages/post-detail/post-detail?id=' + id })
  },

  deletePost(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '删除帖子',
      content: '确定要删除这条帖子吗？',
      success: res => {
        if (res.confirm) {
          deletePost(id).then(() => {
            const posts = this.data.posts.filter(p => p.id !== id)
            this.setData({ posts })
            wx.showToast({ title: '已删除', icon: 'success', duration: 1200 })
          }).catch(err => {
            wx.showToast({ title: err.message || '删除失败', icon: 'none' })
          })
        }
      }
    })
  },

  goProfile() {
    wx.switchTab({ url: '/pages/profile/profile' })
  },

  // 去发帖
  goPost() {
    this._needRefresh = true
    wx.navigateTo({ url: '/pages/post/post' })
  }
})
