console.log('background is running222')

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('background has received a message from contentScript, and request is ', request)
  if (request.type === 'COUNT') {
    console.log('background has received a message from popup, and count is ', request.data.count)
    sendResponse(request.data.count)
  }
})

// 监听background 初始化完成
