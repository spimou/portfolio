import { useRef, type PointerEvent, type ReactNode } from 'react'
import { Box, Flex } from '@chakra-ui/react'

const SPOT_WIDTH = 300
const SPOT_HEIGHT = 200
const SPOT_CORNER = 16
const CAPTION_GAP = 6

// window edges, centred on the pointer; far off-screen while the pointer is away
const SPOT_LEFT = `calc(var(--spot-x, -1000px) - ${SPOT_WIDTH / 2}px)`
const SPOT_TOP = `calc(var(--spot-y, -1000px) - ${SPOT_HEIGHT / 2}px)`
const SPOT_RIGHT = `calc(100% - var(--spot-x, -1000px) - ${SPOT_WIDTH / 2}px)`
const SPOT_BOTTOM = `calc(100% - var(--spot-y, -1000px) - ${SPOT_HEIGHT / 2}px)`

interface HeroSpotlightProps {
  image: string
  children: ReactNode
}

function HeroSpotlight({ image, children }: HeroSpotlightProps) {
  const coordsRef = useRef<HTMLDivElement>(null)

  const moveSpot = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.round(e.clientX - rect.left)
    const y = Math.round(e.clientY - rect.top)
    e.currentTarget.style.setProperty('--spot-x', `${x}px`)
    e.currentTarget.style.setProperty('--spot-y', `${y}px`)
    e.currentTarget.style.setProperty('--spot-visibility', 'visible')
    if (coordsRef.current) coordsRef.current.textContent = `X ${x} · Y ${y}`
  }

  const hideSpot = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty('--spot-x')
    e.currentTarget.style.removeProperty('--spot-y')
    e.currentTarget.style.removeProperty('--spot-visibility')
  }

  return (
    <Flex
      position="relative"
      overflow="hidden"
      w="100%"
      minH="70vh"
      bgColor="bg.hero"
      maskImage="linear-gradient(to bottom, black calc(100% - 40px), transparent)"
      onPointerMove={moveSpot}
      onPointerLeave={hideSpot}
    >
      {/* muted + blurred; negative inset hides the soft blur edges */}
      <Box
        aria-hidden
        position="absolute"
        inset="-8px"
        bgImage={`url("${image}")`}
        bgPos="center"
        filter="blur(2px) brightness(0.6) saturate(0.4)"
      />
      {/* original image, visible only inside the window */}
      <Box
        aria-hidden
        position="absolute"
        inset="0"
        bgImage={`url("${image}")`}
        bgPos="center"
        clipPath={`inset(${SPOT_TOP} ${SPOT_RIGHT} ${SPOT_BOTTOM} ${SPOT_LEFT} round ${SPOT_CORNER}px)`}
      />
      <Flex position="relative" w="100%">
        {children}
      </Flex>
      {/* window frame; separate element because clip-path would cut off its border and shadow */}
      <Box
        aria-hidden
        position="absolute"
        left={SPOT_LEFT}
        top={SPOT_TOP}
        w={`${SPOT_WIDTH}px`}
        h={`${SPOT_HEIGHT}px`}
        border="1px solid"
        borderColor="brand.background/60"
        borderRadius={`${SPOT_CORNER}px`}
        boxShadow="0 4px 16px rgba(0, 0, 0, 0.35)"
        visibility="var(--spot-visibility, hidden)"
        pointerEvents="none"
      />
      {/* pointer coordinates, relative to the hero's top-left corner, captioned under the window */}
      <Box
        ref={coordsRef}
        aria-hidden
        position="absolute"
        left={SPOT_LEFT}
        top={`calc(var(--spot-y, -1000px) + ${SPOT_HEIGHT / 2 + CAPTION_GAP}px)`}
        visibility="var(--spot-visibility, hidden)"
        pointerEvents="none"
        fontFamily="mono"
        fontSize="0.7rem"
        whiteSpace="nowrap"
        textShadow="0 1px 2px rgba(0, 0, 0, 0.8)"
        color="brand.background"
      />
    </Flex>
  )
}

export default HeroSpotlight
