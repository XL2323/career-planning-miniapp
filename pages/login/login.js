const app = getApp()

Page({
  data: {
    avatarUrl: '',
    nickName: '',
    hasAvatar: false,
    agreed: false,
    loggingIn: false
  },

  onLoad() {
    // 已登录则直接进入主页
    if (app.globalData.isLoggedIn) {
      this.goHome()
    }
  },

  // 选择头像
  onChooseAvatar(e) {
    this.setData({
      avatarUrl: e.detail.avatarUrl,
      hasAvatar: true
    })
  },

  // 昵称输入（type=nickname 的 bindchange，微信返回完整昵称）
  onNicknameChange(e) {
    this.setData({ nickName: e.detail.value })
  },

  // 昵称手动输入
  onNicknameInput(e) {
    this.setData({ nickName: e.detail.value })
  },

  // 同意协议
  toggleAgree() {
    this.setData({ agreed: !this.data.agreed })
  },

  // 执行登录
  doLogin() {
    const { avatarUrl, nickName, loggingIn } = this.data
    if (loggingIn) return

    const name = nickName.trim() || '北邮同学'
    const avatar = avatarUrl || ''

    this.setData({ loggingIn: true })

    // 构造用户信息
    const userInfo = {
      nickName: name,
      avatarUrl: avatar,
      loginTime: Date.now()
    }

    // 保存到全局和本地
    app.saveUserInfo(userInfo)

    // 显示成功提示
    wx.showToast({ title: '登录成功', icon: 'success', duration: 1000 })

    setTimeout(() => {
      this.goHome()
    }, 800)
  },

  // 跳过登录
  skipLogin() {
    const userInfo = {
      nickName: '北邮同学',
      avatarUrl: '',
      loginTime: Date.now()
    }
    app.saveUserInfo(userInfo)
    this.goHome()
  },

  goHome() {
    wx.switchTab({
      url: '/pages/chat/chat',
      fail() {
        wx.reLaunch({ url: '/pages/chat/chat' })
      }
    })
  },

  // 是否可以登录（头像和昵称至少有一个）
  get canLogin() {
    return this.data.agreed || true // 协议可跳过但保留 UI
  },

  // 用 computed 方式支持 binddisabled
  // 实际上 disabled 判断通过 WXML 中的 canLogin 计算
})
