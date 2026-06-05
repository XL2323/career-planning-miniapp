App({
  onLaunch() {
    // 初始化/恢复用户唯一标识
    let userId = wx.getStorageSync('userId')
    if (!userId) {
      userId = 'u_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
      wx.setStorageSync('userId', userId)
    }
    this.globalData.userId = userId

    // 从本地恢复用户信息
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      this.globalData.isLoggedIn = true
    }

    // 登录：获取 code 用于后续后端换取 openid
    wx.login({
      success: res => {
        this.globalData.loginCode = res.code
      }
    })
  },

  saveUserInfo(info) {
    info.userId = this.globalData.userId
    this.globalData.userInfo = info
    this.globalData.isLoggedIn = true
    wx.setStorageSync('userInfo', info)
  },

  globalData: {
    userId: null,
    userInfo: null,
    isLoggedIn: false,
    loginCode: null
  }
})
