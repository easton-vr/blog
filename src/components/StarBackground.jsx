import { useEffect, useRef } from 'react'

export default function StarBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const STAR_COUNT = 220
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.8 + 0.2,
      opacity: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.4 + 0.1,
    }))

    let shootingStars = []
    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        length: Math.random() * 120 + 60,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        speed: Math.random() * 8 + 6,
        opacity: 1,
        life: 0,
        maxLife: Math.random() * 40 + 30,
      })
    }

    const shootInterval = setInterval(() => {
      if (Math.random() < 0.6) spawnShootingStar()
    }, 2500)

    let frame = 0

    const draw = () => {
      frame++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      stars.forEach((star) => {
        star.y += star.speed
        if (star.y > canvas.height) {
          star.y = 0
          star.x = Math.random() * canvas.width
        }

        const twinkle = Math.sin(frame * star.twinkleSpeed + star.twinkleOffset)
        const alpha = star.opacity * (0.6 + 0.4 * twinkle)
        const size = star.size * (0.85 + 0.15 * twinkle)

        const gradient = ctx.createRadialGradient(
          star.x, star.y, 0,
          star.x, star.y, size * 3
        )
        gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`)
        gradient.addColorStop(0.4, `rgba(200, 180, 255, ${alpha * 0.6})`)
        gradient.addColorStop(1, `rgba(150, 100, 255, 0)`)

        ctx.beginPath()
        ctx.arc(star.x, star.y, size * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        ctx.beginPath()
        ctx.arc(star.x, star.y, size * 0.6, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.fill()
      })

      shootingStars = shootingStars.filter((s) => s.life < s.maxLife)
      shootingStars.forEach((s) => {
        s.life++
        s.x += Math.cos(s.angle) * s.speed
        s.y += Math.sin(s.angle) * s.speed
        s.opacity = 1 - s.life / s.maxLife

        const tailX = s.x - Math.cos(s.angle) * s.length
        const tailY = s.y - Math.sin(s.angle) * s.length

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y)
        grad.addColorStop(0, `rgba(255, 255, 255, 0)`)
        grad.addColorStop(0.6, `rgba(180, 140, 255, ${s.opacity * 0.4})`)
        grad.addColorStop(1, `rgba(255, 255, 255, ${s.opacity})`)

        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(s.x, s.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.stroke()

        const headGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 6)
        headGrad.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`)
        headGrad.addColorStop(1, `rgba(200, 160, 255, 0)`)
        ctx.beginPath()
        ctx.arc(s.x, s.y, 6, 0, Math.PI * 2)
        ctx.fillStyle = headGrad
        ctx.fill()
      })

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationId)
      clearInterval(shootInterval)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
