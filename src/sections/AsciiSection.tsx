import { useEffect, useRef, useState } from 'react'
import { AsciiPortrait } from '../ascii/components/AsciiPortrait'
import { RenderControls } from '../ascii/components/RenderControls'
import { DEFAULT_SETTINGS, type RenderMode, type RenderSettings } from '../ascii/lib/portrait-config'
import { SectionHead } from '../components/SectionHead'

export function AsciiSection() {
  const section = useRef<HTMLElement>(null)
  const [ready, setReady] = useState(false)
  const [mode, setMode] = useState<RenderMode>('detail')
  const [settings, setSettings] = useState<RenderSettings>(DEFAULT_SETTINGS)

  useEffect(() => {
    const node = section.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setReady(true)
      observer.disconnect()
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} id="ascii" className="section container ascii-experience">
      <SectionHead
        index="05"
        label="ASCII experiment"
        title={<>Beyond Pixels.</>}
        aside={<p>A little experiment with code, characters and creativity.</p>}
      />
      {ready && <div className="ascii-artwork">
        <div className="ascii-artwork-head">
          <p className="ascii-caption">SANKALP M. TELLUR <span>·</span> PORTRAIT STUDY</p>
          <RenderControls mode={mode} setMode={setMode} settings={settings} setSettings={setSettings} />
        </div>
        <AsciiPortrait source="/assets/ascii/me.png" mode={mode} settings={settings} />
        <p className="ascii-artwork-foot"><span>BUILT ONE CHARACTER AT A TIME</span><span>MOVE OR TAP TO EXPLORE</span></p>
      </div>}
    </section>
  )
}
