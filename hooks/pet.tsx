import type { ClientModule } from 'claude-code'

import type { Painting, Run } from '../types'

type Props = { rows: Run[][] } | { painting: Painting }

// Draws a ready-made cat and reports clicks; register.tsx decides the rest.
const Pet: ClientModule<Props> = (props, surface) => {
  const { Box, Text } = surface.elements
  surface.onPointer(e => {
    if (e.type === 'down' && e.button === 'left') surface.post({ type: 'click' })
  })

  if ('painting' in props) {
    const { fills, sign } = props.painting

    // A pixel is one column wide and half a row tall.
    return (
      <Box width="100%" height="100%">
        {fills.map(({ x, y, width, color }) => (
          <Box position="absolute" left={x} top={y / 2} width={width} height={0.5} backgroundColor={color} />
        ))}
        {sign === undefined ? null : (
          <Box position="absolute" left={sign.x} top={0}>
            <Text {...(sign.color === undefined ? {} : { color: sign.color })}>{sign.text}</Text>
          </Box>
        )}
      </Box>
    )
  }

  return (
    <Box flexDirection="column">
      {props.rows.map(row => (
        <Box>
          {row.map(run => (
            <Text
              {...(run.color === undefined ? {} : { color: run.color })}
              {...(run.bg === undefined ? {} : { backgroundColor: run.bg })}
            >
              {run.text}
            </Text>
          ))}
        </Box>
      ))}
    </Box>
  )
}

export default Pet
