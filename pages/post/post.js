const { createPost } = require('../../utils/api.js')

Page({
  data: {
    content: '',
    images: [],
    uploading: false,
    maxImages: 9,
    maxLength: 2000,
    hasContent: false
  },

  onInput(e) {
    const content = e.detail.value
    this.setData({ content, hasContent: content.trim().length > 0 })
  },

  // 选择图片
  chooseImage() {
    const { images, maxImages } = this.data
    const remain = maxImages - images.length
    if (remain <= 0) {
      wx.showToast({ title: '最多9张图片', icon: 'none' })
      return
    }
    wx.chooseImage({
      count: remain,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: res => {
        this.setData({
          images: [...images, ...res.tempFilePaths]
        })
      }
    })
  },

  // 删除图片
  deleteImage(e) {
    const { index } = e.currentTarget.dataset
    const images = this.data.images.filter((_, i) => i !== index)
    this.setData({ images })
  },

  // 预览图片
  previewImage(e) {
    const { url } = e.currentTarget.dataset
    wx.previewImage({
      urls: this.data.images,
      current: url
    })
  },

  // 发布
  submitPost() {
    const { content, images, uploading, maxLength } = this.data
    if (uploading) return

    const text = content.trim()
    if (!text) {
      wx.showToast({ title: '请输入内容', icon: 'none' })
      return
    }
    if (text.length > maxLength) {
      wx.showToast({ title: '内容超过字数限制', icon: 'none' })
      return
    }

    this.setData({ uploading: true })
    wx.showLoading({ title: '发布中...', mask: true })

    createPost(text, images).then(() => {
      wx.hideLoading()
      wx.showToast({ title: '发布成功', icon: 'success', duration: 1500 })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }).catch(() => {
      wx.hideLoading()
      this.setData({ uploading: false })
      wx.showToast({ title: '发布失败', icon: 'none' })
    })
  }
})
