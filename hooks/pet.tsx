import type { ClientModule } from 'claude-code'

import type { Run } from '../types'

// Draws ready-made rows and reports clicks; register.tsx decides the rest.
const Pet: ClientModule<{ rows: Run[][] }> = ({ rows }, surface) => {
  const { Box, Text } = surface.elements
  surface.onPointer(e => {
    if (e.type === 'down' && e.button === 'left') surface.post({ type: 'click' })
  })

  return (
    <Box flexDirection="column">
      {rows.map(row => (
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
