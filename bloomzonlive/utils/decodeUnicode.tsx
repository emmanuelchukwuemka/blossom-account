import React from 'react'
import { Text } from 'react-native';
import he from 'he';

interface props{
    text?:string,
    children?:string
}
const DecodeUnicode:React.FC<props> = ({text,children}) => {
const decodedString = he.decode(children || text ||"");
  return (
    <Text>{decodedString}</Text>
  )
}

export default DecodeUnicode