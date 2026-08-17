import type { ComponentType } from 'react'
import JsonFormatter from './JsonFormatter'
import Timestamp from './Timestamp'
import RegexTester from './RegexTester'
import Base64Tool from './Base64Tool'
import HashTool from './HashTool'
import UrlTool from './UrlTool'
import UuidTool from './UuidTool'
import JwtTool from './JwtTool'
import ColorTool from './ColorTool'
import JsonYamlTool from './JsonYamlTool'
import TextStatsTool from './TextStatsTool'

export interface ToolMeta {
  id: string
  name: string
  desc: string
  icon: string
  Component: ComponentType
}

export const tools: ToolMeta[] = [
  { id: 'json', name: 'JSON 格式化', desc: '美化 / 压缩 / 校验', icon: 'json', Component: JsonFormatter },
  { id: 'timestamp', name: '时间戳转换', desc: '时间戳 ⇄ 日期', icon: 'clock', Component: Timestamp },
  { id: 'regex', name: '正则测试', desc: '匹配高亮与分组', icon: 'regex', Component: RegexTester },
  { id: 'base64', name: 'Base64', desc: 'UTF-8 编解码', icon: 'base64', Component: Base64Tool },
  { id: 'hash', name: 'Hash 摘要', desc: 'SHA-1/256/384/512', icon: 'hash', Component: HashTool },
  { id: 'url', name: 'URL 编解码', desc: 'encode / decode', icon: 'link', Component: UrlTool },
  { id: 'uuid', name: 'UUID 生成', desc: 'v4 随机标识', icon: 'uuid', Component: UuidTool },
  { id: 'jwt', name: 'JWT 解析', desc: '解码 Header/Payload', icon: 'jwt', Component: JwtTool },
  { id: 'color', name: '颜色转换', desc: 'HEX/RGB/HSL', icon: 'color', Component: ColorTool },
  { id: 'jsonyaml', name: 'JSON ⇄ YAML', desc: '双向转换', icon: 'file', Component: JsonYamlTool },
  { id: 'textstats', name: '文本统计', desc: '字符/词/行/字节', icon: 'text', Component: TextStatsTool },
]
