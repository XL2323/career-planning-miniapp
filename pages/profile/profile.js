const app = getApp()
const { getPosts, deletePost } = require('../../utils/api.js')

Page({
  data: {
    userInfo: null,
    tab: 'posts',
    myPosts: [],
    receivedComments: [],
    totalLikes: 0,
    totalComments: 0,
    loading: true,
    pageHeight: '100vh'
  },

  onLoad() {
    const info = app.globalData.userInfo
    this.setData({ userInfo: info || { nickName: '北邮同学', avatarUrl: '' } })
    const tabBarH = 50
    this.setData({
      pageHeight: `calc(100vh - ${tabBarH}px - env(safe-area-inset-bottom))`
    })
    this.loadData()
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
  },

  loadData() {
    const userId = app.globalData.userId
    getPosts(1, 50).then(res => {
      const myPosts = res.list.filter(p => p.authorId === userId)
      const totalLikes = myPosts.reduce((sum, p) => sum + p.likes, 0)

      const receivedComments = []
      myPosts.forEach(p => {
        p.comments.forEach(c => {
          if (c.author.id !== userId) {
            receivedComments.push({
              ...c,
              postId: p.id,
              postContent: p.content,
              timeText: p.timeText
            })
          }
        })
      })
      receivedComments.sort((a, b) => b.time - a.time)

      this.setData({
        myPosts,
        receivedComments,
        totalLikes,
        totalComments: receivedComments.length,
        loading: false
      })
    }).catch(() => {
      this.setData({ loading: false })
    })
  },

  switchTab(e) {
    const { tab } = e.currentTarget.dataset
    this.setData({ tab })
  },

  deletePost(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '删除帖子',
      content: '确定要删除这条帖子吗？',
      success: res => {
        if (res.confirm) {
          deletePost(id).then(() => {
            this.loadData()
            wx.showToast({ title: '已删除', icon: 'success', duration: 1200 })
          }).catch(err => {
            wx.showToast({ title: err.message || '删除失败', icon: 'none' })
          })
        }
      }
    })
  },

  goDetail(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({ url: '/pages/post-detail/post-detail?id=' + id })
  },

  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: res => {
        if (res.confirm) {
          app.globalData.userInfo = null
          app.globalData.isLoggedIn = false
          wx.removeStorageSync('userInfo')
          wx.navigateBack()
        }
      }
    })
  }
})
