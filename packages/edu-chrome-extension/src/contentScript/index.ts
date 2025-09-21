import { getQueryParam } from '../utils'
import { baseUrl } from '../config'
import { renderCourseSlice } from './components'

console.info('contentScript is running')

export class EduAgent {
  public courseInfo: any
  private containerEl: HTMLElement | null = null
  private videoEl: HTMLVideoElement | null = null

  constructor() {
    this.init()
  }

  async init() {
    if (
      location.host === 'dzpl.msxf.com' &&
      location.pathname.match(/\/student\/courseSystem\/study/)
    ) {
      this.initCouseSlices()
    }
  }

  /**
   * 等待特定元素出现
   * @param selector CSS选择器
   * @param timeout 超时时间（毫秒），默认为5000
   * @returns Promise<HTMLElement | null>
   */
  private async waitForElement(
    selector: string,
    timeout: number = 5000,
  ): Promise<HTMLElement | null> {
    return new Promise<HTMLElement | null>((resolve) => {
      // 先检查元素是否已存在
      const element = document.querySelector<HTMLElement>(selector)
      if (element) {
        resolve(element)
        return
      }

      // 创建MutationObserver监听DOM变化
      const observer = new MutationObserver(() => {
        const element = document.querySelector<HTMLElement>(selector)
        if (element) {
          observer.disconnect()
          resolve(element)
        }
      })

      // 设置超时
      const timeoutId = setTimeout(() => {
        observer.disconnect()
        resolve(null)
        clearTimeout(timeoutId)
      }, timeout)

      // 配置并启动观察器
      observer.observe(document.body, {
        childList: true,
        subtree: true,
      })
    })
  }

  /**
   * 查找单个DOM元素
   * @param selector CSS选择器
   * @param waitIfNotExist 是否等待元素出现，默认为true
   * @returns Promise<HTMLElement | null>
   */
  public async querySelector(
    selector: string,
    waitIfNotExist: boolean = true,
  ): Promise<HTMLElement | null> {
    let element = document.querySelector<HTMLElement>(selector)

    // 如果元素不存在且需要等待，则使用waitForElement
    if (!element && waitIfNotExist) {
      element = await this.waitForElement(selector)
    }

    return element
  }

  // 初始化课程切片
  async initCouseSlices() {
    try {
      const couseInfo = await this.getCourseSlices()
      this.courseInfo = couseInfo
      if (Array.isArray(couseInfo.slices) && couseInfo.slices.length) {
        //  renderCourseSlice()
        renderCourseSlice(this)
      }
    } catch (error) {
      console.log(error)
    }
  }

  async getCourseSlices() {
    const courseId = getQueryParam('courseId')
    if (courseId) {
      const resp = await fetch(`${baseUrl}/course/${courseId}`)
      const data = await resp.json()
      console.log('course slices', data.data)
      if (data.code === 200) {
        return data.data
      } else {
        return Promise.reject(data.message)
      }
    }
  }

  async getContainerEl() {
    if (this.containerEl) {
      return this.containerEl
    }
    const container = await this.querySelector('#app .course-info.intro-wrap')
    this.containerEl = container
    return container
  }

  async getVideoEl() {
    if (this.videoEl) {
      return this.videoEl
    }
    const videoEl = await this.querySelector('#app .player video')
    if (videoEl) {
      this.videoEl = videoEl as HTMLVideoElement
      return videoEl
    }
  }
}

new EduAgent()
