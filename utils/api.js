// 请确保后台服务已在本机启动：127.0.0.1:3000
const { BACKEND_BASE_URL } = require('./config.js')

function request({ url, method = 'GET', data = {} }) {
  return new Promise((resolve, reject) => {
    wx.request({
      url,
      method,
      header: {
        'Content-Type': 'application/json'
      },
      data,
      success(res) {
        const status = res.statusCode
        if (status >= 200 && status < 300) {
          resolve(res.data)
        } else {
          reject(new Error(res.data && res.data.error ? res.data.error : '请求失败'))
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
}

function getCurrentUser() {
  const app = getApp()
  const userId = app && app.globalData && app.globalData.userId
  const userInfo = app && app.globalData && app.globalData.userInfo
  return {
    id: userId || 'u_unknown',
    name: (userInfo && userInfo.nickName) || '北邮同学',
    avatar: (userInfo && userInfo.avatarUrl) || '🙋',
    badge: '2025届'
  }
}

function chatDify(query, conversationId = '') {
  return request({
    url: `${BACKEND_BASE_URL}/chat`,
    method: 'POST',
    data: { query, conversationId }
  })
}

function getPosts(page = 1, pageSize = 10) {
  return request({
    url: `${BACKEND_BASE_URL}/posts?page=${page}&pageSize=${pageSize}`
  })
}

function createPost(content, images = []) {
  return request({
    url: `${BACKEND_BASE_URL}/posts`,
    method: 'POST',
    data: {
      content,
      images,
      author: getCurrentUser()
    }
  })
}

function toggleLike(postId) {
  return request({
    url: `${BACKEND_BASE_URL}/posts/${postId}/like`,
    method: 'POST'
  })
}

function addComment(postId, content) {
  return request({
    url: `${BACKEND_BASE_URL}/posts/${postId}/comments`,
    method: 'POST',
    data: {
      content,
      author: getCurrentUser()
    }
  })
}

function getPostById(id) {
  return request({
    url: `${BACKEND_BASE_URL}/posts/${id}`
  })
}

function addCommentToPost(postId, content) {
  return addComment(postId, content)
}

function replyComment(postId, commentId, content) {
  return request({
    url: `${BACKEND_BASE_URL}/posts/${postId}/comments/${commentId}/reply`,
    method: 'POST',
    data: {
      content,
      author: getCurrentUser()
    }
  })
}

function deletePost(postId) {
  return request({
    url: `${BACKEND_BASE_URL}/posts/${postId}`,
    method: 'DELETE',
    data: {
      userId: getCurrentUser().id
    }
  })
}

function deleteComment(postId, commentId) {
  return request({
    url: `${BACKEND_BASE_URL}/posts/${postId}/comments/${commentId}`,
    method: 'DELETE',
    data: {
      userId: getCurrentUser().id
    }
  })
}

module.exports = {
  chatDify,
  getPosts,
  createPost,
  toggleLike,
  addComment,
  getPostById,
  addCommentToPost,
  replyComment,
  deletePost,
  deleteComment
}
