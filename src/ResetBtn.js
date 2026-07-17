import React from 'react'
import { useDrawingPad } from './DrawingPadContext'

export const ResetBtn = () => {
  const { clearDrawingPad } = useDrawingPad()

  return <button onClick={clearDrawingPad}>Reset</button>
}