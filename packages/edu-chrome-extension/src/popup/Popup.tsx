import { useState } from 'react'

import './Popup.css'
import { baseUrl } from '../config'

export const Popup = () => {
  const [operation, setOperation] = useState('course')

  const handleCourseSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const courseInfo = (e.target as HTMLFormElement).elements.namedItem(
      'couseseInfo',
    ) as HTMLTextAreaElement | null
    const courseInfoValue = courseInfo?.value
    if (!courseInfoValue) {
      alert('请输入课程信息')
      return
    }

    try {
      const reqData = JSON.parse(courseInfoValue || '{}')
      if (typeof reqData !== 'object') {
        alert('输入数据格式错误')
        return
      }
    } catch (error) {
      alert('输入数据格式错误')
      return
    }
    const res = await fetch(`${baseUrl}/course`, {
      method: 'POST',
      body: courseInfoValue,
      headers: {
        'Content-Type': 'application/json',
      },
    })
    const resObj = await res.json()
    if (resObj?.code == 200) {
      alert('添加成功')
    } else {
      alert(resObj?.message || '添加失败')
    }
  }

  const handleChapterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const chapterInfo = (e.target as HTMLFormElement).elements.namedItem(
      'chapterInfo',
    ) as HTMLTextAreaElement | null
    const chapterInfoValue = chapterInfo?.value
    if (!chapterInfoValue) {
      alert('请输入章节信息')
      return
    }

    try {
      const reqData = JSON.parse(chapterInfoValue || '{}')
      if (typeof reqData !== 'object') {
        alert('输入数据格式错误')
        return
      }
    } catch (error) {
      alert('输入数据格式错误')
      return
    }
    const res = await fetch(`${baseUrl}/course-slice/batch`, {
      method: 'POST',
      body: chapterInfoValue,
      headers: {
        'Content-Type': 'application/json',
      },
    })
    const resObj = await res.json()
    if (resObj?.code == 200) {
      alert('添加成功')
    } else {
      alert(resObj?.message || '添加失败')
    }
  }

  return (
    <div className="popup-container">
      <div className="popup-header">
        <h3>图灵二号</h3>
        <div className="operation-selector">
          <select
            name="operation"
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
            className="operation-dropdown"
          >
            <option value="course">添加课程</option>
            <option value="chapter">添加章节</option>
          </select>
        </div>
      </div>

      <div className="popup-content">
        {operation === 'course' && (
          <form onSubmit={handleCourseSubmit} className="form-container">
            <div className="form-item">
              <label htmlFor="couseseInfo" className="form-label">
                课程信息
              </label>
              <textarea
                id="couseseInfo"
                placeholder="请输入课程信息 JSON 格式"
                className="form-textarea"
              />
            </div>
            <button type="submit" className="submit-button">
              提交课程信息
            </button>
          </form>
        )}

        {operation === 'chapter' && (
          <form onSubmit={handleChapterSubmit} className="form-container">
            <div className="form-item">
              <label htmlFor="chapterInfo" className="form-label">
                章节信息
              </label>
              <textarea
                id="chapterInfo"
                placeholder="请输入章节信息 JSON 格式"
                className="form-textarea"
              />
            </div>
            <button type="submit" className="submit-button">
              提交章节信息
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default Popup
