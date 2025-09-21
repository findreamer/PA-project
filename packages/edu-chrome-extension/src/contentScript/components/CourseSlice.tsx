import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { EduAgent } from '..'
import './index.css'
import { parseTimestamp } from '../../utils'

interface CourseSliceProps {
  agent: EduAgent
}

const CourseSlice = ({ agent }: CourseSliceProps) => {
  const slices = agent.courseInfo.slices || []
  const [videoTotalTime, setVidoeTotalTime] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)

  // 监听video element播放事件，计算滚动条宽度
  const handleVideoTimeUpdate = useCallback(
    (event: Event) => {
      const videoEl = event.target as HTMLVideoElement
      if (videoEl) {
        // 获取vide当前到播放时间
        setCurrentTime(videoEl.currentTime)
        console.log('current time', videoEl.currentTime)
      }
    },
    [agent],
  )

  const initVideoPlayer = useCallback(async () => {
    const videoEl = (await agent.getVideoEl()) as HTMLVideoElement
    if (videoEl) {
      if (videoRef.current !== videoEl) {
        ;(videoRef.current as any) = videoEl
      }
      videoEl.onloadedmetadata = () => {
        setVidoeTotalTime(videoEl.duration)
        console.log('videoTotalTime', videoEl.duration)
      }
      videoEl.addEventListener('timeupdate', handleVideoTimeUpdate)
    }
  }, [handleVideoTimeUpdate])

  const handleChapterClick = useCallback(
    async (item: any) => {
      console.log(item)
      if (videoRef.current) {
        videoRef.current.currentTime = item.start
        videoRef.current.play()
      } else {
        const videoEl = (await agent.getVideoEl()) as HTMLVideoElement
        if (videoEl) {
          videoEl.currentTime = item.start
          videoEl.play()
        }
      }
    },
    [agent],
  )

  const chapters = useMemo(() => {
    return slices.map((item: any) => {
      let width: string
      const { start, end, total } = parseTimestamp(item.timestamp)
      if (videoTotalTime) {
        width = `${(total / videoTotalTime) * 100}%`
      } else {
        width = `${100 / slices.length}%`
      }
      return {
        ...item,
        id: `${item.courseId}_${item.chapter_number}`,
        width,
        start,
        end,
        total,
        status: 'unplay',
      }
    })
  }, [videoTotalTime])

  useEffect(() => {
    initVideoPlayer()
    return () => {
      if (videoRef.current) {
        videoRef.current.removeEventListener('timeupdate', handleVideoTimeUpdate)
      }
    }
  }, [initVideoPlayer, handleVideoTimeUpdate])

  const playPercent = useMemo<string>(() => {
    if (!currentTime || !videoTotalTime) {
      return '0%'
    }
    if (videoTotalTime) {
      return `${(currentTime / videoTotalTime) * 100}%`
    }
    return '0%'
  }, [currentTime, videoTotalTime])

  if (!chapters.length) {
    return null
  }

  return (
    <div className="edu-course-slice">
      <div className="player-progress" style={{ width: playPercent }}></div>
      <div className="chapter-wrapper">
        {chapters.map((item: any) => {
          return (
            <div className="chapter-item" style={{ width: item.width }} key={item.id}>
              <div className="chapter-title" onClick={() => handleChapterClick(item)}>
                {item.chapter_title}
              </div>
              <div className="chapter-summary">
                <div className="chapter-summary-inner">
                  <h4> {item.chapter_title}</h4>
                  <p>{item.chapter_content}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CourseSlice
