import type { RequestConfig } from './types'

export const httpBaseURL = import.meta.env.VITE_API_BASE_URL || ''

function request<T>(config: RequestConfig) {
  const url = `${httpBaseURL}${config.url}`

  return new Promise<T>((resolve, reject) => {
    uni.request({
      url,
      method: config.method || 'GET',
      data: config.data,
      header: config.header,
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as T)
          return
        }

        reject(res)
      },
      fail(error) {
        reject(error)
      }
    })
  })
}

export const get = <T>(url: string, data?: RequestConfig['data'], header?: Record<string, string>) =>
  request<T>({ url, method: 'GET', data, header })

export const post = <T>(url: string, data?: RequestConfig['data'], header?: Record<string, string>) =>
  request<T>({ url, method: 'POST', data, header })
