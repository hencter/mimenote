/** Tauri 运行时适配器：唯一直接依赖 `@tauri-apps/api` 的模块。 */

import { convertFileSrc, invoke } from '@tauri-apps/api/core'

import type { IpcAdapter } from './client'

export const tauriAdapter: IpcAdapter = {
  kind: 'tauri',
  async invoke<T>(method: string, args?: Record<string, unknown>): Promise<T> {
    return invoke<T>(method, args)
  },
}

/**
 * 已授权的本地绝对路径 → mimenote 自定义协议 URL（见 ADR-0007 / Issue #35）。
 *
 * 放在这里而不是组件里：`@tauri-apps/api` 的依赖只允许出现在这一个文件中（既有约定），
 * 组件只传已获授权的绝对路径：Windows 转为 `http://mimenote.localhost/…`，
 * macOS/Linux 转为 `mimenote://localhost/…`。宿主在每次 GET 时重新校验。
 */
export function convertAssetUrl(absolutePath: string): string {
  return convertFileSrc(absolutePath, 'mimenote')
}
