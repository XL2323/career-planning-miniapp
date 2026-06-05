Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/chat/chat', text: 'AI 助手', icon: 'ai' },
      { pagePath: '/pages/community/community', text: '社区', icon: 'community' },
      { pagePath: '/pages/profile/profile', text: '我的', icon: 'profile' }
    ]
  },

  methods: {
    switchTab(e) {
      const { index, path } = e.currentTarget.dataset
      if (this.data.selected === index) return
      wx.switchTab({ url: path })
    }
  }
})
