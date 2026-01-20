import CryptoJS from 'crypto-js'
import dotenv from 'dotenv'

dotenv.config()

// 密钥（需要与前端一致）
const SECRET_KEY = process.env.SECRET_KEY || ''

if (!SECRET_KEY) {
  throw new Error('SECRET_KEY is not set')
}

/**
 * 加密数据（使用 crypto-js，与前端兼容）
 * @param {string} text - 要加密的文本
 * @returns {string} - 加密后的数据
 */
export function encrypt(text) {
  try {
    return CryptoJS.AES.encrypt(text, SECRET_KEY).toString()
  } catch (error) {
    console.error('加密失败:', error)
    throw new Error('数据加密失败')
  }
}

/**
 * 解密数据
 * @param {string} encryptedText - 加密的文本
 * @returns {string} - 解密后的原始文本
 */
export function decrypt(encryptedText) {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedText, SECRET_KEY)
    const decrypted = bytes.toString(CryptoJS.enc.Utf8)
    
    if (!decrypted) {
      throw new Error('解密失败，密钥可能不正确')
    }
    
    return decrypted
  } catch (error) {
    console.error('解密失败:', error)
    throw new Error('数据解密失败')
  }
}

/**
 * 加密 JSON 对象
 * @param {Object} data - 要加密的对象
 * @returns {string} - 加密后的字符串
 */
export function encryptJSON(data) {
  const jsonString = JSON.stringify(data)
  return encrypt(jsonString)
}

/**
 * 解密 JSON 对象
 * @param {string} encryptedText - 加密的字符串
 * @returns {Object} - 解密后的对象
 */
export function decryptJSON(encryptedText) {
  const decryptedString = decrypt(encryptedText)
  return JSON.parse(decryptedString)
}
