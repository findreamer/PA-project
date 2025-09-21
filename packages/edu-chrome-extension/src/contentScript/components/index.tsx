import React from 'react'
import ReactDOM from 'react-dom/client'
import { EduAgent } from '../index'
import CourseSlice from './CourseSlice'

export const renderCourseSlice = async (instance: EduAgent) => {
  const mountEl = document.createElement('div')
  mountEl.id = 'course-slice'
  mountEl.setAttribute('class', 'edu-course-slice-wrap')
  ReactDOM.createRoot(mountEl).render(
    <React.StrictMode>
      <CourseSlice agent={instance} />
    </React.StrictMode>,
  )
  const container = await instance.getContainerEl()
  if (container) {
    container.prepend(mountEl)
    container.style.position = 'relative'
    container.style.paddingTop = '28px'
  }
}
