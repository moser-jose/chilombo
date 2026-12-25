import { FontSize } from '@/src/types/fontSize'
import { FontsType } from '@/src/types/fontFamily'
import { Colors } from '@/src/types/colors'
export interface Theme {
	dark: boolean
	colors:Colors
	fonts: FontsType
	size: FontSize
}
