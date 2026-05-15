import { useRef, useCallback, useEffect } from 'react'
import './SplitHero.css'

import imgNormal     from '../../assets/img-normalT.png'
import imgModificada from '../../assets/img-modificadaT.png'

const BACKEND_ICONS = [
    { src: '/icons/java.png',       name: 'Java'   },
    { src: '/icons/springboot.png', name: 'Spring' },
    { src: '/icons/mysql.png',      name: 'MySQL'  },
]

const FRONTEND_ICONS = [
    { src: '/icons/html.png',       name: 'HTML'  },
    { src: '/icons/css.png',        name: 'CSS'   },
    { src: '/icons/javascript.png', name: 'JS'    },
    { src: '/icons/react.png',      name: 'React' },
]

export default function SplitHero() {
    const containerRef  = useRef(null)
    const topLayerRef   = useRef(null)
    const handleRef     = useRef(null)
    const imgOverlayRef = useRef(null)
    const labelBackRef  = useRef(null)
    const labelFrontRef = useRef(null)
    const iconsBackRef  = useRef([])
    const iconsFrontRef = useRef([])

    const syncSize = useCallback(() => {
        if (containerRef.current && imgOverlayRef.current) {
            imgOverlayRef.current.style.width = containerRef.current.offsetWidth + 'px'
        }
    }, [])

// 👇 Esto es todo lo que cambia: un ResizeObserver que observa el contenedor
    useEffect(() => {
        const observer = new ResizeObserver(() => {
            syncSize()
        })

        if (containerRef.current) {
            observer.observe(containerRef.current)
        }

        return () => observer.disconnect()
    }, [syncSize])


    const updateLabels = useCallback((pct) => {
        const normalized = (pct - 50) / 50

        const fadeBack  = Math.max(0, Math.min(1,  normalized * 2.2))
        const fadeFront = Math.max(0, Math.min(1, -normalized * 2.2))
        const push      = normalized * 28

        if (labelBackRef.current) {
            labelBackRef.current.style.opacity   = 1 - fadeBack
            labelBackRef.current.style.transform = `translateY(-50%) translateX(${push}px)`
        }
        if (labelFrontRef.current) {
            labelFrontRef.current.style.opacity   = 1 - fadeFront
            labelFrontRef.current.style.transform = `translateY(-50%) translateX(${push}px)`
        }

        iconsBackRef.current.forEach((chip, i) => {
            if (!chip) return
            const extra = Math.max(0, normalized) * 10 * (i + 1)
            chip.style.opacity   = Math.max(0, 1 - fadeBack  - i * 0.07)
            chip.style.transform = `translateX(${-extra}px)`
        })

        iconsFrontRef.current.forEach((chip, i) => {
            if (!chip) return
            const extra = Math.max(0, -normalized) * 10 * (i + 1)
            chip.style.opacity   = Math.max(0, 1 - fadeFront - i * 0.07)
            chip.style.transform = `translateX(${extra}px)`
        })
    }, [])

    const handleMouseMove = useCallback((e) => {
        const rect = containerRef.current.getBoundingClientRect()
        let x = e.clientX - rect.left
        if (x < 0) x = 0
        if (x > rect.width) x = rect.width

        const pct = (x / rect.width) * 100

        topLayerRef.current.style.width = `${pct}%`
        handleRef.current.style.left    = `${pct}%`

        updateLabels(pct)
        syncSize()
    }, [updateLabels, syncSize])

    const handleMouseLeave = useCallback(() => {
        const transition = '0.5s ease'

        topLayerRef.current.style.transition   = `width ${transition}`
        handleRef.current.style.transition     = `left ${transition}`
        labelBackRef.current.style.transition  = `opacity ${transition}, transform ${transition}`
        labelFrontRef.current.style.transition = `opacity ${transition}, transform ${transition}`

        iconsBackRef.current.forEach(c  => { if (c) c.style.transition = `opacity ${transition}, transform ${transition}` })
        iconsFrontRef.current.forEach(c => { if (c) c.style.transition = `opacity ${transition}, transform ${transition}` })

        topLayerRef.current.style.width  = '50%'
        handleRef.current.style.left     = '50%'
        updateLabels(50)

        setTimeout(() => {
            if (!topLayerRef.current) return
            topLayerRef.current.style.transition   = ''
            handleRef.current.style.transition     = ''
            labelBackRef.current.style.transition  = 'opacity 0.4s ease, transform 0.4s ease'
            labelFrontRef.current.style.transition = 'opacity 0.4s ease, transform 0.4s ease'
            iconsBackRef.current.forEach(c  => { if (c) c.style.transition = 'opacity 0.3s ease, transform 0.3s ease' })
            iconsFrontRef.current.forEach(c => { if (c) c.style.transition = 'opacity 0.3s ease, transform 0.3s ease' })
        }, 500)
    }, [updateLabels])

    return (
        <div
            className="face-container"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <img src={imgNormal} alt="Normal" className="img-base" onLoad={syncSize} />

            <div className="top-layer" ref={topLayerRef}>
                <img
                    src={imgModificada}
                    alt="Modificada"
                    className="img-overlay"
                    ref={imgOverlayRef}
                />
            </div>

            <div className="handle" ref={handleRef} />

            {/* Label Backend */}
            <div className="side-label label-backend" ref={labelBackRef}>
                <div className="label-line" />
                <span className="label-text">Backend</span>
                <div className="label-line" />
                <div className="icons-row">
                    {BACKEND_ICONS.map((icon, i) => (
                        <div
                            key={icon.name}
                            className="icon-chip"
                            ref={el => iconsBackRef.current[i] = el}
                        >
                            <img src={icon.src} alt={icon.name} className="icon-img" />
                            <span className="icon-name">{icon.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Label Frontend */}
            <div className="side-label label-frontend" ref={labelFrontRef}>
                <div className="label-line" />
                <span className="label-text">Frontend</span>
                <div className="label-line" />
                <div className="icons-row">
                    {FRONTEND_ICONS.map((icon, i) => (
                        <div
                            key={icon.name}
                            className="icon-chip"
                            ref={el => iconsFrontRef.current[i] = el}
                        >
                            <img src={icon.src} alt={icon.name} className="icon-img" />
                            <span className="icon-name">{icon.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}