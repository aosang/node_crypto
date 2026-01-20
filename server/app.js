import express from 'express'
import cors from 'cors'
import { encryptJSON, decryptJSON } from './crypto.js'

const app = express()
app.use(cors())
// 使用 text 解析器，因为前端发送的是加密字符串
app.use(express.text({ type: '*/*' }))

const dataInfo = [{
  id: 1,
  name: 'John',
  age: 20,
  email: 'john@example.com'
}, {
  id: 2,
  name: 'Jane',
  age: 21,
  email: 'jane@example.com'
}, {
  id: 3,
  name: 'Jim',
  age: 22,
  email: 'jim@example.com'
}]

app.post('/info', (req, res) => {
  try {
    // 解密请求数据（前端发送的是加密字符串）
    // console.log('收到的加密数据:', req.body)
    const decryptedData = decryptJSON(req.body)
    // console.log('解密后的数据:', decryptedData)
    
    // 查找数据
    const info = dataInfo.find(item => item.id === decryptedData.id)
    if (!info) {
      return res.status(404).json({ message: 'Info not found' })
    }
    
    // 加密响应数据
    const encryptedInfo = encryptJSON(info)
    // console.log('加密后的响应:', encryptedInfo)
    
    // 直接发送加密字符串
    res.send(encryptedInfo)
  } catch (error) {
    console.error('处理请求失败:', error)
    res.status(500).json({ message: '服务器错误' })
  }
})

app.listen('3000', () => {
  console.log('server is running on port 3000');
})