import { ColorValue, StyleProp, ViewStyle } from "react-native"

export interface SVGProps{
    color?:ColorValue,
    width?:number
    height?:number
    style?:StyleProp<ViewStyle>
}