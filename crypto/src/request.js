import axios from 'axios'
import crypto from 'crypto-js'

const request = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 5000
})

// 从 Vite 环境变量获取密钥
const SECRET_KEY = import.meta.env.VITE_SECRET_KEY

// 请求拦截，加密请求数据
request.interceptors.request.use(config => {
  config.data = crypto.AES.encrypt(JSON.stringify(config.data), SECRET_KEY).toString()
  return config
}, error => {
  return Promise.reject(error)
})

// 响应拦截，解密响应数据
request.interceptors.response.use(response => {
  response.data = JSON.parse(crypto.AES.decrypt(response.data, SECRET_KEY).toString(crypto.enc.Utf8))
  return response
}, error => {
  return Promise.reject(error)
})

export default request