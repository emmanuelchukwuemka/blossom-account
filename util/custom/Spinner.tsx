import {   ActivityIndicator } from 'react-native'
import React from 'react'

const Spinner:React.FC<{size:number | "small" | "large" | string,color?:string}> = ({size,color}) => {
  return (
    <ActivityIndicator
      size={
        typeof size === 'string'
          ? size.includes('px')
            ? parseInt(size.replace('px', ''), 10)
            : 'small'
          : size
      }
      color={color}
    />
  )
}

export default Spinner