const { getPostById, toggleLike, addCommentToPost, replyComment, deletePost, deleteComment } = require('../../utils/api.js')
const app = getApp()

Page({
  data: {
    post: null,
    loading: true,
    commentInput: '',
    replyTo: null,
    liking: false,
    userId: ''
  },

  onLoad(options) {
    const { id } = options
    if (!id) {
      wx.showToast({ title: '帖子不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1000)
      return
    }
    this.postId = id
    this.setData({ userId: app.globalData.userId })
    this.loadPost()
  },

  loadPost() {
    this.setData({ loading: true })
    getPostById(this.postId).then(post => {
      if (!post) {
        wx.showToast({ title: '帖子不存在', icon: 'none' })
        setTimeout(() => wx.navigateBack(), 1000)
        return
      }
      this.setData({ post, loading: false })
    }).catch(() => {
      this.setData({ loading: false })
      wx.showToast({ title: '加载失败', icon: 'none' })
    })
  },

  // 点赞
  onLike() {
    const { post, liking } = this.data
    if (liking) return
    this.setData({ liking: true })
    this.setData({
      post: {
        ...post,
        liked: !post.liked,
        likes: post.liked ? post.likes - 1 : post.likes + 1
      }
    })
    toggleLike(post.id).finally(() => {
      this.setData({ liking: false })
    })
  },

  // 输入评论
  onCommentInput(e) {
    this.setData({ commentInput: e.detail.value })
  },

  // 发送评论
  sendComment() {
    const { commentInput, post, replyTo } = this.data
    const content = commentInput.trim()
    if (!content || !post) return

    const apiCall = replyTo
      ? replyComment(post.id, replyTo.id, content)
      : addCommentToPost(post.id, content)

    apiCall.then(comment => {
      const newPost = { ...post }
      if (replyTo) {
        newPost.comments = [...post.comments, { ...comment, replyTo: replyTo.author }]
      } else {
        newPost.comments = [...post.comments, comment]
      }
      this.setData({
        post: newPost,
        commentInput: '',
        replyTo: null
      })
    })
  },

  // 点击评论 — 回复
  onReplyComment(e) {
    const { id, author } = e.currentTarget.dataset
    this.setData({
      replyTo: { id, author },
      commentInput: '@' + author + ' '
    })
  },

  // 取消回复
  cancelReply() {
    this.setData({
      replyTo: null,
      commentInput: ''
    })
  },

  deletePost() {
    wx.showModal({
      title: '删除帖子',
      content: '确定要删除这条帖子吗？',
      success: res => {
        if (res.confirm) {
          deletePost(this.postId).then(() => {
            wx.showToast({ title: '已删除', icon: 'success', duration: 1200 })
            setTimeout(() => wx.navigateBack(), 1200)
          }).catch(err => {
            wx.showToast({ title: err.message || '删除失败', icon: 'none' })
          })
        }
      }
    })
  },

  deleteComment(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '删除评论',
      content: '确定要删除这条评论吗？',
      success: res => {
        if (res.confirm) {
          deleteComment(this.postId, id).then(() => {
            const post = { ...this.data.post }
            post.comments = post.comments.filter(c => c.id !== id)
            this.setData({ post })
            wx.showToast({ title: '已删除', icon: 'success', duration: 1200 })
          }).catch(err => {
            wx.showToast({ title: err.message || '删除失败', icon: 'none' })
          })
        }
      }
    })
  }
})
